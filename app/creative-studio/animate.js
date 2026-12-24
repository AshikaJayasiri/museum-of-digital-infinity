import { makeFace, surface } from './face';

const directions = ['up-left','up','up-right','left','neutral','right','down-left','down','down-right'];

const smooth = x => x*x*(3-2*x);

// Small fingertip strokes only, with falloff before the keyboard and screen.
function keyboard(ctx, original) {
  const x=570,y=738,w=144,h=88;
  const area=surface(w,h,true);
  area.drawImage(original,x,y,w,h,0,0,w,h);
  const source=area.getImageData(0,0,w,h).data;
  const target=area.createImageData(w,h);
  // Follow each finger's axis from the distal joint to the key.
  // The wrist, palm and laptop remain entirely in the original artwork.
  const strokes=[[614,810,15,.95,2.8],[642,807,13,.7,3.2],
    [659,803,11,.52,2.4],[685,791,12,.24,3]].map(([cx,cy,r,tilt,lift])=>{
    const samples=[];
    for(let j=0;j<h-5;j++) for(let i=0;i<w;i++){
      const dy=y+j-cy,dx=x+i-cx-tilt*dy;
      const d=(dx/r)**2+(dy/(dy<0?32:11))**2;
      const screen=(700-.34*(y+j-797)-x-i)/7;
      if(d>=1 || screen<=0)continue;
      const mask=smooth(Math.min(1,2*(1-d)))*smooth(Math.min(1,screen));
      samples.push([4*(j*w+i),lift*mask*(1-.4*d),mask]);
    }
    return samples;
  });
  return (finger,pressure)=>{
    if(!pressure){ctx.clearRect(x,y,w,h);return;}
    const data=target.data;
    data.fill(0);
    for(const [p,strength,mask] of strokes[finger]){
      const shift=pressure*strength;
      const row=Math.floor(shift),frac=shift-row;
      const q=p+row*w*4;
      for(let c=0;c<3;c++)data[p+c]=source[q+c]*(1-frac)+source[q+w*4+c]*frac;
      data[p+3]=255*mask;
    }
    ctx.putImageData(target,x,y);
  };
}

async function load(file) {
  const img = new Image();
  img.src='/creative-studio/rig/'+file+'.webp';
  await img.decode();
  return img;
}

export async function startRig(canvas, original, signal) {
  const [images,plate]=await Promise.all([
    Promise.all(directions.map(load)),load('plate'),original.decode()
  ]);
  if(signal.aborted) return;
  const ctx=canvas.getContext('2d');
  const paint=makeFace(images,plate,original);
  const type=keyboard(ctx,original);
  let blink, typing;
  // Critically damped tracking retains velocity through direction changes.
  const horizontal={value:0,velocity:0,target:0};
  const vertical={...horizontal};
  function advance(axis,dt){
    const error=axis.value-axis.target;
    const rate=15, decay=Math.exp(-rate*dt);
    const impulse=axis.velocity+rate*error;
    axis.value=axis.target+(error+impulse*dt)*decay;
    axis.velocity=(axis.velocity-rate*impulse*dt)*decay;
    if(Math.abs(axis.value-axis.target)<.001 && Math.abs(axis.velocity)<.025){
      axis.value=axis.target;
      axis.velocity=0;
    }
  }
  let raf, timer, last=0, outside=false;
  let nextBlink=performance.now()+2600, nextKey=performance.now()+900, remaining=0;
  const random=(min,max)=>min+Math.random()*(max-min);
  function render(closed=0){
    const x=horizontal.value,y=vertical.value;
    canvas.dataset.pose=directions[paint(ctx,x,y,closed)];
  }
  render();
  canvas.hidden=false;

  function wake(){
    clearTimeout(timer);
    if (!raf) raf=requestAnimationFrame(tick);
  }
  function tick(now){
    raf=0;
    if(signal.aborted) return;
    if(now-last<13){wake();return;}
    const dt=Math.min(.04,(now-last)/1000);
    last=now;
    const moving=()=>[horizontal,vertical].some(a=>a.velocity || a.target!==a.value);
    if(moving() || blink || (!outside && now>=nextBlink)){
      advance(horizontal,dt);
      advance(vertical,dt);
      if(!outside && now>=nextBlink) blink ||= now;
      const t=now-blink;
      if(blink && t>=186){blink=0;nextBlink=now+random(2800,5700);}
      render(blink?smooth(Math.min(1,t/74,(186-t)/93)):0);
    }
    if(!outside && !typing && now>=nextKey) {
      if(!remaining) remaining=Math.floor(random(3,8));
      typing={start:now,finger:[0,3,1,2,3,0,1,3,2][remaining-1],duration:random(235,335)};
    }
    if(typing){
      const t=(now-typing.start)/typing.duration;
      if(t>=1){
        type(0,0);typing=null;
        nextKey=now+(--remaining?random(60,150):random(1500,3800));
      }else type(typing.finger,Math.sin(Math.PI*t)**2);
    }
    if(moving() || blink || typing) wake();
    else if(!outside) timer=setTimeout(wake,Math.max(0,Math.min(nextBlink,nextKey)-now));
  }
  function axis(value){
    const d=value-.5;
    return Math.sign(d)*Math.min(1,Math.max(0,(Math.abs(d)-.04)/.30));
  }
  function follow(e) {
    if(e.pointerType==='touch'){
      if(!e.isPrimary) return;
      const rect=canvas.getBoundingClientRect();
      if(!rect.width || !rect.height) return;
      if(e.clientX<rect.left || e.clientX>rect.right ||
         e.clientY<rect.top || e.clientY>rect.bottom){
        reset();
        return;
      }
      outside=false;
      horizontal.target=axis((e.clientX-rect.left)/rect.width);
      vertical.target=axis((e.clientY-rect.top)/rect.height);
      wake();
      return;
    }
    outside=false;
    horizontal.target=axis(e.clientX/innerWidth);
    vertical.target=axis(e.clientY/innerHeight);
    wake();
  }
  function reset(){
    outside=true;
    horizontal.target=vertical.target=0;
    if(blink){blink=0;render();}
    if(typing){typing=null;type(0,0);}
    nextBlink=performance.now()+3200;nextKey=performance.now()+800;
    wake();
  }
  const options={signal,passive:true,capture:true};
  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'){
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
      follow(e);
    }
  },options);

  window.addEventListener('pointermove',follow,options);
  window.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch') follow(e);
  },options);
  window.addEventListener('pointerup',e=>{
    if(e.pointerType==='touch') reset();
  },options);
  window.addEventListener('pointercancel',e=>{
    if(e.pointerType==='touch') reset();
  },options);
  window.addEventListener('pointerout',e=>{if(!e.relatedTarget)reset()},options);
  window.addEventListener('blur',reset,options);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()},options);
  signal.addEventListener('abort',()=>{
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    canvas.hidden=true;
    ctx.clearRect(0,0,canvas.width,canvas.height);
  },{once:true});
  wake();
}
