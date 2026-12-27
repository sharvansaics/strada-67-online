const $=s=>document.querySelector(s), canvas=$('#world'), msg=$('#message'), retry=$('#retry');
const buttons=[...document.querySelectorAll('#launch .modes button')];
const tips=['Adjusts resolution as you drive to keep the race smooth.','Lower resolution and simpler shadows for slower devices.','Sharper detail and full shadows at normal resolution.','Very demanding. Up to 3840 × 2160 on supported hardware.'];
function choose(i){
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 canvas.dataset.quality=buttons[i].textContent;
 $('#hint').textContent=tips[i];
}
buttons.forEach((b,i)=>b.onclick=()=>choose(i));
choose(0);
try{choose(Math.max(0,buttons.findIndex((b,i)=>i<3&&b.textContent===localStorage.getItem('strada-display'))))}catch{}
$('#enter').onclick=()=>{
 canvas.dataset.entered=String(performance.now());$('#launch').hidden=true;msg.hidden=false;
 const slow=setTimeout(()=>retry.hidden=false,10000);
 const stalled=setTimeout(()=>$('#load-step').textContent='Still loading. Check your connection or retry.',35000);
 function stop(){clearTimeout(slow);clearTimeout(stalled)}
 function fail(reason){stop();$('#load-step').textContent=reason;msg.hidden=false;retry.hidden=false}
 document.addEventListener('strada-ready',stop,{once:true});
 canvas.addEventListener('webglcontextlost',()=>fail('Graphics connection lost. Reload and choose Performance.'));
 import('./game.js').catch(()=>fail('Game files failed to load. Check your connection and retry.'));
};