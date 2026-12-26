import {ready,raceURL} from './connection.js';
export async function api(op,data={},keepalive=false){
 if(['pair','host','join','link'].includes(op))await ready();
 const response=await fetch(raceURL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,op}),keepalive,cache:"no-store",signal:AbortSignal.timeout(5000)});
 if(!response.headers.get("Content-Type")?.includes("json"))throw Error("Server unavailable. Retry in a moment.");
 const result=await response.json();
 if(result.error){const e=Error(result.error);e.terminal=response.status===400;throw e}
 return result;
}
export const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export function touchControls(el,onchange){
 el.innerHTML='<div class="stick"><span>◀</span><div class="knob"></div><span>▶</span></div><div class="pedals"><button data-bit="32">NITRO</button><button data-bit="16">DRIFT</button><button data-bit="2">BRAKE</button><button data-bit="1">GAS</button></div>';
 const stick=el.querySelector('.stick'),knob=stick.querySelector('.knob'),held=new Map();
 let owner=null,axis=0;
 const update=()=>{
   let bits=0;for(const key of held.values())bits|=key;
   for(const e of el.querySelectorAll("button"))e.classList.toggle("held",!!(bits&Number(e.dataset.bit)));
   knob.style.transform='translateX('+(-axis*.33*stick.clientWidth)+'px)';
   onchange(bits,Math.round(axis*1000));
 };
 const steer=e=>{
   const box=stick.getBoundingClientRect(),x=((box.left+box.width*.5)-e.clientX)/(.33*box.width);
   axis=Math.sign(x)*Math.min(1,Math.max(0,Math.abs(x)-.05)/.95);update();
 };
 el.oncontextmenu=e=>e.preventDefault();
 el.onpointerdown=e=>{
   const btn=e.target.closest('[data-bit]');
   if(!btn&&!stick.contains(e.target))return;
   e.preventDefault();el.setPointerCapture(e.pointerId);
   if(btn)held.set(e.pointerId,+btn.dataset.bit);
   else if(owner===null){owner=e.pointerId;steer(e)}
   update();
 };
 el.onpointermove=e=>{if(e.pointerId===owner)steer(e)};
 el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{
   if(e.pointerId===owner){owner=null;axis=0}
   held.delete(e.pointerId);update();
 };
 function clear(){held.clear();owner=null;axis=0;update()}
 addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);return clear;
}
// Direct unordered, low-latency data on compatible networks. HTTPS remains available on other networks.
export async function signal(peer,answer=false){
 const done=new Promise(resolve=>{peer.onicecandidate=e=>{if(!e.candidate)resolve()}});
 await peer.setLocalDescription(await (answer?peer.createAnswer():peer.createOffer()));
 await Promise.race([done,wait(1200)]);
 return peer.localDescription.sdp;
}
export async function pair(onstatus){
 let peer,channel,offer,token,latest=[0,0],last=0,seen=0,live=true,answered=false;
 const accept=a=>{if(Array.isArray(a)&&a.length===2&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<=127&&Number.isInteger(a[1])&&Math.abs(a[1])<=1000){latest=a;last=performance.now()}};
 try{
   peer=new RTCPeerConnection({iceServers:[]});
   channel=peer.createDataChannel("control",{ordered:false,maxRetransmits:0});
   let newest=0;
   channel.onmessage=e=>{try{const [seq,b,x]=JSON.parse(e.data);if(seq>newest){newest=seq;accept([b,x])}}catch{}};
   offer=await signal(peer);
 }catch{peer?.close();peer=null}
 token=(await api("pair",{offer})).token;
 const fresh=()=>performance.now()-last<(direct()?600:1000)&&last>0;
 const direct=()=>channel?.readyState==="open";
 async function read(extra=false){
   while(live){
     if(extra&&(direct()||!fresh())){await wait(180);continue}
     try{
       if(!direct()){
         const r=await api("read",{token});
         if(peer&&r.answer&&!answered){answered=true;peer.setRemoteDescription({type:"answer",sdp:r.answer}).catch(()=>peer.close())}
         if(!direct()&&r.stamp>seen&&r.now-r.stamp<1400){seen=r.stamp;accept(r.input)}
       }
       if(live)onstatus(fresh()?(direct()?"Connected · direct":"Connected · relay"):last?"Signal lost · controls released":"Waiting for phone…");
     }catch(e){if(live)onstatus(e.terminal?e.message:"Reconnecting…");if(e.terminal)return;await wait(650)}
     await wait(direct()?250:fresh()?36:350);
   }
 }
 read();read(true);
 return {url:location.origin+'/pad.html#'+token,controls:()=>fresh()?latest:[0,0],close(){
   live=false;peer?.close();api("unpair",{token},true).catch(()=>{});
 }};
}
