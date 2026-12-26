import endpoint from './server-url.js';
const base=endpoint.replace(/\/$/,'');
if(base&&(!/^https:\/\/[a-z0-9.-]+$/i.test(base)&&!/^http:\/\/127\.0\.0\.1:\d+$/.test(base)))throw Error('Invalid server URL');
export const raceURL=base+'/api/race';
let waking,readyUntil=0;
export async function ready(){
 if(Date.now()<readyUntil)return;
 if(waking)return waking;
 waking=(async()=>{
   const end=Date.now()+95000;
   while(Date.now()<end){
     try{
       const r=await fetch(base+'/healthz',{cache:'no-store',signal:AbortSignal.timeout(12000)});
       if(r.status===404&&!base)throw new Error('Configure multiplayer by uploading the linked ZIP from your Render server at /netlify.zip.');
       if(r.ok&&(await r.json()).strada===1){readyUntil=Date.now()+30000;return}
     }catch(e){if(e.message.startsWith('Configure'))throw e}
     await new Promise(resolve=>setTimeout(resolve,1800));
   }
   throw new Error('Server unavailable. Check the server URL and GAME_ORIGIN, then retry.');
 })();
 try{await waking}finally{waking=null}
}
