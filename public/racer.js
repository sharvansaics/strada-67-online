import * as T from './three.js';
const ball=new T.SphereGeometry(.5,10,7);
const cloth=new T.MeshStandardMaterial({roughness:.59,metalness:.045,envMapIntensity:.72});
const vec=(...a)=>new T.Vector3(...a),up=vec(0,1,0);
export function racer(data,id,outfit){
 const parts=data.outfits[outfit],root=new T.Group(),bones={};
 const mesh=new T.InstancedMesh(ball,cloth,parts.length);
 const [x,y,z,scale]=data.seats[id];root.position.set(x,y,z);root.scale.setScalar(scale);
 root.add(mesh);
 const joint=(name,parent,x,y,z)=>{
   const b=new T.Bone();b.name=name;parent.add(b);b.position.set(x,y,z);bones[name]=b;return b;
 };
 const hip=joint('pelvis',root,0,0,0),chest=joint('spine',hip,0,.394,.077);
 joint('neck',chest,0,.081,-.008);joint('head',bones.neck,0,.126,-.021);
 const map=new Map(),q=new T.Quaternion(),mat=new T.Matrix4();
 const set=(i,p,rot,size)=>mesh.setMatrixAt(i,mat.compose(p,rot,size));
 parts.forEach(([name,tint,x,y,z,w,h,d,pitch,roll],i)=>{
   map.set(name,i);mesh.setColorAt(i,new T.Color('#'+tint));
   set(i,vec(x,y,z),q.setFromEuler(new T.Euler(pitch,0,roll,'YXZ')),vec(w,h,d));
 });
 for(const side of ['L','R']){
   const s=side==='L'?-1:1;
   const knee=joint('knee'+side,hip,s*.116,.079,-.33);
   joint('ankle'+side,knee,0,-.214,-.312);
   joint('shoulder'+side,chest,s*.187,0,0);
   joint('elbow'+side,bones['shoulder'+side],0,0,0);
   joint('wrist'+side,bones['elbow'+side],0,0,0);
 }
 let last=Infinity;
 const rig=(name,p,dir=up,length)=>{
   const i=map.get(name),a=parts[i];
   set(i,p,q.setFromUnitVectors(up,dir),vec(a[5],length??a[6],a[7]));
 };
 function steer(angle){
   const a=Math.max(-1.14,Math.min(1.14,angle*6));
   if(Math.abs(last-a)<.001)return;last=a;
   for(const side of ['L','R']){
     const s=side==='L'?-1:1;
     const shoulder=chest.position.clone().add(bones['shoulder'+side].position);
     const hand=vec(s*.142*Math.cos(a),.327+s*.142*Math.sin(a),-.34);
     const line=hand.clone().sub(shoulder),length=line.length();line.normalize();
     const bend=vec(.28*s,-1,0);bend.addScaledVector(line,-bend.dot(line)).normalize();
     const elbow=shoulder.clone().lerp(hand,.5).addScaledVector(bend,Math.sqrt(Math.max(0,.276**2-length**2*.25)));
     bones['elbow'+side].position.subVectors(elbow,shoulder);
     bones['wrist'+side].position.subVectors(hand,elbow);
     const front=hand.clone().sub(elbow).normalize();
     rig('upper'+side,shoulder.clone().lerp(elbow,.5),elbow.clone().sub(shoulder).normalize());
     rig('elbow'+side,elbow);rig('forearm'+side,elbow.clone().lerp(hand,.5),front);
     rig('cuff'+side,hand.clone().addScaledVector(front,-.066),front);
     rig('glove'+side,hand,vec(-Math.sin(a),Math.cos(a),0));
   }
   mesh.instanceMatrix.needsUpdate=true;
 }
 steer(0);
 return {root,mesh,steer,outfit,bones};
}
