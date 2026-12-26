import * as T from './three.js';
import {items,itemColors} from './drive.js';

function texture(size,draw){
 const c=document.createElement("canvas");c.width=c.height=size;draw(c.getContext("2d"),size);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
function gateTexture(kind){
 return texture(256,ctx=>{
   ctx.translate(128,128);
   const c=itemColors[kind];
   const glow=ctx.createRadialGradient(0,0,68,0,0,127);
   glow.addColorStop(0,"#07111de0");glow.addColorStop(.44,c+"ad");glow.addColorStop(1,c+"00");
   ctx.fillStyle=glow;ctx.fillRect(-128,-128,256,256);
   ctx.strokeStyle=c;ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,0,91,0,Math.PI*2);ctx.stroke();
   ctx.strokeStyle="white";ctx.fillStyle="white";ctx.lineWidth=7;ctx.lineJoin="round";
   if(kind===0){
     for(const y of [-58,-31]){ctx.beginPath();ctx.moveTo(-33,y+21);ctx.lineTo(0,y);ctx.lineTo(33,y+21);ctx.stroke()}
   }else if(kind===1){
     ctx.beginPath();ctx.moveTo(0,-62);ctx.lineTo(29,-51);ctx.quadraticCurveTo(29,-15,0,0);ctx.quadraticCurveTo(-29,-15,-29,-51);ctx.closePath();ctx.stroke();
   }else{
     ctx.beginPath();for(const [x,y] of [[7,-70],[-27,-25],[-5,-25],[-14,4],[27,-42],[5,-42]])ctx.lineTo(x,y);ctx.closePath();ctx.fill();
   }
   ctx.font="italic 900 33px Arial";ctx.textAlign="center";ctx.fillText(items[kind],0,44);
 });
}
const basic=opts=>new T.MeshBasicMaterial({toneMapped:false,...opts});
export function gearFX(){
 const flame=new T.Group();
 const cone=new T.ConeGeometry(1,1,10,1,true);
 for(const side of [-1,1]){
   const pipe=new T.Group();pipe.position.set(.267*side,.185,1.93);
   for(const [r,l,color,opacity] of [[.133,1.45,0xff4507,.6],[.093,1.05,0xffa222,.95],[.075,.72,0xfff4a8,1],[.084,.38,0x51eaff,1]]){
     const plume=new T.Mesh(cone,basic({color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));
     plume.position.z=l*.5;plume.rotation.x=Math.PI*.5;plume.scale.set(r,l,r);pipe.add(plume);
   }
   flame.add(pipe);
 }
 const aura=new T.Mesh(new T.TorusGeometry(1.18,.026,6,40),basic({color:0x33ecff}));
 aura.rotation.x=Math.PI/2;aura.scale.y=1.85;
 return {flame,aura};
}
export function fx(scene){
 const cloud=texture(128,ctx=>{
  const grad=ctx.createRadialGradient(64,64,0,64,64,64);
  grad.addColorStop(0,'#fffffff0');grad.addColorStop(.6,'#e1dfd568');grad.addColorStop(1,'#adafb500');
  ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 });
 // Reuse a fixed sprite pool. Smoke stays in world space behind the wheels.
 const particles=Array.from({length:88},()=>{
  const obj=new T.Sprite(new T.SpriteMaterial({map:cloud,transparent:true,depthWrite:false}));
  obj.visible=false;scene.add(obj);return obj;
 });
 const signs=items.map((label,i)=>new T.SpriteMaterial({map:gateTexture(i),toneMapped:false,transparent:true,depthWrite:false}));
 const rows=Array.from({length:6},(_,i)=>{
   const gate=new T.Sprite(signs[i%3]);gate.scale.setScalar(2.55);scene.add(gate);return gate;
 });
 let current=0;
 const offset=new T.Vector3();
 function wheel(obj,p,i,dt,time,menu){
   const {flame,aura,group}=obj;
   flame.visible=!!p.boost;
   if(p.boost)for(const pipe of flame.children)pipe.scale.z=.76+Math.random()*.52;
   aura.visible=p.shield>0||p.stun>0;
   if(aura.visible){aura.material.color.set(p.stun>0?itemColors[2]:itemColors[1]);aura.position.y=.26+Math.sin(time*9)*.13}
   if(menu||Math.abs(p.speed)<8||!(Math.abs(p.steer)>.52&&p.speed>13||p.brake||p.stun>0||Math.abs(p.x)>5.68))return;
   p.emit=(p.emit||0)-dt;if(p.emit>0)return;p.emit=i===0?.026:.07;
   for(const side of [-1,1]){
     const puff=particles[current++%particles.length];puff.visible=true;
     puff.position.copy(offset.set(.72*side,.115,1.21).applyQuaternion(group.quaternion)).add(group.position);
     puff.life=0;puff.spin=side*(.3+Math.random());puff.material.rotation=Math.random()*6;
     puff.material.color.set(p.stun>0?0xbd87ed:Math.abs(p.x)>5.68?0xd2b69a:0xe0e4e9);
   }
 }
 function update(dt,time,t,me,fun,menu){
   for(const s of particles)if(s.visible){
     s.life+=dt*1.3;
     if(s.life>=1||menu){s.visible=false;continue}
     s.position.y+=dt*(.75+s.life);s.position.x+=dt*s.spin*.5;
     s.scale.setScalar(.68+s.life*2.16);s.material.opacity=.54*(1-s.life)**2;s.material.rotation+=dt*s.spin;
   }
   for(const g of rows)g.visible=false;
   if(!fun)return;
   const count=Math.floor(t.length/170),step=t.length/count;
   const next=Math.ceil((me.d-62+.7)/step);
   for(let i=0;i<2;i++)for(let lane=-1;lane<=1;lane++){
     const row=(next+i+count)%count,sign=rows[3*i+(row+lane+3)%3];
     sign.visible=true;const pos=t.at(62+row*step,lane*3.4,1.14+.08*Math.sin(time*4+lane));
     sign.position.set(pos.x,pos.y,pos.z);
   }
 }
 return {wheel,update};
}
