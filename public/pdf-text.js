// Text geometry is kept in the original PDF viewport so resizing pages does not
// change which source text a replacement belongs to.
export function textGeometry(item,style,viewportTransform){
 const a=viewportTransform,b=item.transform;
 const t=[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
 const fontSize=Math.hypot(t[2],t[3]);
 const angle=Math.atan2(t[1],t[0]);
 const ascent=(Number.isFinite(style.ascent)?style.ascent:.85)*fontSize;
 const descent=Math.max(.2,Math.abs(style.descent||0))*fontSize;
 const scale=Math.hypot(a[0],a[1]);
 return {x:t[4],y:t[5],width:Math.max(1,item.width*scale),height:ascent+descent,ascent,descent,fontSize,angle,vertical:!!style.vertical};
}
export function textBox(run){return {x:run.x+Math.sin(run.angle)*run.ascent,y:run.y-Math.cos(run.angle)*run.ascent,width:run.width,height:run.height};}
export function samplePaper(ctx,run){
 const box=textBox(run),points=[[box.x-2,box.y-2],[box.x+box.width/2,box.y-2],[box.x+box.width+2,box.y-2],[box.x-2,box.y+box.height+2],[box.x+box.width+2,box.y+box.height+2]];
 const counts=new Map();
 for(const [x,y]of points){const p=ctx.getImageData(Math.max(0,Math.min(ctx.canvas.width-1,Math.round(x))),Math.max(0,Math.min(ctx.canvas.height-1,Math.round(y))),1,1).data;const color='#'+[p[0],p[1],p[2]].map(v=>v.toString(16).padStart(2,'0')).join('');counts.set(color,(counts.get(color)||0)+1);}
 return [...counts].sort((a,b)=>b[1]-a[1])[0]?.[0]||'#ffffff';
}
export function drawReplacements(ctx,runs,edits,scaleX=1,scaleY=scaleX){
 // First cover the source runs; then draw replacements so nearby masks do not
 // cover replacement text. This is visual replacement, not content-stream editing.
 for(const phase of ['erase','write'])for(const run of runs||[]){
  const edit=edits?.[run.id];if(!edit)continue;
  ctx.save();ctx.scale(scaleX,scaleY);ctx.translate(run.x,run.y);ctx.rotate(run.angle);
  const pad=Math.max(.65,run.fontSize*.045);
  if(phase==='erase'){ctx.fillStyle=edit.background;ctx.fillRect(-pad,-run.ascent-pad,run.width+2*pad,run.height+2*pad);}
  else if(edit.text){
   ctx.beginPath();ctx.rect(-pad,-run.ascent-pad,run.width+2*pad,run.height+2*pad);ctx.clip();
   ctx.fillStyle=edit.color;ctx.textBaseline='alphabetic';ctx.textAlign='left';
   const fontSize=Math.max(4,Math.min(Number(edit.fontSize)||run.fontSize,run.height/.95));
   ctx.font=`${edit.italic?'italic ':''}${edit.bold?'bold ':''}${fontSize}px ${edit.fontFamily||'Arial, sans-serif'}`;
   const text=edit.text.replace(/[\r\n]+/g,' '),width=ctx.measureText(text).width;
   if(width>run.width)ctx.scale(run.width/width,1);
   ctx.fillText(text,0,0);
  }
  ctx.restore();
 }
}
