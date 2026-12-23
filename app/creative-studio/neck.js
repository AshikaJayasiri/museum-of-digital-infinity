function ease(value) {
  const t=Math.max(0,Math.min(1,value));
  return t*t*(3-2*t);
}

export function neckJoin(layer,backing,original) {
  const x0=190,y0=370,width=128,height=96;
  const offset=(x,y)=>4*((y-y0)*width+x-x0);
  layer.drawImage(original,200+x0,y0,width,height,0,0,width,height);
  const body=layer.getImageData(0,0,width,height).data;
  layer.clearRect(0,0,width,height);

  // The shelf highlight in the plate crosses the collar at y=414.
  // Reconstruct just the throat from the original below-chin skin, keeping
  // the original jacket and the shadow at either side of the collar.
  const patch=backing.getImageData(x0,y0,width,height);
  for(let y=396;y<466;y++) for(let x=204;x<306;x++){
    const i=offset(x,y);
    const coverage=ease((y-396)/10)*ease((x-204)/4)*ease((306-x)/4);
    const sy=Math.max(443,y);
    const j=offset(x,sy);
    for(let k=0;k<3;k++)patch.data[i+k]+=(body[j+k]-patch.data[i+k])*coverage;
  }
  backing.putImageData(patch,x0,y0);

  return function join(row,yaw) {
    const region=layer.getImageData(x0,y0,width,height);
    const data=region.data;
    // Sample above each cutout's bottom feather. Downward looks have
    // a lower chin, so preserve the under-jaw shadow for longer.
    for(let x=x0;x<x0+width;x++){
      const u=(x-254)/48;
      const anchor=Math.round(405+36*Math.max(0,row)-u*u*3);
      const sample=offset(Math.max(226,Math.min(282,x)),anchor);
      const end=offset(Math.max(225,Math.min(296,x)),465);
      for(let y=anchor;y<466;y++){
        const i=offset(x,y);
        const t=(y-anchor)/(466-anchor);
        const left=207+Math.max(0,y-436)*.46;
        const right=303+Math.max(0,y-440)*.12;
        const contour=ease((x-left)/10)*ease((right-x)/9);
        const align=ease((y-anchor)/40);
        const fade=ease((y-430)/36);
        for(let k=0;k<3;k++){
          const skin=body[offset(Math.max(226,Math.min(282,x)),443)+k]+(body[end+k]-body[offset(Math.max(226,Math.min(282,x)),443)+k])*ease(t);
          data[i+k]+=(skin-data[i+k])*align;
        }
        data[i+3]=(data[i+3]*(1-align)+255*contour*align)*(1-fade);
      }
    }
    layer.putImageData(region,x0,y0);
  };
}
