import {pins,rims} from "./landmarks";
import {mapPose} from "./flow";
import { neckJoin } from "./neck";
// Coordinates are measured on the 330 × 410 cutouts, not the entire scene.
// Neck anchor, vertical offset, two eye apertures [x,y,rx,ry,tilt].
const geometry = [
  [154,-2,[80,206,25,18,-.24],[170,197,30,19,-.16]],
  [154,-2,[115,186,28,18,0],[198,186,29,18,0]],
  [173,-2,[167,195,29,19,.19],[246,190,19,17,.28]],
  [159,3,[74,225,18,18,-.16],[155,220,30,19,-.1]],
  [155,3,[118,222,27,18,0],[204,221,27,18,0]],
  [170,3,[182,220,29,18,.11],[260,219,15,17,0]],
  [169,-2,[85,265,21,15,.26],[163,258,31,17,-.21]],
  [155,-2,[121,269,27,14,.2],[206,269,27,14,-.2]],
  [162,-2,[181,268,28,15,.18],[255,265,16,14,-.3]],
];

export function surface(width,height,willReadFrequently=false) {
  const canvas = document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  return canvas.getContext('2d',{willReadFrequently});
}

// Draw the lids inside the lens rims, retaining the glasses and eyebrows.
function lid(ctx, [x,y,rx,ry,angle], closed) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.scale(rx,ry);
  const skin = ctx.createLinearGradient(0,-1,0,1);
  skin.addColorStop(0,'#713621');
  skin.addColorStop(.5,'#c26d48');
  skin.addColorStop(1,'#e89b6b');
  ctx.beginPath();
  ctx.ellipse(0,0,1.08,1.1,0,0,2*Math.PI);
  ctx.clip();
  const k = -1.16 + 2.13*closed;
  ctx.beginPath();
  ctx.moveTo(-1.15,-1.3);
  ctx.lineTo(1.15,-1.3);
  ctx.lineTo(1.15,k-.32);
  ctx.quadraticCurveTo(0,k+.32,-1.15,k-.32);
  ctx.fillStyle=skin;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-1.15,k-.32);
  ctx.quadraticCurveTo(0,k+.32,1.15,k-.32);
  ctx.strokeStyle='#281414';
  ctx.lineWidth=.17;
  ctx.stroke();
  ctx.restore();
}

// Hysteresis keeps small pointer movements near a threshold from toggling
// between two drawings. The spring in animate.js drives the continuous motion.
function direction(value, previous) {
  if (Math.abs(value) > .55) return Math.sign(value);
  return value*previous > .43 ? previous : 0;
}

// Work relative to the neck pivot so the glasses, chin and hair travel
// along the same path on either side of the sprite switch.
const anchors=geometry.map(([neck],i)=>[
  ...pins[i],...rims[i],
  neck-39,[322,337,360][Math.floor(i/3)],neck+39,[322,337,360][Math.floor(i/3)],
  neck-39,374,neck+39,374,neck,389,
].map((v,j)=>j%2?v:v-neck));

export function makeFace(images, plate, original) {
  const layer=surface(460,466,true);
  const backing=surface(460,466,true);
  backing.drawImage(original,200,0,460,466,0,0,460,466);
  // Keep the chair and bookshelf outside the old hair silhouette original.
  const mask=surface(460,466,true);
  mask.drawImage(plate,0,0);
  const patch=mask.getImageData(0,0,460,466);
  for(let y=0;y<466;y++)for(let x=0;x<460;x++){
    const f=Math.min(1,x/42,(459-x)/31,(465-y)/12);
    patch.data[(y*460+x)*4+3]*=f*f*(3-2*f);
  }
  mask.putImageData(patch,0,0);
  backing.drawImage(mask.canvas,0,0);
  const tile=surface(330,410,true);
  const frame=tile.createImageData(330,410);
  const cache=images.map(image=>{
    tile.clearRect(0,0,330,410);
    tile.drawImage(image,0,0);
    return tile.getImageData(0,0,330,410);
  });
  const join=neckJoin(layer,backing,original);
  let col=0,row=0;

  return function draw(ctx,x,y,blink=0) {
    col=direction(x,col);
    row=direction(y,row);
    const index=4+col+3*row;
    const [neck,,left,right]=geometry[index];
    const h=Math.sign(x),v=3*Math.sign(y);
    const ax=Math.abs(x),ay=Math.abs(y);
    const weights=[[4,(1-ax)*(1-ay)],[4+h,ax*(1-ay)],[4+v,(1-ax)*ay],[4+h+v,ax*ay]];
    const top=3-5*ay;
    let image=images[index];
    if(false){
      const points=anchors[index].map((_,j)=>
        weights.reduce((sum,[i,w])=>sum+w*anchors[i][j],j%2?0:neck));
      const edges=[0,0,329,0,0,409,329,409];
      const source=anchors[index].map((v,j)=>j%2?v:v+neck);
      let pixels=cache[index];
      if(blink){
        tile.putImageData(pixels,0,0);
        lid(tile,left,blink);
        lid(tile,right,blink);
        pixels=tile.getImageData(0,0,330,410);
      }
      mapPose(points.concat(edges),source.concat(edges),pixels.data,frame.data);
      tile.putImageData(frame,0,0);
      image=tile.canvas;
    }
    const scale=1.18;
    // Rotate around the base of the neck. A small continuous lean follows
    // the filtered pointer even while the chosen source remains unchanged.
    layer.clearRect(0,0,460,466);
    layer.save();
    layer.translate(254+x*1.2,365*scale+top+y*1.4);
    layer.rotate(.018*x);
    layer.scale(scale,scale);
    layer.translate(-neck,-365);
    layer.imageSmoothingEnabled = true;
    layer.imageSmoothingQuality = 'high';
    layer.drawImage(image,0,0);
    if(blink && image!==tile.canvas){
      lid(layer,left,blink);
      lid(layer,right,blink);
    }
    layer.restore();
    join(y,x);
    // Replace the whole head region before drawing exactly one sprite.
    ctx.drawImage(backing.canvas,200,0);
    ctx.drawImage(layer.canvas,200,0);
    return index;
  };
}
