import {racer} from './racer.js';
import {splitWheels,rollWheels} from "./wheel-rig.js";
import {fx,gearFX} from "./effects.js";
import * as T from './three.js';
import {colors} from './drive.js';
const {PI,sin,cos,atan2,max,min,abs}=Math;
const v=(p)=>new T.Vector3(p.x,p.y,p.z);
const mesh=(geo,mat)=>new T.Mesh(geo,mat);
const flat=(color,options)=>new T.MeshBasicMaterial({color,...options});
const pbr=(color,options)=>new T.MeshStandardMaterial({color,...options});
function skyline(){
 const c=document.createElement('canvas');c.width=1024;c.height=512;
 const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512);
 for(const [pct,color] of [[0,'#38699e'],[.22,'#6c9fcb'],[.445,'#d8e4e9'],[.494,'#fff6dd'],[.505,'#8c7c6e'],[.64,'#4b4746'],[1,'#333238']])g.addColorStop(pct,color);
 ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
 for(let i=0;i<2;i++){
   const x=80+720*i,glow=ctx.createRadialGradient(x,195,2,x,195,95);
   glow.addColorStop(0,'#fff');glow.addColorStop(.08,'#fff9e6');glow.addColorStop(.24,'#fff8da80');glow.addColorStop(1,'#fff7e000');ctx.fillStyle=glow;ctx.fillRect(x-95,100,190,190);
 }
 const tx=new T.CanvasTexture(c);tx.mapping=T.EquirectangularReflectionMapping;tx.colorSpace=T.SRGBColorSpace;return tx;
}
export async function world(canvas,load){
 if(!canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'}))throw new Error('WebGL 2 is unavailable. Check hardware acceleration or use another browser.');
 const mobile=matchMedia('(pointer:coarse)').matches;
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.07,640);
 scene.environment=scene.background=skyline();scene.environmentIntensity=.83;
 const sun=new T.DirectionalLight(0xffedd3,2.38);scene.add(sun,sun.target,new T.HemisphereLight(0xd9efff,0xbba28c,.8));
 renderer.shadowMap.enabled=!mobile;renderer.shadowMap.type=T.PCFSoftShadowMap;
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{near:.5,far:95,top:20,bottom:-20,left:-20,right:20});sun.shadow.normalBias=.018;sun.shadow.bias=-.0004;
 const loader=new T.TextureLoader(),textures={};
 const [driverData,details,model]=await Promise.all([
   load('racer.json',async()=>{const r=await fetch('/racer.json');if(!r.ok)throw Error(String(r.status));return r.json()}),
   load('landmarks.json',async()=>{const r=await fetch('/landmarks.json');if(!r.ok)throw Error(String(r.status));return r.json()}),
   load('alfa.glb',()=>new T.GLTFLoader().loadAsync('/alfa.glb')),
   ...['road.jpg','road_n.jpg','soil.jpg','stone.jpg','stone_n.jpg','fir.webp','contact.webp'].map(async path=>{
   const tx=await load(path,()=>loader.loadAsync('/'+path));
   if(!path.includes('_n'))tx.colorSpace=T.SRGBColorSpace;
   if(!path.endsWith('webp'))tx.wrapS=tx.wrapT=T.RepeatWrapping;
   tx.anisotropy=min(6,renderer.capabilities.getMaxAnisotropy());textures[path.split('.')[0]]=tx;
 })]);
 const effects=fx(scene);
 const source=model.scene;
 const {road,road_n,soil,stone,stone_n,fir,contact}=textures;
 const chrome=pbr(0x9da8b1,{metalness:.90,roughness:.31,side:T.DoubleSide});
 const glass=pbr(0x19374a,{metalness:.36,roughness:.11,transparent:true,opacity:.65,side:T.DoubleSide,depthWrite:false});
 const wheelSource=splitWheels(source);
 for(const part of [source,wheelSource])part.traverse(m=>{
  if(!m.isMesh)return;
  const k=m.material.name;
  m.castShadow=m.receiveShadow=true;
  if(k.includes('VRay'))m.visible=false;
  else if(/Chrome|miror|car_paint/.test(k))m.material=chrome;
  else if(/hdri|lamp1/.test(k)){m.material=glass;m.castShadow=false}
  else if(k.endsWith('AOphong2'))m.material=pbr(0x232323,{roughness:.81,map:m.material.map,side:T.DoubleSide});
 });
 const shadow=mesh(new T.PlaneGeometry(2.96,5.45),flat(0x1a1010,{map:contact,transparent:true,opacity:.9,depthWrite:false}));
 shadow.rotation.x=-PI/2;shadow.position.y=.032;
 const pool=[],catalog=new Map(),pending=new Map();
 function preloadModel(id){
   if(!id||catalog.has(id))return Promise.resolve();
   if(pending.has(id))return pending.get(id);
   if(!Number.isInteger(id)||id<1||id>4)return Promise.reject(new Error('Unknown car'));
   const started=performance.now();
   const request=(async()=>{
     const r=await fetch('/cars/'+id+'.glb',{signal:AbortSignal.timeout(22000)});
     if(!r.ok)throw Error('Vehicle unavailable');
     const glb=await new T.GLTFLoader().parseAsync(await r.arrayBuffer(),'');
     const body=glb.scene,wheels=new T.Group();
     for(const name of ['HubFL','HubFR','HubRL','HubRR']){
       const pivot=body.getObjectByName(name);
       if(!pivot)throw Error('Missing wheel '+name);
       wheels.add(pivot);
     }
     for(const root of [body,wheels])root.traverse(m=>{
       if(!m.isMesh)return;
       m.castShadow=!m.material.transparent;m.receiveShadow=true;
       if(m.material.transparent){m.material.depthWrite=true;m.material.opacity=.38;m.material.envMapIntensity=.76}
     });
     catalog.set(id,{body,wheels});
     console.info('[Garage]',id,Math.round(performance.now()-started),'ms');
   })().finally(()=>pending.delete(id));
   pending.set(id,request);return request;
 }
 function vehicle(i,color,requested=0){
   const id=catalog.has(requested)?requested:0;
   if(pool[i]?.id!==id){
     const prior=pool[i];
     if(prior){
       scene.remove(prior.group);prior.driver?.mesh.dispose();
       prior.paint.dispose();prior.lights.dispose();
       for(const effect of [prior.flame,prior.aura])effect.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});
     }
     const asset=catalog.get(id);
     const group=new T.Group(),body=(asset?.body||source).clone(),paint=new T.MeshPhysicalMaterial({
       metalness:.43,roughness:.34,clearcoat:.32,clearcoatRoughness:.26,side:T.DoubleSide,envMapIntensity:.72});
     const lights=pbr(0x991817,{emissive:0xff1406}),{flame,aura}=gearFX();
     body.traverse(m=>{if(m.isMesh){
       if(m.material.name.endsWith("lambert17")||m.material.name==='Paint'){paint.aoMap=m.material.aoMap;paint.aoMapIntensity=.65;m.material=paint}
       if(m.material.name.endsWith("rear_lights")||m.material.name==='Tail')m.material=lights;
     }});
     const wheels=(asset?.wheels||wheelSource).clone();
     const pad=shadow.clone();
     if(!id){
       body.scale.setScalar(12.28);body.rotation.y=PI;body.position.y=-.153;
       wheels.scale.copy(body.scale);wheels.rotation.y=PI;wheels.position.y=body.position.y;
     }else{
       const rear=[0,2.31,2.21,1.84,1.9][id];
       flame.position.z=rear-1.94;flame.position.y=id===1?.33:.08;
       pad.scale.set(1.12,[1,1.15,1.09,1.02,.96][id],1);
     }
     group.add(body,wheels,pad,flame,aura);scene.add(group);pool[i]={id,group,body,wheels,spin:0,paint,lights,flame,aura};
   }
   const obj=pool[i];obj.paint.color.set(colors[color]);obj.group.visible=true;return obj;
 }
 let waves=null,track,ground=new T.Group(),idx=-1,garageD=0;
 function build(t,id){
   if(id===idx)return;idx=id;track=t;
   if(waves)waves.dispose();scene.remove(ground);ground.traverse(m=>{if(m.geometry){if(m.material.map?.isCanvasTexture)m.material.map.dispose();m.geometry.dispose();m.material.dispose();if(m.isInstancedMesh)m.dispose()}});
   ground=new T.Group();scene.add(ground);
   scene.fog=new T.FogExp2([0xd8cfbf,0xc2d4df,0xb8dcee,0xdce6f3][id],[.0047,.005,.004,.0065][id]);
   let seed=375+id;
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const layer=(a,b,y,mat,tile=8,skip=0,drop=0)=>{
     const points=[],uv=[],tri=[],n=t.pts.length;
     for(let i=0;i<=n;i++){
       let d=t.step*i,l=t.at(d,a,y),r=t.at(d,b,y);
       if(drop){if(abs(a)>10)l.y+=drop;if(abs(b)>10)r.y+=drop}
       points.push(l.x,l.y,l.z,r.x,r.y,r.z);uv.push(0,d/tile,(b-a)/tile,d/tile);
       if(i<n&&(!skip||i%skip===0)){let k=i*2;tri.push(k,k+1,k+2,k+2,k+1,k+3)}
     }
     const geom=new T.BufferGeometry();geom.setAttribute("position",new T.Float32BufferAttribute(points,3));geom.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geom.setIndex(tri);geom.computeVertexNormals();
     const m=mesh(geom,mat);m.receiveShadow=true;ground.add(m);
   };
   layer(-6.5,6.5,0,pbr(id===3?0xb9c4c8:0xa49c95,{map:road,normalMap:road_n,normalScale:new T.Vector2(.52,.52),roughness:.85}),6.5);
   const white=pbr(0xeeeae0);
   layer(-.07,.07,.013,white,1,3);
   const box=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(1,1);
   const vertices=rock.attributes.position;
   for(let i=0;i<vertices.count;i++){
     let x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i),f=1+.13*sin(x*11+z*4)+.09*cos(7*y);
     vertices.setXYZ(i,x*f,y*f,z*f);
   }
   rock.computeVertexNormals();
   const batches=[];
   function instances(geometry,mat,casts=true){
     const poses=[];batches.push({geometry,mat,poses,casts});
     return (p,w,h,d,rot=0,tilt=0)=>{
       poses.push(new T.Matrix4().compose(v(p),new T.Quaternion().setFromEuler(new T.Euler(0,rot,tilt)),new T.Vector3(w,h,d)));
     };
   }
   // Wind-eroded sandstone layers and dry grass, shared in local batches.
   const outcrop=new T.CylinderGeometry(.34,.5,1,23,13);
   const vert=outcrop.attributes.position;
   for(let i=0;i<vert.count;i++){
     const x=vert.getX(i),z=vert.getZ(i),y=vert.getY(i),a=Math.atan2(z,x);
     const f=1+.081*sin(a*5)+.073*cos(11*a)+.03*cos(y*73)+.037*sin(y*20);
     vert.setXYZ(i,x*f,y+.026*cos(a*5),z*f);
   }
   outcrop.computeVertexNormals();
   const mesa=instances(outcrop,pbr(0xcb8051,{map:stone,normalMap:stone_n,roughness:.9}));
   const blades=[];
   for(let i=0;i<12;i++){
     const a=i*2.4,x=.22*cos(a),z=.22*sin(a);
     blades.push(x-.048,0,z,x+.048,0,z,x*2.4,.58+.38*cos(3*a),z*2.4);
   }
   const bush=new T.BufferGeometry();bush.setAttribute("position",new T.Float32BufferAttribute(blades,3));bush.computeVertexNormals();
   const grass=instances(bush,new T.MeshLambertMaterial({color:[0xba8f40,0x65933e,0x9cac53,0xc1b392][id],side:T.DoubleSide}),false);
   const boulder=instances(rock,pbr([0xe79b69,0x898b7e,0xc19973,0xe7efff][id],{map:stone,normalMap:stone_n,roughness:.97,flatShading:true}));
   const tree=instances(new T.PlaneGeometry(),new T.MeshLambertMaterial({map:fir,emissiveMap:fir,emissive:id===3?0xa6c1de:0x93b374,emissiveIntensity:id===3?1.1:.59,color:id===3?0xe3f4ff:0xf7ffea,side:T.DoubleSide,alphaTest:.4}),false);
   const rail=instances(box,pbr(0x9a9992,{metalness:.65,roughness:.49})),post=instances(box,pbr(0x514e48));
   const red=instances(box,pbr(0xde371c)),ivory=instances(box,white),black=instances(box,pbr(0x21242b));
   // Reserve space for roofs, porches and sight lines before scattering props.
   const lots=details.sites[id].filter(([name])=>['villa','cottage','cabin','chalet','station','tower','lighthouse'].includes(name))
     .map(([name,d,x,h,s])=>({...t.at(d,x),radius:(name==='station'?9:7)*s}));
   const clearLot=(q,r)=>!lots.some(p=>(q.x-p.x)**2+(q.z-p.z)**2<(p.radius+r)**2);
   const safe=(p,r)=>{for(let i=0;i<t.pts.length;i+=3){const a=t.pts[i];if((p.x-a[0]*.001)**2+(p.z-a[2]*.001)**2<r*r)return false}return true};
   for(const side of [-1,1]){
     const coast=id===2&&side===-1;
     const edge=side*6.5,far=side*(coast?12:32);
     layer(min(edge,far),max(edge,far),-.016,pbr([0xf1ad6b,0x717044,0xd8ab76,0xffffff][id],{map:id===1?soil:id===3?null:stone,normalMap:stone_n}),7,0,coast?-3:-1.15);
     layer(side*5.83-.07,side*5.83+.07,.009,white);
     layer(side*6.2-.26,side*6.2+.26,.025,pbr(0xdf3824));
     layer(side*6.2-.26,side*6.2+.26,.045,white,1,2);
     for(let i=0;i<t.pts.length;i+=2){
       const d=i*t.step,p=t.at(d,side*6.82,.57);
       if(coast||i%54<34){
         post(t.at(d,side*6.82,.34),.13,.79,.15,p.yaw);
         const z=t.at(d+t.step,side*6.82,.56);
         rail(z,.12,.29,t.step*2+.08,z.yaw);(i%4?red:ivory)(t.at(d,side*6.82,.73),.15,.13,.23,p.yaw);
       }
       if(coast)continue;
       for(let m=0;m<4;m++){
         const h=.31+rand()*.72,q=t.at(d+rand()*5,side*(7+rand()*4.9),-.12),angle=rand()*6;
         if(clearLot(q,.2))grass(q,h,h,h,angle);
       }
       if(d>105&&d%170>54&&rand()<[.44,.18,.21,.38][id]){
         const size=.9+rand()**2*7.5,q=t.at(d,side*(8+size+rand()*7),-.67);
         if(clearLot(q,size*.68)&&safe(q,7+size*1.2))boulder(q,size,size*(.67+rand()*(id===0?1.78:1)),size,rand()*6,rand()*.41);
       }
       for(let j=0;j<[0,4,1,2][id];j++){
         if(j===0&&d%65<18)continue;
         const h=6+rand()*15,q=t.at(d+rand()*5,side*(9+rand()*18),h*.5-1.1);
         if(!clearLot(q,h*.14)||!safe(q,7+h*.23))continue;
         const rot=rand()*PI;tree(q,h*.5,h,1,rot);
         if(j<2)tree(q,h*.5,h,1,rot+PI*.5);
       }
     }
   }
   // Scatter smaller verge rocks in irregular clusters, leaving the exits open.
   for(let d=13;d<t.length;d+=19+rand()*16){
     const side=id===2||rand()>.5?1:-1;
     for(let j=0;j<4;j++){
       const radius=.34+rand()*.98,q=t.at(d+rand()*6,side*(7.92+rand()*3.3),-.12);
       if(clearLot(q,radius))boulder(q,radius,radius*.66,radius*1.26,rand()*6,.19);
     }
   }
   const cache=new Map();
   const end=new T.Shape();end.moveTo(-.5,-.5);end.lineTo(0,.5);end.lineTo(.5,-.5);end.closePath();
   const gable=new T.ExtrudeGeometry(end,{depth:1,bevelEnabled:false}).translate(0,0,-.5);
   const forms={box,gable,tube:new T.CylinderGeometry(.5,.5,1,12),cone:new T.ConeGeometry(.5,1,12),ball:new T.SphereGeometry(.5,16,10),bud:new T.SphereGeometry(.5,8,4)};
   const place=(name,d,x,h=0,sc=1,yaw=0)=>{
     const p=t.at(d,x,h);if(name==="sail")p.y=-2.85;
     if(name==="bridge"&&abs(t.turn(d+18,36))>.0035)return;
     if(name==="mesa"&&!safe(p,8+18*sc))return;
     if(['villa','cottage','tower','cabin','chalet','station','lighthouse','sail'].includes(name)&&!safe(p,12.5))return;
     if(name==="mesa"){mesa(p,34*sc,27*sc,24*sc,d);return}
     const rot=p.yaw+yaw,base=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),rot);
     if(name==="bridge"){
       const front=t.at(d+36),delta=v(front).sub(v(p));
       base.setFromEuler(new T.Euler(atan2(delta.y,Math.hypot(delta.x,delta.z)),atan2(-delta.x,-delta.z),0,'YXZ'));
     }
     const building=['villa','cottage','chalet','cabin','station'].includes(name);
     for(const [shape,col,a,b,c,w,height,depth,tilt,pitch,u] of details.kit[name]){
       const glazing=building&&['1f343d','66828a','244154'].includes(col);
       const key=shape+(glazing?'window':building?'house':col);
       if(!cache.has(key)){
         const poses=[];cache.set(key,poses);
         const mat=pbr(building?0xffffff:'#'+col,glazing?{roughness:.17,metalness:.57}:building?
            {normalMap:stone_n,normalScale:new T.Vector2(.13,.13),roughness:.82}:{roughness:.74});
         if(!building&&col==='ffbd41')mat.emissive.set(0x884502);
         batches.push({geometry:forms[building&&shape==='ball'?'bud':shape],mat,poses,casts:!glazing&&!(building&&shape==='ball')});
       }
       const center=new T.Vector3(a,b,c).multiplyScalar(sc).applyQuaternion(base).add(v(p));
       // Mirror the stripes, not the sign board. Rotating the whole board
       // previously put left-turn arrows on the side facing away from drivers.
       const tiltZ=name==='arrow'&&x>0?-tilt:tilt;
       const spin=base.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch,u,tiltZ,'YXZ')));
       const matrix=new T.Matrix4().compose(center,spin,new T.Vector3(w*sc,height*sc,depth*sc));
       if(building)matrix.tint=new T.Color('#'+col);
       cache.get(key).push(matrix);
     }
   };
   for(const spec of details.sites[id])place(...spec);
   for(let d=56;d<t.length;d+=14){
     const k=t.turn(d,22);
     if(abs(k)>.006)place('arrow',d,Math.sign(k)*7.62,0,1,-Math.sign(k)*.34);
   }
   place("start",0,0);
   const logo=document.createElement('canvas');logo.width=1024;logo.height=152;
   const ctx=logo.getContext('2d');ctx.textAlign="center";ctx.fillStyle="white";ctx.font="italic 1000 112px Arial";
   ctx.fillText("STRADA  67",512,115);
   const badge=mesh(new T.PlaneGeometry(9,1.36),flat(0xffffff,{map:new T.CanvasTexture(logo),transparent:true,toneMapped:false}));
   badge.position.set(0,5.48,.643);ground.add(badge);
   for(let i=0;i<56;i++){
     const a=i*2.399,r=480+rand()*110,h=28+rand()*81;
     boulder({x:245+cos(a)*r,y:-20,z:-65+sin(a)*r},75,h,75,a);
   }
   for(let j=0;j<3;j++)for(let i=0;i<32;i++)((i+j)%2?ivory:black)(t.at(j*.38,-5.89+i*.38,.024),.38,.016,.38);
   for(const {geometry,mat,poses,casts} of batches){
     if(!poses.length)continue;
     const bins=new Map();
     for(const pose of poses){
       const e=pose.elements,key=poses.length<90?0:Math.floor(e[12]/115)*64+Math.floor(e[14]/115);
       if(!bins.has(key))bins.set(key,[]);bins.get(key).push(pose);
     }
     for(const bin of bins.values()){
       const obj=new T.InstancedMesh(geometry,mat,bin.length);
       bin.forEach((p,i)=>{obj.setMatrixAt(i,p);if(p.tint)obj.setColorAt(i,p.tint)});obj.castShadow=casts;obj.receiveShadow=true;ground.add(obj);
     }
   }
   const base=mesh(new T.PlaneGeometry(1800,1800),pbr([0x975f40,0x485642,0x23809d,0xcee4f0][id],{roughness:id===2?.22:.92}));
   waves=null;
   if(id===2){
     waves=road_n.clone();waves.repeat.set(156,168);
     base.material.normalMap=waves;base.material.normalScale.set(.28,.2);
   }
   base.rotation.x=-PI/2;base.position.y=id===2?-2.7:-24;ground.add(base);garageD=id===0?825:68;
 }
 let preset='Auto',scale=1,frameCost=0,samples=0;
 const resize=()=>{
   const gl=renderer.getContext();
   if(preset==='4K'){
     const bounds=gl.getParameter(gl.MAX_VIEWPORT_DIMS);
     if(min(...bounds,gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),renderer.capabilities.maxTextureSize)<3840)preset='Auto';
   }
   const ratio=preset==='4K'?min(3840/max(innerWidth,innerHeight),2160/min(innerWidth,innerHeight)):min(min(devicePixelRatio,mobile?1.35:1.5)*(preset==='High'?1.25:1),Math.sqrt((preset==='High'?3200000:2050000)/(innerWidth*innerHeight)))*scale;
   renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight,false);
   if(preset==='4K'&&(gl.drawingBufferWidth<innerWidth*ratio-2||gl.drawingBufferHeight<innerHeight*ratio-2)){
     preset='Auto';return resize();
   }
   camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 };
 resize();addEventListener('resize',resize);
 let look=null;
 function render(t,id,cars,me,color,orbit,dt,view,fun,clock,model=0,showDriver=true,style=0){
   build(t,id);
   if(waves){waves.offset.x+=dt*.023;waves.offset.y+=dt*.032}
   for(const obj of pool)if(obj)obj.group.visible=false;
   const menu=!me,portrait=innerWidth/innerHeight<.91;
   if(menu){me={d:garageD,x:1.35,color,heading:0,model,racer:showDriver,outfit:style};cars=[me];look=null}
   for(let i=0;i<cars.length;i++){
     const p=cars[i],obj=vehicle(i,p.color,p.model),pos=t.at(p.d,p.x,.007);
     obj.group.position.copy(v(pos));
     obj.group.rotation.set(atan2(t.at(p.d+2.5).y-t.at(p.d-2.5).y,5),pos.yaw,0,"YXZ");
     obj.group.rotateY(p.heading);
     if(p.racer!==false&&(menu||p===me||abs(p.d-me.d)<28)){
       const outfit=(p.outfit|0)&3;
       if(obj.driver?.outfit!==outfit){
         if(obj.driver){obj.group.remove(obj.driver.root);obj.driver.mesh.dispose()}
         obj.driver=racer(driverData,obj.id,outfit);obj.group.add(obj.driver.root);
       }
       obj.driver.root.visible=true;
       obj.driver.steer(p.angle||0);
     }else if(obj.driver)obj.driver.root.visible=false;
     rollWheels(obj,p.speed||0,p.angle||0,dt);
     obj.body.rotation.z=(p.g||0)*.04;obj.body.rotation.x=-(p.accel||0)*.004;
     obj.lights.emissiveIntensity=p.brake?3:.13;effects.wheel(obj,p,p===me?0:1,dt,clock,menu);
     obj.group.visible=menu||p===me&&view!==2||p!==me&&Math.abs(p.d-me.d-Math.round((p.d-me.d)/t.length)*t.length)<195;
   }
   effects.update(dt,clock,t,me,fun,menu);
   let pos=t.at(me.d,me.x),focus=v(pos);
   sun.position.copy(focus).add(new T.Vector3(-18,28,-14));sun.target.position.copy(focus);
   if(menu){
     const a=pos.yaw+orbit+.84,dist=portrait?Math.max(7.6,4.65/camera.aspect):6.7;
     camera.position.copy(focus).add(new T.Vector3(-sin(a)*dist,1.42,-cos(a)*dist));
     camera.fov=portrait?52:Math.max(35,55/camera.aspect);
     camera.lookAt(focus.clone().add(new T.Vector3(0,.5,0)));
     camera.setViewOffset(innerWidth,innerHeight,portrait?0:-innerWidth*.145,innerHeight*(portrait?.18:.075),innerWidth,innerHeight);
   }else{
     camera.clearViewOffset();
     const goal=pos.yaw+me.heading;
     const grade=(t.at(me.d+2.5).y-t.at(me.d-2.5).y)*.2*cos(me.heading);
     look=look===null||view===2?goal:look+atan2(sin(goal-look),cos(goal-look))*(1-Math.exp(-dt*12));
     let dist=[6.1,8.1,.32][view]+(portrait&&view!==2?1.2:0);
     camera.position.set(pos.x+sin(look)*dist,pos.y-dist*grade+[2.25,3.6,1.25][view]+me.bump*Math.random()*.1,pos.z+cos(look)*dist);
     camera.lookAt(pos.x-sin(look)*13,pos.y+13*grade+(view===2?1.07:.55),pos.z-cos(look)*13);
     camera.fov+=(58+(portrait?14:0)+abs(me.speed)*.16+(me.boost?7:0)-camera.fov)*(1-Math.exp(-dt*6));
   }
   if(!menu&&dt>0&&preset==='Auto'){
     frameCost+=dt;samples++;
     if(samples>=65){
       const avg=frameCost/samples;
       const next=avg>.026?max(.65,scale-.12):avg<.0175?min(1,scale+.06):scale;
       if(scale!==next){scale=next;resize()}
       frameCost=samples=0;
     }
   }
   camera.updateProjectionMatrix();renderer.render(scene,camera);
 }
 render.preload=preloadModel;
 render.quality=name=>{
   preset=name;scale=name==='Performance'?.7:1;frameCost=samples=0;
   renderer.shadowMap.enabled=name==='4K'||name==='High'||(!mobile&&name==='Auto');
   resize();return preset;
 };
 return render;
}
