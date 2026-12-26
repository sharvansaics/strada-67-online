// Distances are metres. Only steering changes the player’s world heading.
export const colors=['#ed271d','#ff8c18','#ffe04b','#29bc98','#2478ed','#974ae0','#f1f3ef','#242932'];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const {abs,sin,cos,min,max,sign,atan2,sqrt,exp}=Math;
const move=(a,b,step)=>a+clamp(b-a,-step,step);
const smooth=(a,b,v)=>{let x=clamp((v-a)/(b-a),0,1);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
const angle=d=>atan2(sin(d),cos(d));
export function prepare(t){
 const p=t.pts.map(a=>a.map(x=>x*.001)),n=p.length;
 t.step=t.length/n;
 const right=p.map((_,i)=>{
  const a=p[(i+n-1)%n],b=p[(i+1)%n],x=a[2]-b[2],z=b[0]-a[0],r=Math.hypot(x,z);return [x/r,z/r];
 });
 t.at=(d,x=0,h=0)=>{
  const u=((d%t.length+t.length)%t.length)/t.step,i=Math.floor(u)%n,j=(i+1)%n,f=u-Math.floor(u),a=p[i],b=p[j];
  const rx=mix(right[i][0],right[j][0],f),rz=mix(right[i][1],right[j][1],f);
  x/=Math.hypot(rx,rz);
  return {x:mix(a[0],b[0],f)+rx*x,y:mix(a[1],b[1],f)+h,z:mix(a[2],b[2],f)+rz*x,yaw:atan2(-rz,rx)};
 };
 t.turn=(d,s=6)=>angle(t.at(d+s*.5).yaw-t.at(d-s*.5).yaw)/s;
 return t;
}
// Race-balanced setups, not manufacturer specifications. All share top speed,
// nitro, the control range and the same contact penalty.
const setups=[
 {base:2.37,thrust:7.40,brakes:11.30,grip:1.000,inertia:1.00,length:1.89,width:.84},
 {base:2.85,thrust:7.72,brakes:11.00,grip:.982,inertia:1.10,length:2.18,width:.94},
 {base:2.65,thrust:7.46,brakes:11.55,grip:1.008,inertia:.98,length:2.12,width:.92},
 {base:2.70,thrust:7.35,brakes:11.65,grip:1.002,inertia:1.04,length:2.08,width:.92},
 {base:2.29,thrust:7.25,brakes:11.25,grip:1.012,inertia:.91,length:1.84,width:.83}
];
const setup=p=>setups[p.model]||setups[0];
export function car(profile,i){
 return {...profile,model:Number.isInteger(profile.model)&&setups[profile.model]?profile.model:0,i,x:profile.bot&&i===2?-4.65:i%2?1.93:-1.93,d:-6-Math.floor(i/2)*11-i%2*1.6,speed:0,heading:0,steer:0,tank:0,clean:0,boost:false,brake:false,finish:-1,lap:1,last:0,best:0,bump:0,lat:0,yaw:0,accel:0,g:0,angle:0,pedal:0,pressure:0,wait:0,split:0,slip:0,cool:0,shield:0,turbo:0,stun:0,pulse:0,victim:0,passed:0,seen:new Map(),event:"",show:0};
}
export function pack(p,clock){
 const state=[p.d,p.x,p.speed,p.heading,p.steer,p.slip,p.tank,p.boost,p.brake,p.finish,p.lap,p.last,p.best,p.bump,p.lat,p.yaw,p.accel,p.g,p.angle,p.clean];
 if(clock!==undefined)state.push(p.shield,p.stun,p.turbo,p.pulse,p.victim,clock);
 return state;
}
export function remote(p,dt,t){
 const a=p.packet;if(!a)return;
 p.age+=dt;
 const elapsed=clamp(p.age,0,.94),v=a[2],forward=v*elapsed+clamp(a[16],-8,7)*elapsed*elapsed*.45;
 const along=cos(a[3]+a[5]),origin=t.at(a[0]).yaw;
 const goal=a[0]+(abs(v)<.3?0:forward*along),k=abs(goal-p.d)>28?1:1-exp(-dt*11);
 const coast=p.age<.94?v*dt*along:0;
 const prior=t.at(p.d).yaw+p.heading;
 p.d=mix(p.d+coast,goal,k);p.x=mix(p.x,clamp(a[1]-a[14]*min(.23,elapsed),-5.79,5.79),k);
 const target=origin+a[3]+a[15]*min(.5,elapsed);
 p.heading=angle(prior+k*angle(target-prior)-t.at(p.d).yaw);
 p.speed=v;p.steer=a[4];p.slip=a[5];p.yaw=a[15];p.angle=mix(p.angle,a[18],k);
 p.boost=a[7];p.brake=a[8];p.finish=a[9];p.lap=a[10];p.accel=a[16];p.g=a[17];
 p.shield=a[20]||0;p.stun=a[21]||0;
}
function impact(p,factor){
 p.clean=0;if(p.cool>0)return;
 p.cool=.85;p.speed*=factor;p.bump=.24;
}
// Oriented footprints, including cars on opposite sides of the lap seam.
// The response is drag only. A contact never rewrites position or direction.
function overlapping(a,b,t){
 const A=setup(a),B=setup(b);
 let ds=b.d-a.d,dx=b.x-a.x,angleA=a.heading,angleB=b.heading;
 if(t)ds-=Math.round(ds/t.length)*t.length;
 if(abs(ds)>7||abs(dx)>6)return false;
 if(t){
   const u=t.at(a.d,a.x),v=t.at(b.d,b.x);
   dx=v.x-u.x;ds=u.z-v.z;angleA+=u.yaw;angleB+=v.yaw;
 }
 const c=abs(cos(angleA-angleB)),s=abs(sin(angleA-angleB));
 const separated=(yaw,P,Q)=>
   abs(ds*cos(yaw)-dx*sin(yaw))>=P.length+c*Q.length+s*Q.width||
   abs(dx*cos(yaw)+ds*sin(yaw))>=P.width+c*Q.width+s*Q.length;
 return !separated(angleA,A,B)&&!separated(angleB,B,A);
}
export function contacts(cars,local=null,t=null){
 if(t)for(const p of cars){
   if(!p.bot||p.finish>=0)continue;
   p.passingLane=null;
   let nearest=20;
   for(const q of cars){
     if(p===q||q.finish>=0)continue;
     const gap=q.d-p.d-Math.round((q.d-p.d)/t.length)*t.length;
     if(gap< -5||gap>=nearest||abs(p.x-q.x)>3.4)continue;
     nearest=gap;
     let side=p.x>q.x||(p.x===q.x&&q.x<0)?1:-1;
     if(abs(q.x+side*3)>5.1)side=-side;
     p.passingLane=q.x+side*3;
     if(gap>0&&abs(p.x-q.x)<2.35)p.speed=min(p.speed,max(0,q.speed)+max(0,gap-5)*1.35);
   }
 }
 for(const a of cars)for(const b of cars){
   if(a.i>=b.i||a.finish>=0||b.finish>=0||!overlapping(a,b,t))continue;
   if(!local||a===local)impact(a,.94);
   if(!local||b===local)impact(b,.94);
 }
}
function note(p,s){p.event=s;p.show=1.45}
function shock(p){
 if(p.shield>0){p.shield=0;note(p,"SHIELD BLOCKED A PULSE")}
 else if(p.stun<=0){p.speed*=.78;p.stun=1.65;p.clean=0;note(p,"PULSE HIT · POWER REDUCED")}
}
export function acceptPulse(p,id,a){
 if(a.length<26||a[23]<=(p.seen.get(id)||0))return;
 p.seen.set(id,a[23]);if(a[24]===p.id&&p.finish<0)shock(p);
}
export const items=['BOOST','SHIELD','PULSE'];
export const itemColors=['#ff7c19','#39ecfc','#ca64ff'];
export function powerups(p,t,cars,online){
 if(p.finish>=0||p.d<0)return;
 const count=Math.floor(t.length/170),step=t.length/count,row=Math.floor((p.d%t.length-62)/step);
 if(row<0)return;
 const serial=Math.floor(p.d/t.length)*count+row+1;
 if(serial<=p.passed)return;
 p.passed=serial;
 const lane=clamp(Math.round(p.x/3.4),-1,1);
 if(abs(p.x-3.4*lane)>1.5)return;
 switch((row+lane+3)%3){
  case 0:p.turbo=2.3;p.tank=min(1,p.tank+.36);note(p,'ROCKET BOOST');break;
  case 1:p.shield=9;p.stun=0;note(p,'SHIELD UP');break;
  case 2:{
    const rival=cars.filter(q=>q!==p&&q.finish<0).sort((a,b)=>abs(a.d-p.d)-abs(b.d-p.d))[0];
    if(rival){p.pulse=serial;p.victim=rival.id;if(!online)shock(rival);note(p,"PULSE · "+rival.name)}
    else{p.tank=1;note(p,'NITRO FULL')}
  }
 }
}
// Bicycle geometry, in metres. Heading is relative only when stored or sent.
// Integrate world motion first, then project onto the nearby road for lap scoring.
function lock(v,sensitivity,base){
 // Raise mechanical lock for tight turns. Blend to a speed-dependent rack at speed.
 const extra=clamp((sensitivity-1)/5,0,1);
 const travel=.56*(.7+.3*min(1,sensitivity))+.145*extra;
 return travel/(1+v*v/((86+22*extra)*base/2.37));
}
function follow(p,t){
 const v=abs(p.speed),ahead=5.5+.45*v,base=setup(p).base;
 const here=t.at(p.d,p.x),yaw=here.yaw+p.heading;
 const lane=p.passingLane??(p.i%2?1.55:-1.55)+.95*sin((p.d+ahead)*.017+p.i*1.7);
 const goal=t.at(p.d+ahead,lane);
 const dx=goal.x-here.x-base*.525*sin(yaw),dz=goal.z-here.z-base*.525*cos(yaw);
 const left=dz*sin(yaw)-dx*cos(yaw);
 return clamp(Math.atan(2*base*left/max(1,dx*dx+dz*dz))/lock(v,1,base),-1,1);
}
function advance(p,t,dt,origin,grip,hand){
 const spec=setup(p),speed=p.speed,v=abs(speed);
 // Longitudinal braking uses some of the available lateral traction.
 const gripG=13.8*grip*sqrt(1-.56*p.pressure*p.pressure);
 const curvature=Math.tan(p.angle)/spec.base;
 const rate=clamp(speed*curvature,-gripG/max(1,v),gripG/max(1,v));
 const slide=hand?smooth(4,16,v):0;
 // A responding chassis and a rear axle that can step out under handbrake.
 p.yaw=mix(p.yaw,rate*(1+slide*.38),1-exp(-dt/(spec.inertia*(.045+.0011*v+.05*slide))));
 if(abs(p.yaw)<.0001||v<.035)p.yaw=0;
 const beta=Math.atan(.525*spec.base*p.yaw/(v>.1?speed:1))-.24*slide*p.steer;
 p.slip=mix(p.slip,beta,1-exp(-dt/(.048+.14*slide)));
 const delta=p.yaw*dt,world=origin.yaw+p.heading,travel=world+delta*.5+p.slip;
 const stride=speed*dt;
 const X=origin.x-sin(travel)*stride,Z=origin.z-cos(travel)*stride;
 let d=p.d+stride*cos(travel-origin.yaw);
 // Solve only the local segment, so a hairpin cannot jump race progress.
 for(let i=0;i<3;i++){
   const c=t.at(d);
   d-=(X-c.x)*sin(c.yaw)+(Z-c.z)*cos(c.yaw);
 }
 const c=t.at(d),x=(X-c.x)*cos(c.yaw)-(Z-c.z)*sin(c.yaw);
 p.heading=angle(world+delta-c.yaw);
 // Use the projected width of a rounded footprint when sideways.
 const edge=min(5.79,6.63-Math.hypot(spec.width*cos(p.heading),spec.length*sin(p.heading)));
 p.lat=(p.x-clamp(x,-edge,edge))/dt;
 p.d=d;p.x=clamp(x,-edge,edge);
 if(abs(x)>edge){
   // Lose the blocked part of the velocity. A wall never turns the wheel.
   const into=max(0,-sign(x)*sin(p.heading+p.slip)*sign(speed));
   if(v*into>.6||abs(x)>edge+.02)impact(p,.91);
   p.speed*=exp(-dt*into*into*5);
 }
 p.g=mix(p.g,clamp(p.yaw*speed/9.81,-1.5,1.5),1-exp(-dt*11));
}
export function drive(p,t,dt,clock,laps,bits,axis,sensitivity){
 if(p.finish>=0){bits=2;axis=0;p.turbo=0;if(abs(p.speed)<.3){p.speed=0;p.boost=false;p.angle=p.steer=p.yaw=p.slip=0;return}}
 p.bump=max(0,p.bump-2.9*dt);
 for(const k of ['cool','shield','stun','turbo','show'])p[k]=max(0,p[k]-dt);
 if(p.bot&&p.finish<0){
   let desired=54-p.i*1.45;
   for(const n of [0,8,17,28,42,60,84,112,145])desired=min(desired,sqrt(t.grip*(10.7/max(.001,abs(t.turn(p.d+n,12)))+n*14)));
   desired*=1+.035*sin(clock*.6+p.i);
   bits=clock<.13*p.i?0:p.speed<desired?1:p.speed>desired+1.8?2:0;
   axis=follow(p,t);sensitivity=1;
 }
 if(bits&64){Object.assign(p,{x:0,speed:0,heading:0,lat:0,yaw:0,steer:0,angle:0,slip:0,wait:0,cool:0,bump:0,brake:false,clean:0,boost:false,turbo:0,pedal:0,pressure:0,g:0,accel:0});return}
 const gas=bits&1,brake=bits&2,hand=bits&16,wheel=Number(!!(bits&4))-Number(!!(bits&8))||axis,v=abs(p.speed);
 if(brake&&v<.27)p.wait+=dt;else if(!brake)p.wait=0;
 const reverse=p.finish<0&&brake&&(p.wait>.36||p.speed<-.1)&&!gas;
 p.brake=!!((brake&&!reverse)||hand||(gas&&p.speed<-.2));
 p.boost=!!(!p.brake&&p.speed>=0&&(p.turbo>0||((bits&32)&&gas&&p.tank>.012&&p.speed>6)));
 if(p.boost){if(p.turbo<=0)p.tank=max(0,p.tank-.32*dt);p.clean=0}
 else if(p.speed>6&&abs(p.x)<5.64){p.clean=min(5,p.clean+dt);if(p.clean>=5)p.tank=min(1,p.tank+.135*dt)}else p.clean=0;
 const spec=setup(p),grip=t.grip*spec.grip,edge=smooth(5.4,6.1,abs(p.x)),origin=t.at(p.d,p.x);
 sensitivity=clamp(sensitivity||1,.5,6);
 const extra=clamp((sensitivity-1)/5,0,1);
 const returning=!wheel||wheel*p.steer<0;
 p.steer=move(p.steer,clamp(wheel,-1,1),dt*(returning?8.5+12*extra:min(5.4*sensitivity,10+10*extra)));
 p.angle=p.steer*lock(v,sensitivity,spec.base);
 // Do not charge unbounded tire scrub for steering beyond available traction.
 const scrub=abs(p.yaw)*v*.092+min(12,max(0,abs(Math.tan(p.angle))*v*v/spec.base-13.8*grip))*.21;
 const old=p.speed,power=gas||p.turbo>0;
 p.pedal=move(p.pedal,power&&!p.brake?1:0,dt*(power?8:12));
 p.pressure=move(p.pressure,p.brake?1:0,dt*11);
 let engine=min(spec.thrust,226/max(v,1))*p.pedal;
 if(p.boost)engine+=6.2;else if(p.speed>52)engine*=1-smooth(52,58,p.speed);
 if(p.stun>0)engine*=.36;
 if(reverse)engine=-4.8;
 // Limit drive force on loose surfaces and under hard cornering.
 engine=min(engine,10.7*grip*sqrt(1-.55*min(1,abs(p.yaw)*v/(13.8*grip))**2));
 const road=.22+.00048*v*v+edge*1.65+scrub*(p.boost?.27:.53)+(!power&&!reverse?.95:0)+(!p.boost&&p.speed>58?3.5:0);
 const grade=(t.at(p.d+2.5).y-t.at(p.d-2.5).y)/5;
 p.speed+=(engine-9.81*grade*cos(p.heading))*dt;
 p.speed=move(p.speed,0,dt*(road+p.pressure*grip*(hand?6.5:spec.brakes)));
 if(v<.3&&!power&&!reverse)p.speed=0;
 p.speed=clamp(p.speed,-9,69);
 advance(p,t,dt,origin,grip,hand);
 p.accel=mix(p.accel,clamp((p.speed-old)/dt,-13,14),1-exp(-dt*14));
 if(p.finish<0&&p.d>=t.length*p.lap){
   p.last=clock-p.split;p.split=clock;p.best=p.best?min(p.best,p.last):p.last;
   if(p.lap===laps)p.finish=clock;else p.lap++;
 }
}
