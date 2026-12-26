import {world} from './world.js';
import {colors,prepare,car,drive,remote,contacts,pack,clamp,powerups,acceptPulse} from './drive.js';
import {api,pair,touchControls,wait} from './link.js';
import qr from './qr.js';

const $=s=>document.querySelector(s),home=$('#home'),hud=$('#hud'),modal=$('#modal'),message=$('#message'),touch=$('#touch');
const prefs={racer:true,outfit:0,model:0,quality:'Auto',fun:false,name:"Driver",color:0,id:0,laps:2,sensitivity:600,muted:false,touch:navigator.maxTouchPoints>0,bests:[0,0,0,0]};
try{Object.assign(prefs,JSON.parse(localStorage.getItem("strada67")))}catch{}
if(!prefs.steeringV2){
 if(prefs.sensitivity===100)prefs.sensitivity=600;
 prefs.steeringV2=true;
}
prefs.sensitivity=Math.max(50,Math.min(600,Number(prefs.sensitivity)||600));
const garage=[['Alfa Romeo','Stradale'],['Devel','Sixteen'],['Ferrari','458 Italia'],['Concept','004'],['Miniature','Toy Racer']];
const qualityModes=['Auto','Performance','High','4K'];
prefs.quality=$('#world').dataset.quality||'Auto';
function setQuality(mode){
 prefs.quality=paint.quality(mode);
 try{localStorage.setItem('strada-display',prefs.quality==='4K'?'Auto':prefs.quality)}catch{}
 if(mode!==prefs.quality)toast('4K unavailable · using Auto');
}
if(!Number.isInteger(prefs.model)||!garage[prefs.model])prefs.model=0;
if(!qualityModes.includes(prefs.quality))prefs.quality='Auto';
let choosing=false;
async function chooseModel(id){
 if(choosing||me)return;
 choosing=true;
 const label=$('#modelLabel');
 if(label)label.textContent='Loading…';
 try{
   await paint.preload(id);
   prefs.model=id;save();orbit=0;
 }catch(e){toast('Could not load this car. Your previous car is still selected.');console.error(e)}
 finally{choosing=false;setHome()}
}
function save(){try{localStorage.setItem("strada67",JSON.stringify(prefs))}catch{}}
const names=["Rosso","Tangerine","Giallo","Lagoon","Corsa blue","Viola","Ivory","Graphite"];
const env=["Sandstone canyon","Alpine forest","Coastal highway","Glacier pass"];
let tracks,paint,orbit=0,mode="",me,cars=[],order=[],clock=0,page="",view=0,keys={},bits=0,axis=0,controller,pairRev=0,padStatus="",net,dialogError="",timer,connection="",roomBusy=false;
const fmt=t=>t>0?Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0")+"."+String(Math.floor(t*1000)%1000).padStart(3,"0"):"–:––.–––";
const escape=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const btn=(id,txt,cls='')=>'<button data-act="'+id+'" class="'+cls+'">'+txt+'</button>';
const flag='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0"/><path d="M4 4h5v5H4zm5 5h5v5H9zm5-5h5v5h-5z" stroke="none" fill="currentColor"/></svg>';
const people='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M1 21v-2q0-5 8-5t8 5v2M16 4q6 3 0 7m2 4q5 1 5 6"/></svg>';
const gear='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 6h8m4 0h8M2 18h12m4 0h4M2 12h3m4 0h13"/><circle cx="12" cy="6" r="2"/><circle cx="7" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></svg>';
const track=()=>tracks[prefs.id];
const course=()=>track().name+' &nbsp; / &nbsp; '+(track().length/1000).toFixed(2)+' km &nbsp; / &nbsp; '+prefs.laps+' lap'+(prefs.laps===1?'':'s');
function toast(txt){clearTimeout(timer);$('#retry').hidden=true;statusLabel.textContent=txt;message.hidden=false;timer=setTimeout(()=>message.hidden=true,3200)}
function setHome(){
 home.innerHTML='<div class="top"><div class="brand"><i></i>STRADA <em>67</em></div><nav>'+btn('kit',prefs.racer?wardrobe[prefs.outfit]:'Driver off')+btn('profile',people+escape(prefs.name))+btn('settings',gear+'<span>Settings</span>').replace('<button','<button aria-label="Settings"')+'</nav></div>'+
 '<div class="choose"><small>'+garage[prefs.model][0].toUpperCase()+' &nbsp; / &nbsp; 0'+(prefs.model+1)+' OF 05</small><div class="picker"><button aria-label="Previous car" data-act="prevCar">‹</button><h1 id="modelLabel">'+garage[prefs.model][1].toUpperCase()+'</h1><button aria-label="Next car" data-act="nextCar">›</button></div><div class="modes">'+btn('solo',flag+' Single player','primary')+btn('online',people+' Multiplayer')+'</div></div>'+
 '<div class="bottom"><div class="row tune"><div class="laps"><small>LAPS</small>'+btn('less','−')+'<b>'+prefs.laps+'</b>'+btn('more','+')+'</div><div class="colors"><small>'+names[prefs.color].toUpperCase()+'</small>'+colors.map((c,i)=>'<button data-act="color'+i+'" title="'+names[i]+'" style="background:'+c+'" class="'+(prefs.color===i?'picked':'')+'"></button>').join('')+'</div></div>'+
 '<div class="tracks">'+tracks.map((t,i)=>'<button class="track '+(prefs.id===i?'chosen':'')+'" data-act="track'+i+'" style="--photo:url(/track'+i+'.webp)"><small>0'+(i+1)+' &nbsp; / &nbsp; '+(t.length/1000).toFixed(2)+' KM</small><strong>'+t.name+'</strong></button>').join('')+'</div></div>';
 home.hidden=false;
}
let audio,osc,volume;
function sound(){
 if(audio){audio.resume();return}
 try{audio=new AudioContext();osc=audio.createOscillator();volume=audio.createGain();
 const filter=audio.createBiquadFilter();filter.frequency.value=380;
 osc.type="sawtooth";volume.gain.value=0;osc.connect(filter).connect(volume).connect(audio.destination);osc.start()}catch{}
}
const clear=touchControls(touch,(b,x)=>{bits=b;axis=x/1000});
function overlay(next,heading,html){
 page=next;keys={};clear();touch.hidden=true;
 modal.innerHTML=btn('back','×','close')+'<h2>'+heading+'</h2>'+html+'<div role="status" id="error"></div>';
 if(!modal.open)modal.showModal();
}
function close(){
 page="";modal.close();keys={};clear();touch.hidden=!me||!prefs.touch;
}
function unpair(){pairRev++;controller?.close();controller=null;padStatus=""}
let fun=false;
const wardrobe=['T-shirt','Shirt','Jacket','Hoodie'];
const kit=()=>'<div class="stylePick">'+btn('racer',prefs.racer?'Driver on':'Driver off',prefs.racer?'sel':'')+wardrobe.map((name,i)=>btn('wear'+i,name,prefs.racer&&prefs.outfit===i?'sel':'')).join('')+'</div>';
const stylePicker=()=>kit()+'<div class="stylePick">'+btn("classic","Circuit",prefs.fun?"":"sel")+btn("fun","Fun mode",prefs.fun?"sel":"")+'</div>'+(prefs.fun?'<p class="key"><b>Boost</b> adds speed · <b>Shield</b> blocks a hit · <b>Pulse</b> slows your nearest rival. Drive through a gate to use it.</p>':'');
function solo(){
 overlay("solo","Single player",'<p>'+course()+'</p>'+stylePicker()+btn("race",(prefs.fun?"Fun race":"Circuit race")+" &nbsp; · &nbsp; 3 rivals","primary")+btn("trial","Time trial &nbsp; · &nbsp; "+fmt(prefs.bests[prefs.id]))+btn("phone",controller?"Phone controller · "+padStatus:"Pair phone controller")+'<p>Drive cleanly for 5 seconds to charge nitro.</p>');
}
async function phone(){
 unpair();const rev=pairRev;
 overlay("phone","Phone controller",'<p>Scan with the phone camera. Keep this tab open.</p><div id="code">Connecting… A sleeping server may take a minute.</div><p id="padStatus"></p>'+btn(me?'resume':net?'returnLobby':'solo',me?'Resume race':net?'Return to room':'Choose solo race','primary'));
 try{
   const c=await pair(status=>{if(rev!==pairRev)return;padStatus=status;if($('#padStatus'))$('#padStatus').textContent=status});
   if(rev!==pairRev){c.close();return}
   controller=c;
   if($('#code')){
     const code=qr(0,'M');code.addData(c.url);code.make();
     $('#code').innerHTML=code.createSvgTag({cellSize:5,margin:20,scalable:true})+btn("copyPad","Copy controller link")+' &nbsp; <a id="openPad" target="_blank" rel="noopener" href="'+c.url+'">Open controller</a>';
   }
 }catch(e){if($('#code'))$('#code').textContent=e.message}
}
function settings(){
 overlay('settings','Settings','<label>Steering sensitivity <output>'+prefs.sensitivity+'%</output><input type="range" id="sense" min="50" max="600" step="5" value="'+prefs.sensitivity+'"></label>'+'<label>Graphics</label><div class="stylePick">'+qualityModes.map((mode,i)=>btn('quality'+i,mode,mode===prefs.quality?'sel':'')).join('')+'</div>'+btn('switch','Touch controls · '+(prefs.touch?'On':'Off'))+btn('audio','Engine sound · '+(prefs.muted?'Off':'On'))+btn('screen','Full screen')+'<p>WASD / arrows to drive. 600% gives fast steering and tighter slow turns. Brake before a tight bend. Release to straighten the wheels. Shift for nitro, Space to drift, C for camera, R to recover and Esc for menu.</p><a href="/credits.txt" target="_blank" rel="noopener">Car models, scenery and license credits</a>');
 $('#sense').oninput=e=>{prefs.sensitivity=+e.target.value;$('output').textContent=prefs.sensitivity+'%';save()};
}
function online(){
 overlay('online','Multiplayer','<p>'+course()+'</p>'+stylePicker()+btn('host','Create internet room','primary')+'<label>Join a friend<input id="entry" maxlength="9" placeholder="Room code" autocapitalize="characters" autocomplete="off"></label>'+btn('join','Join room')+'<p>2–6 drivers · The host chooses the race mode.</p>');
}
function lobby(){
 if(page!=="lobby")overlay("lobby",net.fun?"Fun mode room":"Internet room",'<p>'+course()+'</p><div class="row"><b id="invite">'+net.code+'</b>'+btn("copy","Copy code")+'</div><div id="roster"></div>'+btn("start","Waiting for drivers","primary")+btn("phone","Pair phone controller")+btn("leave","Leave room"));
 $('#roster').innerHTML=net.players.map((p,i)=>'<div><i style="background:'+colors[p.color]+'"></i>'+escape(p.name)+(p.id===net.me?' · You':'')+(i===0?' · Host':'')+'</div>').join("");
 const b=$('[data-act=start]');b.disabled=!net.host||net.players.length<2||net.busy;
 b.textContent=net.host?net.players.length<2?"Waiting for friends…":"Start race":"Waiting for host…";
}
function leave(){
 const n=net;net=null;if(n)api("leave",{code:n.code,ticket:n.ticket},true).catch(()=>{});
 unpair();me=null;mode="";cars=[];connection="";close();hud.hidden=true;setHome();
}
async function enter(op){
 if(roomBusy)return;
 roomBusy=true;$('#error').textContent='Connecting… A sleeping server may take a minute.';
 try{
  const r=await api(op,{v:3,fun:prefs.fun,model:prefs.model,racer:prefs.racer,outfit:prefs.outfit,color:prefs.color,name:prefs.name,laps:prefs.laps,code:$('#entry').value.trim().toUpperCase(),track:prefs.id});
  if(page!=='online'){api('leave',{code:r.code,ticket:r.ticket}).catch(()=>{});return}
  net={...r,seq:0,cmd:"",busy:false,pending:0,accepted:0,rtt:0};
  for(const p of r.players)if(p.model)paint.preload(p.model).catch(console.warn);prefs.id=r.track;prefs.laps=r.laps;unpair();lobby();sync(net);
 }catch(e){if($('#error'))$('#error').textContent=e.message}finally{roomBusy=false}
}
// Do not make one slow round trip block every subsequent position update.
// Commands are serialized, and both server and client reject late telemetry.
async function exchange(n,op,seq){
 const sent=performance.now(),epoch=n.start;
 n.pending++;
 try{
  const r=await api(op,{v:3,code:n.code,ticket:n.ticket,seq,start:epoch,state:me?pack(me,clock):null});
  if(net!==n||seq<=n.accepted)return;
  n.accepted=seq;
  const rtt=performance.now()-sent;
  n.rtt=n.rtt ? .8*n.rtt+.2*rtt : rtt;
  if(connection&&$('#error'))$('#error').textContent='';
  connection='';for(const q of r.players)if(q.model&&!n.players.some(p=>p.model===q.model))paint.preload(q.model).catch(console.warn);
  n.players=r.players;
  if(!r.start){
   if(me){me=null;cars=[];n.start=0;mode='';hud.hidden=true;setHome()}
   n.busy=false;if(page!=="phone")lobby();return;
  }
  const target=(r.now-r.start+Math.min(n.rtt,rtt)/2)*.001;
  if(n.start!==r.start||!me){n.start=r.start;begin('online');clock=target}
  else clock+=Math.abs(target-clock)>1?target-clock:clamp(target-clock,-.06,.06)*.34;
  cars=cars.filter(p=>n.players.some(q=>q.id===p.id));
  for(const q of n.players){
   const p=cars.find(p=>p.id===q.id);
   if(!p||p===me||!q.state)continue;
   if(q.state.length>=26&&p.packet?.[25]>q.state[25])continue;
   p.packet=q.state;
   p.age=clamp(q.state.length>=26?clock-q.state[25]:(r.now-q.stamp+rtt/2)*.001,0,1);
   if(fun)acceptPulse(me,p.id,q.state);
  }
 }catch(e){
  if(net!==n||seq<n.accepted)return;
  if(e.terminal){leave();toast(e.message);return}
  connection='Reconnecting…';if($('#error'))$('#error').textContent=connection;
  if(op!=='sync')n.cmd=op;
  await wait(650);
 }finally{n.pending--;if(op!=="sync")n.busy=false}
}
async function sync(n){
 while(n===net){
  const racing=!!me&&me.finish<0;
  if(n.cmd||!racing){
   const op=n.cmd||"sync";n.cmd="";n.busy=op!=="sync";
   await exchange(n,op,++n.seq);
   if(!me||me.finish>=0)for(let i=0;i<12&&!n.cmd&&net===n;i++)await wait(40);
  }else{
   if(n.pending<3)exchange(n,'sync',++n.seq);
   await wait(110);
  }
 }
}
function begin(kind){
 timings.length=0;previousStamp=0;mode=kind;clock=-3;fun=!!(net?net.fun:kind==='race'&&prefs.fun);
 let profiles=net?net.players.map(p=>p.id===net.me?{...p,model:prefs.model,racer:prefs.racer,outfit:prefs.outfit}:p):[{id:1,name:prefs.name,color:prefs.color,model:prefs.model,racer:prefs.racer,outfit:prefs.outfit}];
 if(kind==='race'){
   const c=[4,2,6,3].filter(i=>i!==prefs.color);
   profiles.push(...['Vale','Luca','Rei'].map((name,i)=>({name,color:c[i],id:-i-1,bot:true})));
 }
 cars=profiles.map(car);me=cars.find(p=>p.id===(net?.me||1));order=[...cars];
 home.hidden=true;hud.hidden=false;
 hud.innerHTML='<div id="stats"></div><nav>'+btn('recover','Reset')+btn('view','View')+btn('pause','Ⅱ')+'</nav><canvas id="map" width="220" height="180"></canvas><div id="count"></div><div id="speed"></div><div id="statusBar"></div><div id="power"></div><div id="ping"></div>';
 close();
}
function pause(){
 overlay('paused',net?'Race menu':'Paused',net?'<p>The race keeps running.</p>'+btn('resume','Resume','primary')+btn('phoneRace','Pair phone controller')+(net.host?btn('reset','Return everyone to room'):''):btn('resume','Resume','primary')+btn('again','Restart race')+btn('phoneRace','Pair phone controller'));
 modal.querySelector('#error').insertAdjacentHTML("beforebegin",btn('settings','Settings')+btn('leave',net?'Leave room':'Home'));
}
function results(){
 if(page!=='results')overlay('results','Finish','<div id="positions"></div>'+(net?net.host?btn('reset','Return everyone to room','primary'):'<p>Waiting for the host.</p>':btn('again','Race again','primary'))+btn('leave',net?'Leave room':'Home'));
 $('#positions').innerHTML=order.map((p,i)=>'<p>'+String(i+1).padStart(2,'0')+' &nbsp; '+escape(p.name)+(p===me?' · You':'')+'<b style="float:right">'+(p.finish<0?'Racing':fmt(p.finish))+'</b></p>').join('');
}
function back(){
 if(page==='lobby'||page==='results'){leave();return}
 if(page==='settings'&&me){pause();return}
 if(page==='phone'){if(me)pause();else if(net)lobby();else solo();return}
 if(page) {if(!me&&page==='solo')unpair();close()}else if(me)pause();
}
async function action(a){
 if(choosing)return;
 if(a==='nextCar'||a==='prevCar')return chooseModel((prefs.model+(a==='nextCar'?1:4))%5);
 if(/^quality[0-3]$/.test(a)){setQuality(qualityModes[Number(a.at(-1))]);save();settings();return}
 sound();
 if(a.startsWith('color')){prefs.color=+a.at(-1);save();setHome();return}
 if(a.startsWith('track')){prefs.id=+a.at(-1);save();orbit=0;setHome();return}
 switch(a){
 case 'back':back();break;
 case 'classic':case 'fun':{
   const invite=$('#entry')?.value||'';prefs.fun=a==='fun';save();
   if(page==='online'){online();$('#entry').value=invite}else solo();break
 }
 case 'less':case 'more':prefs.laps=(prefs.laps+(a==='less'?19:21))%21+1;save();setHome();break;
 case 'kit':overlay('kit','Driver & outfit',kit()+'<p>Original helmeted driver · Choose your race outfit.</p>'+btn('back','Done','primary'));break;
 case 'wear0':case 'wear1':case 'wear2':case 'wear3':case 'racer':{
   if(a==='racer')prefs.racer=!prefs.racer;else{prefs.racer=true;prefs.outfit=Number(a.slice(-1))}
   save();setHome();if(page==='solo')solo();else if(page==='online'){const code=$('#entry').value;online();$('#entry').value=code}else action('kit');break
 }
 case 'profile':overlay('profile','Driver','<label>Nickname<input id="name" maxlength="14" value="'+escape(prefs.name)+'"></label>'+btn('save','Save','primary'));$('#name').select();break;
 case 'save':prefs.name=$('#name').value.trim()||'Driver';save();close();setHome();break;
 case 'settings':settings();break;
 case 'switch':prefs.touch=!prefs.touch;save();settings();break;
 case 'audio':prefs.muted=!prefs.muted;save();settings();break;
 case 'screen':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Use your browser full screen option')}break;
 case 'solo':solo();break;
 case 'phoneRace':case 'phone':await phone();break;
 case 'online':online();break;
 case 'copyPad':case 'copy':try{await navigator.clipboard.writeText(a==='copy'?net.code:controller.url);$('#error').textContent='Copied'}catch{$('#error').textContent="Clipboard unavailable"}break;
 case 'host':case 'join':await enter(a);break;
 case 'start':case 'reset':if(net?.host)net.cmd=a;break;
 case 'race':case 'trial':begin(a);break;
 case 'view':view=(view+1)%3;break;
 case 'recover':keys.KeyR=true;break;
 case 'again':if(!net)begin(mode);break;
 case 'pause':pause();break;
 case 'returnLobby':if(net&&!me)lobby();break; case 'resume':close();break;
 case 'leave':leave();break;
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)action(b.dataset.act)});
modal.oncancel=e=>{e.preventDefault();back()};
addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key==='Enter'&&page==='profile'){action('save');return}
 if(e.key==='Enter'&&page==='online'){action('join');return}
 if(!me||page)return;
 e.preventDefault();keys[e.code]=true;
 if(e.code==='Escape')pause();
 if(e.code==='KeyC')action('view');
});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{keys={};if(me&&!page&&!net&&!controller)pause()});
addEventListener('pagehide',()=>{if(net)api('leave',{ticket:net.ticket,code:net.code},true).catch(()=>{});unpair()});
let ox;
home.onpointerdown=e=>{if(!e.target.closest("button")){ox=e.clientX;home.setPointerCapture(e.pointerId)}};
home.onpointermove=e=>{if(ox!==undefined){orbit+=(e.clientX-ox)*.009;ox=e.clientX}};
home.onlostpointercapture=()=>{ox=undefined};
function inputs(){
 if(page)return [0,0];
 const [pad,dx]=controller?.controls()||[0,0];
 let m=bits|pad;
 for(const [key,bit] of Object.entries({KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyA:4,ArrowLeft:4,KeyD:8,ArrowRight:8,Space:16,ShiftLeft:32,ShiftRight:32,KeyR:64}))if(keys[key])m|=bit;
 return [m,axis||dx/1000];
}
function miniMap(){
 const t=track(),c=$('#map').getContext("2d");
 if(!t.map){
   const x=t.pts.map(a=>a[0]),z=t.pts.map(a=>a[2]),scale=Math.min(194/(Math.max(...x)-Math.min(...x)),156/(Math.max(...z)-Math.min(...z)));
   const cx=(Math.max(...x)+Math.min(...x))/2,cz=(Math.max(...z)+Math.min(...z))/2;
   t.map=t.pts.map(([a,y,b])=>[110+(a-cx)*scale,90+(b-cz)*scale]);
 }
 c.clearRect(0,0,220,180);c.strokeStyle="#fff";c.lineWidth=5;c.beginPath();
 for(let i=0;i<t.map.length;i+=4)c.lineTo(...t.map[i]);c.closePath();c.stroke();
 for(const p of cars){const i=Math.floor(((p.d%t.length+t.length)%t.length)/t.step)%t.map.length;
   c.beginPath();c.arc(...t.map[i],p===me?8:6,0,Math.PI*2);c.fillStyle=p===me?'#ff6b2d':colors[p.color];c.fill();c.strokeStyle='#12151d';c.lineWidth=2;c.stroke()}
}
let stamp=0,prev=0,painted=0;
const timings=[];
let diagnostic;
let previousStamp=0;
const profileRun=location.hostname==='127.0.0.1'||location.hostname==='localhost';
function frame(now){
 const delta=Math.min(.15,(now-prev)/1000);prev=now;
 if(diagnostic&&me&&!page&&clock>=0&&delta>0){
   if(previousStamp)timings.push(now-previousStamp);
   previousStamp=now;
   if(timings.length===90){
     timings.sort((a,b)=>a-b);
     if(diagnostic)diagnostic.textContent=garage[me.model][1]+' · '+names[me.color]+' · '+(timings.reduce((a,b)=>a+b)/90).toFixed(1)+' ms avg · '+timings[85].toFixed(1)+' ms p95';
     console.info('[Frames]',garage[me.model][1],names[me.color],track().name,'mean',(timings.reduce((a,b)=>a+b)/90).toFixed(1),'p95',timings[85].toFixed(1),'ms');
     timings.length=0;
   }
 }
 if(me&&(net||!page||page==='results')){
   let [m,x]=inputs();const steps=Math.ceil(delta*60);
   keys.KeyR=false;
   for(let i=0;i<steps;i++){
     const dt=delta/steps;clock+=dt;
     if(clock>=0){
       for(const p of cars){
         if(net&&p!==me)remote(p,dt,track());else drive(p,track(),dt,clock,prefs.laps,m,x,prefs.sensitivity/100);
       }
       contacts(cars,net?me:null,track());
       if(fun)for(const p of cars)if(!net||p===me)powerups(p,track(),cars,!!net);
     }
   }
   order=[...cars].sort((a,b)=>a.finish>=0?(b.finish<0?-1:a.finish-b.finish):b.finish>=0?1:b.d-a.d);
   if(!fun&&me.best>0&&(!prefs.bests[prefs.id]||me.best<prefs.bests[prefs.id])){prefs.bests[prefs.id]=me.best;save()}
   if(me.finish>=0&&clock>me.finish+.7&&(!page||page==='results'))results();
   if(now-stamp>50){
    stamp=now;
    $('#stats').innerHTML='POS <b>'+(order.indexOf(me)+1)+' / '+cars.length+'</b> LAP <b>'+me.lap+' / '+prefs.laps+'</b> <span>'+fmt(Math.max(.001,clock))+'</span>';
    $('#speed').innerHTML='<strong>'+Math.round(Math.abs(me.speed)*3.6)+'</strong> KM/H<small>'+(me.boost?'NITRO':me.tank>.99?'NITRO READY':me.clean>=5?'CHARGING':'CLEAN '+me.clean.toFixed(1)+' / 5s')+'</small><meter value="'+me.tank+'"></meter>';
    $('#ping').textContent=net?Math.round(net.rtt)+' ms':'';
    const power=$('#power');
    power.textContent=fun?(me.show>0?me.event:me.shield>0?'SHIELD  '+me.shield.toFixed(1)+'s':me.turbo>0?'BOOST':me.stun>0?'PULSE HIT':''):'';
    power.style.color=me.stun>0?'#e1a2ff':me.shield>0?'#61edff':'#ffb65d';
    $('#statusBar').textContent=connection||(controller?padStatus:clock<4&&!prefs.touch?'WASD  Drive    ·    Shift  Nitro    ·    Space  Drift':'');
    $('#count').textContent=clock<0?Math.min(5,Math.ceil(-clock)):clock<.8?'GO':'';
    miniMap();
   }
 }
 if(!me||page)previousStamp=0;
 if(volume&&audio){
   const on=me&&!page&&!prefs.muted&&clock>=0;
   volume.gain.setTargetAtTime(on?.05:0,audio.currentTime,.05);
   if(on)osc.frequency.setTargetAtTime(38+Math.min(100,Math.abs(me.speed)*5)%65+(me.boost?30:0),audio.currentTime,.06);
 }
 if(!me&&now-painted<(page?400:42)){requestAnimationFrame(frame);return}
 painted=now;
 if(!me&&!page)orbit+=delta*.014;
 paint(track(),prefs.id,cars,me,prefs.color,orbit,delta,view,fun&&!!me,clock,prefs.model,prefs.racer,prefs.outfit);requestAnimationFrame(frame);
}
const statusLabel=$('#load-step');
let loaded=0,failed=false;
async function load(name,start){
 let timer;
 try{
   const result=await Promise.race([start(),new Promise((_,reject)=>{
     timer=setTimeout(()=>reject(new Error('timeout')),45000);
   })]);
   if(!failed)statusLabel.textContent='Loading car and circuit · '+(++loaded)+' / 11';
   console.info('[Grid]',name,Math.round(performance.now()),'ms');
   return result;
 }catch(error){
   console.error(name,error);
   throw new Error('Could not load '+name+'. Check your connection and try again.');
 }finally{clearTimeout(timer)}
}
(async()=>{
 statusLabel.textContent='Loading car and circuit…';
 const [data,render]=await Promise.all([
   load('tracks.json',async()=>{const r=await fetch('/tracks.json');if(!r.ok)throw Error(String(r.status));return r.json()}),
   world($('#world'),load)
 ]);
 tracks=data.map(prepare);paint=render;if(!track())prefs.id=0;setQuality(prefs.quality);
 if(prefs.model){
   statusLabel.textContent='Loading '+garage[prefs.model].join(' ')+'…';
   try{await paint.preload(prefs.model)}catch{prefs.model=0;console.warn('Selected car unavailable, using the Alfa')}
 }
 statusLabel.textContent='Drawing the starting grid…';
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 paint(track(),prefs.id,[],null,prefs.color,orbit,0,view,false,0,prefs.model,prefs.racer,prefs.outfit);
 setHome();message.hidden=true;
 if($('#world').dataset.quality==='4K'&&prefs.quality!=='4K')toast('4K unavailable · using Auto');
 document.dispatchEvent(new Event('strada-ready'));
 if(profileRun&&location.search==='?timing'){
   diagnostic=document.createElement('small');
   diagnostic.style.cssText='position:fixed;left:6px;bottom:3px;background:#111;color:white;z-index:4;padding:3px;pointer-events:none';
   diagnostic.textContent='First render '+Math.round(performance.now())+' ms';
   document.body.append(diagnostic);
 }
 console.info('[Grid] First render',Math.round(performance.now()),'ms');
 requestAnimationFrame(frame);
})().catch(e=>{
 failed=true;document.dispatchEvent(new Event('strada-ready'));
 statusLabel.textContent=e.message||'Could not start the game.';
 $('#retry').hidden=false;message.hidden=false;console.error(e);
});
