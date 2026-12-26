// Produce a standard ZIP containing only the public game files on the release manifest.
import {readFileSync} from 'node:fs';
import {crc32,deflateRawSync} from 'node:zlib';
let cache;
export function netlifyZip(){
 if(cache)return cache;
 const url=new URL(process.env.RENDER_EXTERNAL_URL);
 if(!/^https:\/\/[a-z0-9-]+\.onrender\.com$/.test(url.origin))throw Error('Expected Render HTTPS service');
 const assets=JSON.parse(readFileSync(new URL('assets.json',import.meta.url)));
 const files=[],directory=[];
 let offset=0;
 for(const item of assets){
   if(!/^public\/(cars\/)?[\w-]+\.[a-z0-9]+$/.test(item))throw Error('Bad file path');
   const name=Buffer.from(item.slice(7));
   const data=item==='public/server-url.js'?Buffer.from('export default '+JSON.stringify(url.origin)+';\n'):readFileSync(new URL(item,import.meta.url));
   const packed=deflateRawSync(data,{level:3});
   const f=Buffer.alloc(30);
   f.writeUInt32LE(0x04034b50);f.writeUInt16LE(20,4);f.writeUInt16LE(8,8);
   f.writeUInt16LE(0x5821,12);f.writeUInt32LE(crc32(data),14);
   f.writeUInt32LE(packed.length,18);f.writeUInt32LE(data.length,22);f.writeUInt16LE(name.length,26);
   const entry=Buffer.alloc(46);
   entry.writeUInt32LE(0x02014b50);entry.writeUInt16LE(20,4);f.copy(entry,6,4);entry.writeUInt32LE(offset,42);
   files.push(f,name,packed);directory.push(entry,name);offset+=f.length+name.length+packed.length;
 }
 const index=Buffer.concat(directory),end=Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(assets.length,8);end.writeUInt16LE(assets.length,10);
 end.writeUInt32LE(index.length,12);end.writeUInt32LE(offset,16);
 return cache=Buffer.concat([...files,index,end]);
}
