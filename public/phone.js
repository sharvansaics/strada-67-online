import {api,signal,touchControls,wait} from './link.js';
const token=location.hash.slice(1),status=document.querySelector("#status");
let channel,answer,bits=0,axis=0,seq=0,busy=0,last=0,dirty=true,active=false;
let lastTick=0;
const tick=()=>lastTick=Math.max(Date.now()*100,lastTick+1);
const connected=()=>channel?.readyState==="open";
const show=s=>status.textContent=s;
async function send(edge=false){
 if(!active)return;
 if(connected()){
   channel.send(JSON.stringify([++seq,bits,axis]));show("Connected · direct");return;
 }
 if(busy>=(edge?4:2)||(!edge&&performance.now()-last<70))return;
 busy++;dirty=false;last=performance.now();
 try{await api("input",{token,bits,axis,answer,tick:tick()});answer=undefined;show("Connected · relay")}
 catch(e){show(e.terminal?e.message:"Reconnecting…");if(e.terminal)active=false;await wait(500)}
 finally{busy--}
}
touchControls(document.querySelector('#touch'),(b,x)=>{const edge=bits!==b||(axis!==0&&x===0);bits=b;axis=x;dirty=true;send(edge)});
document.querySelector('#full').onclick=async()=>{
 try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch{}
};
async function init(){
 if(!/^[a-f0-9]{32}$/.test(token)){show("Scan the QR in Single player");return}
 const r=await api("link",{token});active=true;
 setInterval(()=>{if(connected()||dirty||performance.now()-last>(bits||axis?90:255))send()},25);
 if(r.offer)try{
   const peer=new RTCPeerConnection({iceServers:[]});
   peer.ondatachannel=e=>{channel=e.channel;channel.onclose=()=>{dirty=true}};
   await peer.setRemoteDescription({type:"offer",sdp:r.offer});
   answer=await signal(peer,true);dirty=true;
 }catch{}
}
addEventListener("pagehide",()=>{bits=axis=0;if(active){send();api('input',{token,bits,axis,tick:tick()},true).catch(()=>{})}});
init().catch(e=>show(e.message));
