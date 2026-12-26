import qr from "./public/qr.js";

const reply = (v       ,status=200) => Response.json({...v,now:Date.now()},{status,headers:{"cache-control":"no-store"}});
const fail = (error       ) => reply({error},400);
const key = () => crypto.randomUUID().replaceAll("-","");
const valid = (s        ) => typeof s==="string" && /^[a-f0-9]{32}$/.test(s);
const codeChars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const makeCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(7)),x=>codeChars[x%32]).join("");
const int = (x        ,min       ,max       ) => typeof x==="number" && Number.isInteger(x) && x>=min && x<=max;
const clean = (s        )=>typeof s==="string" ? s.replace(/[^\p{L}\p{N}_ .-]/gu,"").trim().slice(0,14)||"Driver" : "Driver";

export async function relay(req        ,db            ) {
 if (!db) return reply({error:"Relay unavailable"},503);
 if (req.method!=="POST" || !req.headers.get("content-type")?.startsWith("application/json")) return fail("Use JSON POST");
 const now=Date.now(), text=await req.text();
 if(text.length>12500)return fail("Message too large");
 let m; try { m=JSON.parse(text||"{}"); } catch {return fail("Invalid message");}
 const op=m?.op;
 const sql=(s       ,...values          ) => db.prepare(s).bind(...values);
 if(op==="pair"||op==="host"){
   await db.batch([sql("DELETE FROM rooms WHERE code IN (SELECT code FROM rooms WHERE expires<? LIMIT 25)",now),
                   sql("DELETE FROM pads WHERE token IN (SELECT token FROM pads WHERE expires<? LIMIT 25)",now)]);
 }
 if(op==="pair"){
    const token=key();
    await sql("INSERT INTO pads(token,expires,offer) VALUES(?,?,?)",token,now+3600000,typeof m.offer==="string"?m.offer:null).run();
    if(!m.native)return reply({token});
    const matrix=qr(0,"M");
    matrix.addData(new URL("/pad.html#"+token,req.url).href); matrix.make();
    const grid=Array.from({length:matrix.getModuleCount()},(_,i)=>Array.from({length:matrix.getModuleCount()},(_,j)=>matrix.isDark(i,j)?1:0).join(""));
    return reply({token,grid});
 }
 if(["input","read","unpair","link"].includes(op)){
   if (!valid(m.token))return fail("Invalid controller link");
   if(op==="unpair"){
     await sql("DELETE FROM pads WHERE token=?",m.token).run();return reply({ok:true});
   }
   if(op==="input"){
     if(!int(m.bits,0,127)||!int(m.axis,-1000,1000))return fail("Invalid input");
     // Two samples can be in flight. A late press must never overwrite a release.
     const tick=int(m.tick,1,1e16)?m.tick:now*100;
     const res=await sql(`UPDATE pads SET
       stamp=CASE WHEN coalesce(json_extract(controls,'$[2]'),0)<? THEN ? ELSE stamp END,
       controls=CASE WHEN coalesce(json_extract(controls,'$[2]'),0)<? THEN ? ELSE controls END,
       answer=coalesce(?,answer) WHERE token=? AND expires>?`,
       tick,now,tick,JSON.stringify([m.bits,m.axis,tick]),typeof m.answer==="string"?m.answer:null,m.token,now).run();
     return res.meta.changes?reply({ok:true}):fail("Pairing expired. Scan a new code.");
   }
   const pad=await sql("SELECT stamp,controls,offer,answer FROM pads WHERE token=? AND expires>?",m.token,now).first();
   if(!pad)return fail("Pairing expired. Scan a new code.");
   if(op==="link")return reply({offer:pad.offer});
   return reply({stamp:pad.stamp,input:(JSON.parse(String(pad.controls))||[0,0]).slice(0,2),answer:pad.answer});
 }
 let code=m.code, ticket=m.ticket;
 // Store the model in the high bits, preserving existing palette ids and old rooms.
 const color=(int(m.color,0,7)?m.color:0)+8*(int(m.model,0,4)?m.model:0)+64*(m.racer===false?4:int(m.outfit,0,3)?m.outfit:0);
 const ops                      =[];
 const threshold=now-45000;
 if(op==="host"||op==="join"){
   ticket=key();
   if(op==="host"){
     code=makeCode();
     if(!int(m.track,0,3)||!int(m.laps,1,21))return fail("Invalid circuit or lap count");
     ops.push(sql("INSERT INTO rooms(code,owner,track,laps,expires,fun) VALUES(?,?,?,?,?,?)",code,ticket,m.track,m.laps,now+5400000,m.fun===true?1:0));
   }
   if(typeof code!=="string"||!/^[A-Z0-9]{7}$/.test(code))return fail("Enter a seven-character room code");
   ops.push(sql("DELETE FROM drivers WHERE code=? AND stamp<? AND ticket NOT IN (SELECT owner FROM rooms WHERE code=?) AND EXISTS (SELECT 1 FROM rooms WHERE code=? AND start=0)",code,threshold,code,code));
   ops.push(sql(`INSERT INTO drivers(code,ticket,name,color,stamp)
    SELECT code,?,?,?,? FROM rooms WHERE code=? AND start=0 AND expires>?
    AND (SELECT count(*) FROM drivers WHERE code=?)<6`,ticket,clean(m.name),color,now,code,now,code));
 } else {
   if(!valid(ticket)||typeof code!=="string"||code.length!==7)return fail("Invalid room ticket");
   if(op==="leave"){
     await db.batch([sql("DELETE FROM rooms WHERE code=? AND owner=?",code,ticket),
       sql("DELETE FROM drivers WHERE code=? AND ticket=?",code,ticket)]);
     return reply({ok:true});
   }
   if(op==="start"){
     ops.push(sql(`UPDATE rooms SET start=? WHERE code=? AND owner=? AND start=0 AND
        (SELECT count(*) FROM drivers WHERE code=? AND stamp>?)>=2`,now+5200,code,ticket,code,now-12000));
   }else if(op==="reset"){
     ops.push(sql("UPDATE rooms SET start=0 WHERE code=? AND owner=?",code,ticket),
      sql("UPDATE drivers SET state=NULL,seq=0 WHERE code=? AND EXISTS(SELECT 1 FROM rooms WHERE code=? AND owner=?)",code,code,ticket));
   }else if(op!=="sync")return fail("Unknown request");
   if(m.state && op==="sync"){
     const a=m.state;
     if(!Array.isArray(a)||![20,26].includes(a.length)||!a.every((v,i)=>i===7||i===8?typeof v==="boolean":Number.isFinite(v)&&Math.abs(v)<(i===24?2147483648:55000))
        || Math.abs(a[1])>7||Math.abs(a[2])>70||!int(a[10],1,21)||!int(m.seq,1,10000000)||!int(m.start,1,1e14))
        return fail("Invalid telemetry");
     ops.push(sql(`UPDATE drivers SET stamp=?,state=?,seq=? WHERE code=? AND ticket=? AND seq<?
      AND EXISTS(SELECT 1 FROM rooms WHERE code=? AND start=?)`,now,JSON.stringify(a),m.seq,code,ticket,m.seq,code,m.start));
   }else ops.push(sql("UPDATE drivers SET stamp=? WHERE code=? AND ticket=?",now,code,ticket));
 }
 // A single transaction protects the seat limit and returns one consistent roster.
 ops.push(sql(`SELECT r.track,r.laps,r.fun,r.start,d.id,d.name,d.color,d.state,d.stamp,
    (d.ticket=?) AS me,(d.ticket=r.owner) AS host FROM rooms r JOIN drivers d ON d.code=r.code
    WHERE r.code=? AND r.expires>? AND d.stamp>? AND EXISTS(
     SELECT 1 FROM drivers h WHERE h.code=r.code AND h.ticket=r.owner AND h.stamp>?)
    ORDER BY d.id`,ticket,code,now,threshold,threshold));
 const batch=await db.batch(ops);
 const rows=batch[batch.length-1].results;
 const self=rows.find(row=>row.me);
 if(!self)return fail(op==="join"?"Room unavailable, full or already racing":"Room closed or expired");
 return reply({code,ticket,me:self.id,host:!!self.host,track:self.track,laps:self.laps,fun:!!self.fun,start:self.start,
    players:rows.map(p=>({id:p.id,name:p.name,color:Number(p.color)%8,model:Math.floor(Number(p.color)/8)%8,racer:Number(p.color)<256,outfit:Number(p.color)>>6&3,stamp:p.stamp,state:p.state?JSON.parse(String(p.state)).slice(0,m.v===3?26:20):null}))});
}
