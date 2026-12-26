// STRADA 67. One service instance owns the temporary rooms. No database account.
import {netlifyZip} from './netlify-download.mjs';
import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,existsSync,createReadStream,statSync} from 'node:fs';
import {extname} from 'node:path';
import {relay} from './relay.mjs';
const file=name=>new URL(name,import.meta.url);
const sql=new DatabaseSync(':memory:');
sql.exec('PRAGMA foreign_keys=ON;'+readFileSync(file('schema.sql'),'utf8'));
const statements=new Map();
const db={
 prepare(query){
   if(!statements.has(query))statements.set(query,sql.prepare(query));
   const s=statements.get(query);
   return {bind:(...args)=>({
     run:()=>({meta:s.run(...args)}),first:()=>s.get(...args),
     batch:()=>/^\s*SELECT/i.test(query)?{results:s.all(...args)}:{meta:s.run(...args)}
   })};
 },
 batch(commands){
   sql.exec('BEGIN IMMEDIATE');
   try{const out=commands.map(q=>q.batch());sql.exec('COMMIT');return out}
   catch(e){sql.exec('ROLLBACK');throw e}
 }
};
const allowed=(process.env.GAME_ORIGIN||'https://strada-67-racing.netlify.app').replace(/\/$/,'');
if(allowed&&new URL(allowed).origin!==allowed)throw Error('GAME_ORIGIN must be the exact game origin without a path');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.glb':'model/gltf-binary','.json':'application/json','.txt':'text/plain; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
const budget=new Map();
setInterval(()=>{
 budget.clear();
 const now=Date.now();
 for(const table of ['pads','rooms'])sql.prepare('DELETE FROM '+table+' WHERE expires<?').run(now);
},60000).unref();
const server=createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
 try{
  const path=req.url.split('?')[0];
  if(path==='/netlify.zip'&&process.env.RENDER_EXTERNAL_URL&&req.method==='GET'){
    const payload=netlifyZip();
    res.writeHead(200,{'Content-Type':'application/zip','Content-Disposition':'attachment; filename="STRADA-67-Netlify-Connected.zip"','Content-Length':payload.length,'Cache-Control':'no-store'});
    return res.end(payload);
  }
  if(path!='/api/race'&&path!='/healthz'){
    if(!['GET','HEAD'].includes(req.method))return send(405,{error:'Method unavailable'});
    const name=path==='/'?'index.html':path.slice(1);
    if(!/^([a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z0-9]+$/i.test(name)||!mime[extname(name)])return send(404,{error:'Not found'});
    const asset=file('public/'+name);
    if(!existsSync(asset))return send(404,{error:'Not found'});
    res.writeHead(200,{'Content-Type':mime[extname(name)],'Content-Length':statSync(asset).size,'Cache-Control':'public,max-age=0,must-revalidate'});
    if(req.method==='HEAD')return res.end();
    return createReadStream(asset).on('error',()=>res.destroy()).pipe(res);
  }
  const host=req.headers.host;
  const origin=req.headers.origin;
  const local=/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const own=(local?'http://':'https://')+host;
  if(origin&&origin!==own&&origin!==allowed)return send(403,{error:'Game origin not allowed'});
  if(origin){
    res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');
    res.setHeader('Access-Control-Allow-Headers','Content-Type');
    res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
    res.setHeader('Access-Control-Max-Age','3600');
  }
  if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
  if(path==='/healthz')return send(200,{strada:1});
  if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json'))return send(400,{error:'JSON POST required'});
  const pieces=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>16384)return send(413,{error:'Message too large'});pieces.push(chunk)}
  const data=Buffer.concat(pieces).toString();
  let op;
  try{op=JSON.parse(data)?.op}catch{return send(400,{error:'Invalid JSON'})}
  if(['host','pair','join'].includes(op)){
    const addr=String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',').pop().trim();
    const used=(budget.get(addr)||0)+1;
    if(used>90||budget.size>3000)return send(429,{error:'Too many attempts. Wait a minute.'});
    budget.set(addr,used);
    if(op!=='join'&&sql.prepare('SELECT (SELECT count(*) FROM rooms)+(SELECT count(*) FROM pads) AS n').get().n>=750)return send(503,{error:'Server busy. Try later.'});
  }
  const response=await relay(new Request((origin||own)+'/api/race',{method:'POST',headers:{'Content-Type':'application/json'},body:data}),db);
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text());
 }catch{if(!res.headersSent)send(500,{error:'Race service unavailable'});else res.end()}
});
server.listen(Number(process.env.PORT||10000),process.env.RENDER?'0.0.0.0':'127.0.0.1',()=>console.log('STRADA 67 listening',server.address().port));
