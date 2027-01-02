import {clamp} from './mate.mjs';
const PI=Math.PI, Q=PI/2;
const sheets=[];
function canvas(w,h){const a=document.createElement('canvas');a.width=Math.ceil(w);a.height=Math.ceil(h);return a}
export async function load(){
 const face=new Image();face.src='art/amigos.webp';
 await Promise.all(['objetos.webp'].map(async(n,i)=>{
   const a=new Image();a.src='art/'+n;await a.decode();
   const side=a.width/(4);
   const shade=canvas(a.width*.55,a.height*.55),c=shade.getContext('2d');
   c.filter='blur(2.3px)';c.drawImage(a,0,0,shade.width,shade.height);c.filter='none';
   c.globalCompositeOperation='source-in';c.fillStyle='#150e13';c.fillRect(0,0,shade.width,shade.height);
   sheets[i]={a,shade,side};await face.decode();
 }));
}
function rect(c,x,y,w,h,fill,r=0){
 c.fillStyle=fill;
 if(!r)c.fillRect(x,y,w,h);
 else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
function glow(c,x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
 rect(c,x-r,y-r,r*2,r*2,g);
}
function tile(c,source,col,row,x,y,size,w){
 c.drawImage(source,col*size+.8,row*size+.8,size-1.6,size-1.6,x-w/2,y-w/2,w,w);
}
function piece(c,sheet,id,x,y,w,angle=0,offset=.071){
 const {a,shade,side}=sheets[sheet],n=4,i=id%n,j=Math.floor(id/n);
 c.save();c.translate(x,y);c.rotate(angle);
 const dx=(Math.cos(angle)+Math.sin(angle))*offset*w,dy=(Math.cos(angle)-Math.sin(angle))*offset*w;
 const alpha=c.globalAlpha;
 c.globalAlpha=alpha*.30;
 tile(c,shade,i,j,dx,dy,shade.width/n,w*1.018);
 c.globalAlpha=alpha;
 tile(c,a,i,j,0,0,side,w);c.restore();
}
function oval(c,x,y,rx,ry,col){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI*2);c.fillStyle=col;c.fill()
}
function line(c,x,y,X,Y,w,col){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=col;c.stroke()
}
function rand(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
const palettes=['#e13b2b','#2297c1','#069980','#d2443c','#ee7920','#3680b2'];
function linen(c,w,h,u,num){
 const size=u*.056,r=Math.hypot(w,h);
 c.save();c.translate(w/2,h/2);c.rotate(-.19);
 rect(c,-r,-r,2*r,2*r,'#ffefd9');
 c.globalAlpha=.51;
 for(let i=-Math.ceil(r/size)-2;i<=r/size+1;i+=2){
  rect(c,i*size,-r,size,2*r,palettes[num]);rect(c,-r,i*size,2*r,size,palettes[num]);
 }
 c.globalAlpha=.1;
 for(let i=-Math.ceil(r/size)-2;i<=r/size+1;i++){
  rect(c,(i+.05)*size,-r,size*.04,2*r,'#652535');rect(c,-r,(i+.05)*size,2*r,size*.04,'#652535');
  rect(c,(i+.12)*size,-r,size*.046,2*r,'#fff');rect(c,-r,(i+.12)*size,2*r,size*.046,'#fff');
 }
 c.restore();
 const sh=c.createRadialGradient(w*.48,h*.47,u*.22,w*.49,h*.54,r*.58);sh.addColorStop(0,'#ffeedd00');sh.addColorStop(1,'#742d113e');rect(c,0,0,w,h,sh)
}
function wood(c,x,y,a,b,num){
 const u=Math.min(a,b),r=rand(326+num),sw=u*.077;
 c.save();c.translate(x,y);
 c.shadowBlur=u*.092;c.shadowColor='#391613b3';c.shadowOffsetY=u*.14;
 oval(c,0,sw,a,b,'#6d361c');c.shadowBlur=0;c.shadowColor='transparent';c.shadowOffsetY=0;
 const band=c.createLinearGradient(-a,0,a,0);
 for(const [x,col]of [[0,'#104a52'],[.25,'#07897d'],[.5,'#057469'],[.9,'#005f55'],[1,'#113f3d']])band.addColorStop(x,col);
 oval(c,0,sw*.81,a*.998,b,band);
 oval(c,0,sw*.49,a,b,'#ffeacc');
 oval(c,0,sw*.34,a,b,'#9c552c');
 oval(c,0,0,a,b,'#64361f');
 oval(c,0,0,a-3,b-3,'#ffdb91');
 oval(c,0,0,a-sw*.32,b-sw*.32,'#be6934');
 oval(c,0,0,a-sw*.43,b-sw*.43,'#e69a4f');
 c.clip();c.rotate(-.064);
 const step=u*.29,aa=Math.max(a,b)*1.2;
 for(let k=-Math.ceil(aa/step)-1;k<aa/step+1;k++){
  const t=step*(k-.5);
  rect(c,-aa,t,2*aa,step,['#eaa054','#efac61','#f3b067','#eba15a','#f7b86c'][(k+50)%5]);
  rect(c,-aa,t,2*aa,step*.025,'#a5532c99');
  rect(c,-aa,t+step*.025,2*aa,step*.024,'#ffdf99ab');
  rect(c,-aa,t+step*.984,2*aa,step*.016,'#e28b48');
  c.lineCap='round';
  for(let j=0;j<56;j++){
   const from=(r()*2.3-1.3)*aa,z=t+step*(.085+.84*r()),extent=(.07+.82*r())*u;
   c.beginPath();c.moveTo(from,z);c.bezierCurveTo(from+extent*.27,z+step*(r()-.5)*.094,from+extent*.77,z+step*(r()-.5)*.126,from+extent,z);
   c.strokeStyle=j%2?'#a85b250f':'#ffe5a71f';c.lineWidth=step*(.008+.026*r());c.stroke();
  }
  const px=(r()-.5)*2*a,py=t+step*(.27+.46*r());
  for(let z=3;z>0;z--){
   c.beginPath();c.ellipse(px,py,z*step*.14,z*step*.035,0,0,PI*2);c.strokeStyle='#a35e3222';c.lineWidth=step*.018;c.stroke();
  }
  oval(c,px,py,step*.07,step*.029,'#ae582532');
 }
 c.restore();
 c.save();c.translate(x,y);c.scale(a,b);
 const tint=c.createRadialGradient(-.1,-.09,.06,0,0,1);
 tint.addColorStop(0,'#fff6bb44');tint.addColorStop(.77,'#ffcf7404');tint.addColorStop(.97,'#a4502228');tint.addColorStop(1,'#6f361360');
 dot(c,0,0,.945,tint);c.restore()
}
const food=(c,id,x,y,w,angle=0)=>piece(c,0,id,x,y,w,angle);
function steam(c,x,y,d,t){
 c.save();c.lineCap='round';c.lineWidth=d*.019;
 for(let i=-1;i<2;i++){
  const xx=x+i*d*.076;
  c.beginPath();c.moveTo(xx,y);
  const ht=d*(.14+.05*Math.cos(t*2.6+i*4)+.052*(i===0));
  c.bezierCurveTo(xx+d*.08,y-ht*.43,xx-d*.082,y-ht*.7,xx+Math.cos(t*3+i*4)*d*.041,y-ht);
  c.strokeStyle='rgba(255,255,240,'+(.63+.14*Math.cos(t*3+i))+')';c.stroke();
 }
 c.restore();
}
function sparkle(c,x,y,r){
 c.beginPath();c.moveTo(x-r,y);
 for(let i=0;i<4;i++){
  let a=PI+Q*i;
  c.quadraticCurveTo(x,y,x+Math.cos(a+Q)*r,y+Math.sin(a+Q)*r)
 }
 c.fillStyle='#ffffd9';c.fill()
}
function cover(c,w,h,u){
 const vert=w<h*.82,small=w<h*.63;
 const rx=vert?w*.79:Math.max(w*.402,h*.635),ry=vert?h*.485:h*.722;
 wood(c,w*.48,h*.51,rx,ry,0);
 const mx=w*.5,off=Math.min(w*.443,h*.62),size=vert?Math.min(.35*w,.195*h):.242*h;
 const lay=(id,f,g,s,a)=>food(c,id,mx+off*f,g*h,size*s,a);
 if(vert){
  const s=Math.min(.319*w,.158*h);
  food(c,11,w*.9,h*.205,s*1.13,.29);food(c,5,w*.905,h*.194,s*1.12,-.27);
  food(c,4,.105*w,h*.198,s*1.58,.92);
  food(c,6,w*.085,h*.807,s*1.16,-.13);food(c,7,w*.872,h*.798,s*1.13,-.265);
  food(c,9,w*1.035,h*.011,w*.35);food(c,8,w*1.02,h*.986,w*.4);
  food(c,11,w*.51,h*.923,s*1.12,-.19);food(c,2,w*.146,h*.953,s*.44,-.08);
  food(c,3,w*.267,h*.727,s*.37,-.14);
  if(small)food(c,10,w*.525,h*.012,w*.302,.05);
  return;
 }
 lay(11,.92,.33,1.25,.31);
 lay(5,.905,.3,1.28,.22);
 lay(4,-.835,.329,1.74,.32);
 lay(7,.87,.69,1.26,-.23);
 lay(6,-.88,.742,1.26,-.2);
 lay(10,.45,1.034,1.14,.1);
 lay(9,-1.38,.083,1.59,-.11);
 lay(8,1.38,.95,1.61,.4);
 lay(2,-.65,.918,.31,.2);lay(3,.73,.494,.37,.3);
 if(w>h*1.46){
   food(c,8,.051*w,.97*h,size*1.56,.51);
   food(c,9,.977*w,.08*h,size*1.46,-.35);
   lay(1,1.3,.505,.61,.1);lay(11,-1.39,.56,.9,-.33);
 }
}
function centerMate(c,w,h,t){
 const x=w*.505,y=h*(h<580&&w>h?.899:.872),d=Math.min(h*(h<580&&w>h?.169:.204),w*.38);
 food(c,0,x,y,d,-.035);steam(c,x-.085*d,y-.197*d,d,t);
 sparkle(c,x+d*.38,y+d*.16,d*(.067+.022*Math.sin(3*t)));
 sparkle(c,x-d*.49,y-d*.08,d*(.079-.02*Math.sin(3*t)));
}
function placement(box,n){
 const {width:w,height:h}=box;
 const u=Math.min(w,h),cx=w*.5,cy=h*.47;
 const sz=Math.min(Math.max(44,u*(n===2?.235:n<5?.214:n<=6?.193:.17)),145);
 const rx=Math.min(w*.479-.65*sz,h*.702),ry=Math.min(h*.459-.7*sz,w*.62);
 const pos=[];
 for(let i=0;i<n;i++){
  const a=n===2?(i===0?-2.43:-.71):(-Q-PI/n+2*PI*i/n);
  pos.push({x:cx+rx*Math.cos(a),y:cy+ry*Math.sin(a)});
 }
 return {cx,cy,sz,pos,rx,ry,u};
}
function playScene(c,box,g,layout,w,h){
 const {cx:x,cy:y,sz,rx,ry,u}=layout;
 c.save();c.translate(box.x,box.y);
 wood(c,x,y,rx+.086*sz,ry+.086*sz,g.index+1);
 const b=Math.min(u*.22,145);
 const put=(id,px,py,d,a)=>food(c,id,x+px*rx,y+py*ry,b*d,a);
 if(g.count===2){
  put(5,-.57,.66,.89,-.27);put(6,.57,.68,.86,.05);put(11,-1.12,.25,.8,-.28);
  put(7,-1.13,.20,.75,.091);put(2,.99,-.074,.48,.21);
 }else if(g.count===3){
  put(5,-.8,.53,.95,-.52);put(7,.85,.52,.83,.22);
 }else if(g.count===4){
  put(6,-.98,.03,.75,-.15);put(5,1.04,0,.75,.2)
 }
 const portrait=box.height>=box.width;
 if(!portrait){
  food(c,9,-box.x+u*.003,h-box.y,u*.44,-.3);
  food(c,10,box.width*.95,h-box.y+u*.032,u*.29,-.1);
 }else{
  food(c,8,-box.x-u*.035,0,u*.33,-.21);
  food(c,9,box.width+.038*u,box.height+.04*u,u*.38,.07);
 }
 c.restore();
 const s=Math.min(w,h);
 if(w>h*1.12){
  food(c,11,w*.93,h*.99,s*.28,-.03);food(c,5,w*.94,h*1.019,s*.29,.21);
  food(c,8,w*.78,-h*.021,s*.274,.21);
 }else{
  food(c,6,w*.017,h*.955,s*.38,.43);food(c,7,w*.983,h*.93,s*.36,-.13);
 }
}
function sceneMate(c,g,layout,t,lean,flight){
 const {cx:x,cy,rx,ry,u,pos,sz}=layout;
 const n=g.count;
 const y=cy+(n===2?-.012:n===3?-.009:0)*u;
 const s=Math.min(rx*1.23,ry*1.31,u*.475)*(n>4?.84:n===2?.875:n===3?.951:1);
 const d=s*.701,tx=x-.163*s,ty=y+.057*s;
 const q=lean,tSize=s*.93,ar=-.16-1.047*q,thermX=x+s*(.315-.042*q),thermY=y-s*(.018+.317*q);
 const xx=tx-d*.073,yy=ty-d*.03;
 oval(c,x,y+s*.315,s*.51,s*.087,'#87360b1e');
 if(g.phase==='pour'&&q>.16){
  const sx=thermX+tSize*(-.064*Math.cos(ar)+.452*Math.sin(ar)),sy=thermY+tSize*(-.064*Math.sin(ar)-.452*Math.cos(ar));
  c.save();c.lineCap='round';c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(xx-.02*s,sy,xx,yy);
  c.strokeStyle='#52bde6';c.lineWidth=s*.039;c.stroke();c.strokeStyle='#c6f6fd';c.lineWidth=s*.02;c.stroke();c.restore();
 }
 if(g.phase!=='good'){
  const shake=g.phase==='miss'?Math.sin(50*g.fx)*Math.max(.32-g.fx,0)*s*.24:0;
  food(c,0,tx+shake,ty,d,-.044);
  if(g.phase==='pour'||g.phase==='pass'){
   oval(c,xx,yy,d*.234,d*.112,'#54580848');
   for(let i=0;i<10;i++){
    const f=(i*.352+t*2.2)%1;
    dot(c,xx+d*(Math.sin(i*15)*.148+.007*Math.cos(t*4+i)),yy+d*Math.cos(i*6.7)*.065,d*(.009+.013*f),'#fffbbe');
   }
   if(g.phase==='pour'&&q>.16)for(let i=0;i<6;i++){
    const f=(i*.36+t*3)%1;
    dot(c,xx+Math.sin(i*2)*d*.10*f,yy-f*(1-f)*d*.41,d*.021*(1-f),'#d8f9ff')
   }
   if(g.phase==='pass'||g.water>64)steam(c,xx,yy-d*.12,d,t);
  }
  if(g.chosen)food(c,g.chosen,tx-d*.298,ty+d*.29,d*.334,.24);
 }else{
  const f=clamp(g.fx/g.length,0,1),dest=pos[g.turn],k=1-Math.pow(1-clamp(f*2.24,0,1),3);
  flight.style.cssText='--i:0;left:'+(tx+k*(dest.x-tx+sz*.28))+'px;top:'+(ty+k*(dest.y-ty+sz*.19)-.2*s*Math.sin(k*PI))+'px;width:'+(d+k*(sz*.67-d))+'px;opacity:'+clamp((1-f)*5,0,1);
  if(f>.31)for(let i=0;i<12;i++){
   const a=i*PI/6+.62,fraction=(f-.31)/.69,dist=(.6+.5*fraction)*sz;
   dot(c,dest.x+Math.cos(a)*dist,dest.y+Math.sin(a)*dist,sz*.059*(1-fraction),['#fffacf','#04be8c','#fff041','#ff7040'][i%4]);
  }
 }
 food(c,g.index===3||g.index===5?15:4,thermX,thermY,tSize,ar);
 if(g.phase==='pass'){
  sparkle(c,xx-d*.381,ty-d*.273,d*(.083+.025*Math.sin(t*6)));sparkle(c,xx+d*.346,ty+d*.177,d*(.071-.022*Math.sin(t*6)));
 }
}
export class Table {
 constructor(el){
  this.el=el;this.c=el.getContext('2d');
  this.bg=canvas(1,1);this.lean=0;this.low=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.arena=document.getElementById('arena');this.flight=document.getElementById('flight');
 }
 size(g){
  const el=this.el,pixel=Math.min(devicePixelRatio||1,2,2560/Math.max(el.clientWidth,el.clientHeight));
  const w=this.w=el.clientWidth,h=this.h=el.clientHeight;this.pixel=pixel;
  if(!w||!h)return;
  el.width=this.bg.width=Math.ceil(w*pixel);el.height=this.bg.height=Math.ceil(h*pixel);
  const b=this.bg.getContext('2d');b.scale(pixel,pixel);
  linen(b,w,h,Math.min(w,h),g?g.index:0);
  if(!g)cover(b,w,h,Math.min(w,h));
  else{
   this.box=this.arena.getBoundingClientRect();
   this.layout=placement(this.box,g.count);
   playScene(b,this.box,g,this.layout,w,h);
   const seats=document.getElementById('seats');
   seats.style.setProperty('--size',this.layout.sz+'px');
   this.layout.pos.forEach(({x,y},i)=>{const el=seats.children[i];el.style.left=x+'px';el.style.top=y+'px'});
  }
  this.flight.hidden=true;
 }
 draw(g,t,dt){
  const c=this.c;
  if(!this.w||!this.h)return;
  c.drawImage(this.bg,0,0);c.save();c.scale(this.pixel,this.pixel);
  if(!g)centerMate(c,this.w,this.h,this.low?0:t);
  else{
   this.lean+=clamp((g.phase==='pour'?1:0)-this.lean,-dt*6.3,dt*6.3);
   this.flight.hidden=g.phase!=='good';
   c.translate(this.box.x,this.box.y);sceneMate(c,g,this.layout,t,this.lean,this.flight);
  }
  c.restore()
 }
}
