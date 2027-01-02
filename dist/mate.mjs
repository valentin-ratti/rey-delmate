export const clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
export const flavors=['Amargo','Dulce','Yuyos','Limón'];
export const people=['Pili','Nico','Rolo','Sol','Beto','Mili','Leo','Rosa'];
export const levels=[
 {name:'En casa',n:2,seconds:14,speed:13,margin:6},
 {name:'La plaza',n:3,seconds:11,speed:15,margin:5},
 {name:'La facu',n:4,seconds:9,speed:17,margin:5},
 {name:'El asado',n:5,seconds:8,speed:18,margin:4},
 {name:'Día del Amigo',n:6,seconds:7,speed:20,margin:4},
 {name:'Supervivencia',n:3,seconds:9,speed:16,margin:5}
];
const seats=[
 [0,1,3],[1,3,2,5],[5,6,0,4,2],[2,4,3,7,1,6],[3,5,1,2,0,6,7],
 [0,1,2,3,4,5,6,7]
];
const favorite=[0,1,2,3,0,2,3,1],temp=[70,75,65,80,75,70,70,65];
function shuffle(arr,rng){
 for(let i=arr.length-1;i>0;--i){const j=Math.floor(rng()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr;
}
export class Round{
 constructor(index=0,rng=Math.random){
  this.index=index;
  this.level=levels[index];
  this.endless=index===5;
  this.count=this.level.n;
  this.goal=this.endless?Infinity:2*this.count+1;
  const order=seats[index].slice();
  const tastes=Array.from(favorite);
  if(this.endless){shuffle(order,rng);shuffle(tastes,rng)}
  this.players=order.map(id=>({id,name:people[id],flavor:tastes[id],temp:this.endless?65+Math.floor(4*rng())*5:temp[id]}));
  this.state='play';this.turn=0;this.lap=1;this.lives=3;this.score=0;
  this.served=0;this.streak=0;this.perfect=0;this.elapsed=0;
  this.started=false;this.events=[];this.next();
 }
 get guest(){return this.players[this.turn]}
 get secret(){return (this.index>=3&&this.lap>=2)&&this.phase==='pass'}
 get inZone(){return Math.abs(this.water-this.guest.temp)<=this.margin+1e-7}
 get blocked(){return this.phase==='miss'||this.phase==='good'||this.state!=='play'}
 event(type){this.events.push(type)}
 next(){
  const pressure=this.endless?Math.min(1,this.served/32):0;
  this.limit=this.level.seconds-4.4*pressure;
  this.speed=this.level.speed+9*pressure;
  this.margin=this.level.margin-2*pressure;
  this.left=this.limit;
  this.phase='mix';this.chosen=0;this.water=50;this.feedback='';this.fx=0;this.tip='';
 }
 select(i){
  if(this.phase!=='mix'||this.blocked||i<0||i>=flavors.length)return;
  this.started=true;this.chosen=i;this.tip='';this.event('select');
 }
 pour(){
  if(this.phase!=='mix'||this.blocked)return;
  this.started=true;this.tip='';this.phase='pour';this.water=50;this.event('pour');
 }
 cancel(){
  if(this.phase==='pour'){this.phase='mix';this.water=50;this.event('stop')}
 }
 release(){
  if(this.phase!=='pour'||this.blocked)return;
  this.event('stop');
  if((this.water-50)/this.speed<.23){
   this.cancel();this.tip='Mantené apretado hasta el verde';return;
  }
  this.water=Math.round(this.water*10)/10;
  if(this.chosen!==this.guest.flavor){
   this.fail('¡Pedí '+['amargo','dulce','con yuyos','con limón'][this.guest.flavor]+'!');return;
  }
  if(!this.inZone){this.fail(this.water<this.guest.temp?'¡Está frío!':'¡Me quemé!');return}
  this.phase='pass';this.event('ready');
 }
 give(i){
  if(this.blocked||i<0||i>=this.count)return;
  if(this.phase==='mix'){this.tip='Primero cebá el mate';return}
  if(this.phase!=='pass')return;
  if(i!==this.turn){this.fail('Le tocaba a '+this.guest.name);return}
  const perfect=Math.abs(this.water-this.guest.temp)<=1.001;
  this.served++;this.streak++;if(perfect)this.perfect++;
  const pts=100+(perfect?50:0)+10*Math.min(this.streak-1,5);
  this.score+=pts;
  this.advanceLap=this.turn===this.count-1;
  const join=this.advanceLap&&this.count<this.players.length&&this.served<this.goal;
  this.feedback=(join?'¡Se suma '+this.players[this.count].name+'!':perfect?'¡Perfecto!':this.streak>=3?'¡Racha de '+this.streak+'!':'¡Qué rico!')+' +'+pts;
  this.phase='good';this.fx=0;this.length=join?1.35:1.02;this.event('good');
 }
 fail(message){
  this.lives--;this.streak=0;this.feedback=message;
  this.phase='miss';this.fx=0;this.length=1.25;this.event('miss');
 }
 update(dt){
  if(this.state!=='play'||!this.started||dt<=0)return;
  if(this.blocked){
   this.fx+=dt;
   if(this.fx<this.length)return;
   if(this.lives<1){this.state='lost';this.event('lost');return}
   if(this.served>=this.goal){this.state='won';this.event('won');return}
   if(this.phase==='good'){
    if(this.advanceLap){
     this.lap++;this.turn=0;this.count=Math.min(this.players.length,this.count+1);this.event('lap');
    }else this.turn++;
   }
   this.next();return;
  }
  this.elapsed+=Math.min(dt,this.left);this.left=Math.max(0,this.left-dt);
  if(!this.left){this.fail('¡Se acabó el tiempo!');return}
  if(this.phase==='pour'){
   const before=this.inZone;
   this.water+=dt*this.speed;
   if(!before&&this.inZone)this.event('zone');
   if(this.water>=90){this.water=90;this.fail('¡Herviste el agua!')}
  }
 }
}
