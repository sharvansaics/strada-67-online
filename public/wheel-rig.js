import * as T from './three.js';

// The compressed GLB batches by material. Recover just the tire and rim
// triangles in model space, sharing the original GPU vertex buffers.
export function splitWheels(source){
 const axles=new T.Group();
 const hubs=[[.05512,.03738,.091705],[-.05512,.03738,.091705],
             [.058645,.03835,-.101585],[-.058645,.03835,-.101585]];
 for(const center of hubs){
   const pivot=new T.Group();pivot.position.set(...center);axles.add(pivot);
 }
 source.updateMatrixWorld(true);
 source.traverse(m=>{
   if(!m.isMesh)return;
   const name=m.material.name,rubber=name.endsWith('AOphong2');
   if(!rubber&&!name.includes('car_paint'))return;
   const g=m.geometry,index=g.index,point=new T.Vector3();
   const groups=[[],[],[],[],[]];
   for(let j=0;j<index.count;j+=3){
     const k=index.getX(j);
     point.fromBufferAttribute(g.attributes.position,k).applyMatrix4(m.matrixWorld);
     const slot=(point.x>0?0:1)+(point.z>0?0:2);
     const [x,y,z]=hubs[slot];
     const rim=Math.abs(point.x-x)<.011&&Math.hypot(point.y-y,point.z-z)<.016;
     groups[rubber||rim?slot:4].push(k,index.getX(j+1),index.getX(j+2));
   }
   const part=ids=>{
     const geom=new T.BufferGeometry();
     for(const [key,attribute] of Object.entries(g.attributes))geom.setAttribute(key,attribute);
     geom.setIndex(ids);return geom;
   };
   for(let i=0;i<4;i++){
     if(!groups[i].length)continue;
     const piece=new T.Mesh(part(groups[i]),m.material);
     piece.applyMatrix4(m.matrixWorld);
     piece.position.sub(axles.children[i].position);
     axles.children[i].add(piece);
   }
   if(groups[4].length)m.geometry=part(groups[4]);else m.visible=false;
 });
 return axles;
}

export function rollWheels(obj,speed,angle,dt){
 obj.spin=(obj.spin+(obj.id?-1:1)*speed*dt/[.308,.32,.344,.365,.35][obj.id||0])%(Math.PI*2);
 for(const hub of obj.wheels.children){
   const side=hub.position.x*(obj.id?-1:12.28),base=[2.37,2.85,2.65,2.7,2.29][obj.id||0];
   // Inside front tire follows the tighter circle (Ackermann steering).
   const turn=(obj.id?hub.position.z<0:hub.position.z>0)?Math.atan2(base*Math.tan(angle),base-side*Math.tan(angle)):0;
   hub.rotation.set(obj.spin,turn,0,"YXZ");
 }
}
