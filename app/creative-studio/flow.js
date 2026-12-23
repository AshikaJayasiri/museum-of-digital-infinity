
// Fit a smooth radial displacement field through corresponding landmarks.
// Solve once per turn frame on a sparse grid, then interpolate between samples.
function flow(a,b) {
  const size=a.length/2;
  const points=Array.from({length:size},(_,i)=>{
    const j=i*2, dx=b[j]-a[j], dy=b[j+1]-a[j+1];
    return [a[j],a[j+1],dx,dy];
  });
  const kernel=(x,y)=>Math.sqrt(x*x+y*y+4);
  const rows=points.map(([x,y,dx,dy])=>[
    ...points.map(([px,py])=>kernel(x-px,y-py)), dx,dy
  ]);
  for(let i=0;i<size;i++){
    const pivot=rows[i][i];
    for(let k=i;k<size+2;k++) rows[i][k]/=pivot;
    for(let j=0;j<size;j++){
      if(j===i)continue;
      const f=rows[j][i];
      for(let k=i;k<size+2;k++) rows[j][k]-=f*rows[i][k];
    }
  }
  const stride=43, grid=new Float32Array(stride*53*2);
  for(let v=0;v<53;v++) for(let u=0;u<stride;u++){
    let x=0,y=0;
    for(let i=0;i<size;i++){
      const w=kernel(u*8-points[i][0],v*8-points[i][1]);
      x+=rows[i][size]*w;
      y+=rows[i][size+1]*w;
    }
    grid[(v*stride+u)*2]=x;
    grid[(v*stride+u)*2+1]=y;
  }
  return grid;
}

// Geometry interpolation only. Every pixel comes from one source.
export function mapPose(points,source,data,out){
  const grid=flow(points,source);
  out.fill(0);
    for(let y=0;y<410;y++){
      const v=(y%8)/8;
      for(let x=0;x<330;x++){
        const u=(x%8)/8;
        const i=((y>>3)*43+(x>>3))*2;
        const sx=x+(1-v)*((1-u)*grid[i]+u*grid[i+2])+v*((1-u)*grid[i+86]+u*grid[i+88]);
        const sy=y+(1-v)*((1-u)*grid[i+1]+u*grid[i+3])+v*((1-u)*grid[i+87]+u*grid[i+89]);
        if(sx<0||sx>=330||sy<0||sy>=410)continue;
        const a=Math.floor(sx), b=Math.floor(sy), fx=sx-a, fy=sy-b;
        const p=(b*330+a)*4, q=p+(a<329?4:0), row=b<409?1320:0;
        const o=(y*330+x)*4;
        for(let k=0;k<4;k++){
          out[o+k]=(1-fy)*((1-fx)*data[p+k]+fx*data[q+k])
              +fy*((1-fx)*data[p+row+k]+fx*data[q+row+k]);
        }
      }
    }
}
