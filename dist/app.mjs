import {Round,levels,flavors,clamp} from './mate.mjs';
import {Table,load} from './table.mjs';
const $=id=>document.getElementById(id);
const icon=(id,c='')=>'<svg class="ico '+c+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const put=(id,text)=>{const el=$(id);if(el.textContent!==String(text))el.textContent=text};
const saved='rey-del-mate-v1';
let record={unlocked:0,scores:[0,0,0,0,0,0],sound:true,mates:0};
try{
 const value=JSON.parse(localStorage.getItem(saved));
 if(value&&Array.isArray(value.scores)&&value.scores.length===6){
   record.scores=value.scores.map(n=>Math.max(0,Number(n)||0));
   record.unlocked=clamp(value.unlocked|0,0,4);
   record.sound=value.sound!==false;record.mates=value.mates|0;
 }
}catch{}
function save(){try{localStorage.setItem(saved,JSON.stringify(record))}catch{}}
let audio;
function wake(){
 if(!record.sound)return;
 try{
   audio??=new (window.AudioContext||window.webkitAudioContext)();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
 }catch{}
}
function tone(a,b,len,amp,delay=0,type='sine'){
 const t=audio.currentTime+delay,src=audio.createOscillator(),vol=audio.createGain();
 src.type=type;
 src.frequency.setValueAtTime(a,t);src.frequency.exponentialRampToValueAtTime(b,t+len*.82);
 vol.gain.setValueAtTime(.0001,t);vol.gain.exponentialRampToValueAtTime(amp,t+.01);vol.gain.exponentialRampToValueAtTime(.0001,t+len);
 src.connect(vol);vol.connect(audio.destination);src.start(t);src.stop(t+len+.015);
 src.onended=()=>{src.disconnect();vol.disconnect()};
}
function hiss(seconds,freq,volume){
 const buf=audio.createBuffer(1,Math.floor(audio.sampleRate*seconds),audio.sampleRate);
 const a=buf.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 const t=audio.currentTime,noise=audio.createBufferSource(),band=audio.createBiquadFilter(),v=audio.createGain();
 noise.buffer=buf;band.type='bandpass';band.frequency.value=freq;
 v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(volume,t+seconds*.08);v.gain.exponentialRampToValueAtTime(.0001,t+seconds);
 noise.connect(band);band.connect(v);v.connect(audio.destination);noise.start();
 noise.onended=()=>{noise.disconnect();band.disconnect();v.disconnect()};
}
let stream=null;
function stopSound(){
 if(!stream)return;
 const {src,vol}=stream;
 vol.gain.cancelScheduledValues(audio.currentTime);vol.gain.setTargetAtTime(.00001,audio.currentTime,.02);
 src.stop(audio.currentTime+.12);stream=null;
}
function pouring(){
 stopSound();
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),vol=audio.createGain();
 const buf=audio.createBuffer(1,audio.sampleRate*.7,audio.sampleRate);
 const b=buf.getChannelData(0);
 for(let i=0;i<b.length;i++)b[i]=(Math.random()*2-1)*(.57+.24*Math.sin(14*2*Math.PI*i/b.length)+.18*Math.cos(23*2*Math.PI*i/b.length));
 src.buffer=buf;src.loop=true;filter.type='bandpass';filter.frequency.value=1370;filter.Q.value=1.7;
 vol.gain.setValueAtTime(.00001,audio.currentTime);vol.gain.linearRampToValueAtTime(.17,audio.currentTime+.16);
 src.connect(filter);filter.connect(vol);vol.connect(audio.destination);src.start();
 src.onended=()=>{src.disconnect();filter.disconnect();vol.disconnect()};
 stream={src,vol}
}
function sfx(s){
 if(['stop','miss','lost'].includes(s))stopSound();
 if(!audio||!record.sound)return;
 if(s==='click')tone(540,764,.062,.04);
 if(s==='select')tone(380,730,.104,.06);
 if(s==='pour')pouring();
 if(s==='zone'){tone(1120,1370,.16,.045);hiss(.12,1700,.04)}
 if(s==='ready'){tone(600,1260,.23,.056);tone(1250,1270,.22,.03,.08)}
 if(s==='miss'){tone(295,82,.34,.09,0,'triangle');hiss(.23,325,.18)}
 if(s==='good'){tone(790,1770,.25,.07);tone(1660,1980,.28,.036,.083);hiss(.23,3200,.06)}
 if(s==='lost')tone(172,66,.49,.13,0,'triangle');
 if(s==='won'||s==='lap'){hiss(.39,2210,.083);tone(810,1570,.34,.063)}
}
function showSound(){
 $('sound').innerHTML=icon(record.sound?'audio':'silent');
 $('sound').setAttribute('aria-label',record.sound?'Desactivar sonido':'Activar sonido');
}
function toggle(){record.sound=!record.sound;stopSound();save();showSound();wake();sfx('click')}
const view=new Table($('street'));
let game=null,modal='',backTo=null,last=0,lastFrame=0,clock=0,loaded=false,held=null;
const tasteButtons=[],seatButtons=[];
const on=(el,name,enabled)=>{if(el.classList.contains(name)!==!!enabled)el.classList.toggle(name,!!enabled)};
const set=(el,name,value)=>{if(el.getAttribute(name)!==String(value))el.setAttribute(name,value)};
const css=(el,property,value)=>{if(el.style[property]!==value)el.style[property]=value};
function bar(active){
 for(const id of ['title','record','help'])$(id).hidden=active;
 for(const id of ['game','hud','pauseBtn'])$(id).hidden=!active;
 $('bar').classList.toggle('run',active);
}
function release(){
 held=null;stopSound();game?.cancel();
}
function resize(){
 if(!loaded)return;
 view.size(game);view.draw(game,clock,0);
}
function home(){
 close(false);game=null;clock=0;bar(false);held=null;stopSound();view.lean=0;
 put('best',Math.max(...record.scores).toLocaleString('es-AR')+' pts');resize();
}
function seats(){
 const el=$('seats');el.replaceChildren();seatButtons.length=0;
 game.players.slice(0,game.count).forEach((p,i)=>{
  const b=document.createElement('button');
  b.className='seat';b.style.cssText='--x:'+p.id%4+';--y:'+Math.floor(p.id/4)+';--delay:'+(-.7*i)+'s';
  b.innerHTML='<span class="face"></span><i>'+(i+1)+'</i><b>'+p.name+'</b>';
  b.setAttribute('aria-label','Lugar '+(i+1)+', '+p.name);
  b.onclick=()=>seat(i);el.append(b);seatButtons.push(b);
 });
 resize();
}
function start(i){
 close(false);game=new Round(i);last=performance.now();clock=0;held=null;view.lean=0;bar(true);
 $('number').innerHTML=game.endless?icon('infinite'):String(i+1);
 put('zone',game.level.name);
 $('lives').innerHTML=icon('life').repeat(3);
 seats();renderUI();view.draw(game,0,.1);
}
const pct=n=>(100*n).toFixed(3)+'%';
const time=t=>t<5?(Math.ceil(t*10)/10).toFixed(1).replace('.',','):Math.ceil(t);
function renderUI(){
 const g=game;
 if(!g)return;
 for(const e of g.events){sfx(e);if(e==='miss')held=null}
 g.events.length=0;
 if(seatButtons.length!==g.count)seats();
 const mix=g.phase==='mix',pour=g.phase==='pour',pass=g.phase==='pass',happy=g.phase==='good',miss=g.phase==='miss';
 const p=g.guest;
 put('score',g.served+(g.endless?'':'/'+g.goal)+' '+(g.endless&&g.served===1?'mate':'mates')+' · '+g.score+' pts');
 set($('lives'),'aria-label',g.lives+' vidas');
 [...$('lives').children].forEach((el,i)=>on(el,'off',i>=g.lives));
 put('who',g.secret?'Seguí la ronda':'Para '+p.name+' · Vuelta '+g.lap);
 put('recipe',g.secret?'¿Quién sigue?':flavors[p.flavor]+' · '+p.temp+' °C');
 put('time',time(g.left)+' s');on($('order'),'rush',g.left<=3&&!happy);
 css($('pace').firstElementChild,'transform','scaleX('+(g.left/g.limit).toFixed(4)+')');
 css($('green'),'left',pct((p.temp-50-g.margin)/40));css($('green'),'width',pct(2*g.margin/40));
 css($('needle'),'left',pct((g.water-50)/40));
 put('deg',Math.round(g.water)+' °C');set($('scale'),'aria-valuenow',Math.round(g.water));
 on($('seats'),'passing',pass);
 tasteButtons.forEach((b,i)=>{set(b,'aria-pressed',i===g.chosen);if(b.disabled===mix)b.disabled=!mix});
 seatButtons.forEach((b,i)=>{
  const target=i===g.turn;
  on(b,'on',!g.secret&&target&&!miss);
  const id=g.players[i].id+(target&&happy&&g.fx>.27?8:0);
  if(b.style.getPropertyValue('--y')!==String(id>>2))b.style.setProperty('--y',id>>2);
 });
 const btn=$('pour');
 if(btn.disabled!==(pass||g.blocked))btn.disabled=pass||g.blocked;
 on(btn,'ok',pass||happy||(pour&&g.inZone));on(btn,'down',pour);on(btn,'error',miss);
 btn.firstElementChild.hidden=g.blocked||pass;
 let main='Cebar',hint=g.tip||'Mantené apretado y soltá en verde';
 if(!g.started)hint='Mantené Cebar y soltá en verde';
 if(pour){main=g.inZone?'¡Soltá!':g.water>p.temp?'¡Te pasaste!':'Cebando…';hint='Soltá en la zona verde'}
 if(pass){main=g.secret?'Tocá a quien sigue':'Tocá a '+p.name;hint='Pasale el mate en la ronda'}
 if(miss){main=g.feedback;hint=g.lives?'Perdiste una vida. Volvé a intentar.':'Te quedaste sin vidas'}
 if(happy){main=g.feedback;hint=g.served===g.goal?'¡Ronda completa!':'Llevás '+g.served+(g.served===1?' mate bien cebado':' mates bien cebados')}
 put('pourText',main);put('hint',hint);
 set(btn,'aria-label',main);on(btn,'long',main.length>=14);
}
function advance(now=performance.now()){
 const dt=Math.max(0,(now-last)*.001);last=now;
 if(!game||modal)return;
 game.update(dt);
 if(game.state!=='play'){renderUI();finish()}
}
function play(fn){
 if(!game||modal)return;
 advance();if(modal)return;
 wake();fn(game);renderUI();view.draw(game,clock,0);
}
function choose(i){play(g=>g.select(i))}
function seat(i){play(g=>g.give(i))}
function press(source){
 if(held!==null||!game||modal)return;
 play(g=>{if(g.phase==='mix'){held=source;g.pour()}})
}
function lift(source,cancel=false){
 if(held!==source)return;
 held=null;play(g=>cancel?g.cancel():g.release());
}
function loop(now){
 requestAnimationFrame(loop);
 if(modal||document.hidden)return;
 const active=game&&(game.phase!=='mix'||view.lean>0);
 if(now-lastFrame<(active?10:game?30:view.low?180:42))return;
 const dt=Math.min(.1,Math.max(0,(now-lastFrame)*.001));lastFrame=now;clock+=dt;
 if(game){advance(performance.now());if(modal)return;renderUI()}
 view.draw(game,clock,dt);
}
function keyboard(e){
 if(!loaded||e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key.length===1?e.key.toLowerCase():e.key;
 if(modal){
  if(key==='Tab'){
   const options=[...$('panel').querySelectorAll('button:enabled')];
   if(e.shiftKey&&document.activeElement===options[0]){e.preventDefault();options.at(-1)?.focus()}
   else if(!e.shiftKey&&document.activeElement===options.at(-1)){e.preventDefault();options[0]?.focus()}
  }
  if(!e.repeat&&(key==='Escape'||(key==='p'&&modal==='pause'))){e.preventDefault();dismiss()}
  return;
 }
 if(key==='m'&&!e.repeat){toggle();return}
 if(!game){
  if((key==='Enter'||key===' ')&&document.activeElement.tagName!=='BUTTON'&&!e.repeat){e.preventDefault();wake();start(record.unlocked)}
  return;
 }
 if(['Escape','p'].includes(key)&&!e.repeat){e.preventDefault();pause();return}
 if(key===' '||(key==='Enter'&&document.activeElement===$('pour'))){e.preventDefault();if(!e.repeat)press(key);return}
 if(/^[1-8]$/.test(key)){
  e.preventDefault();if(e.repeat)return;
  if(game.phase==='pass')seat(Number(key)-1);else choose(Number(key)-1);
 }
}
function setupControls(){
 flavors.forEach((name,i)=>{
  const b=document.createElement('button');b.innerHTML='<span class="obj" style="--i:'+i+'"></span>'+name;
  b.onclick=()=>choose(i);tasteButtons.push(b);$('flavors').append(b);
 });
 const btn=$('pour');
 btn.onpointerdown=e=>{
  if(e.button!==0||held!==null)return;
  e.preventDefault();btn.setPointerCapture(e.pointerId);press(e.pointerId);
 };
 btn.onpointerup=e=>{e.preventDefault();lift(e.pointerId)};
 btn.onpointercancel=btn.onlostpointercapture=e=>lift(e.pointerId,true);
 btn.oncontextmenu=e=>e.preventDefault();
 document.addEventListener('keydown',keyboard);
 document.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')lift(e.key)});
 const auto=()=>{if(game&&!modal&&game.state==='play')pause()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)auto()});
 window.addEventListener('blur',auto);
}
function action(id,label,ico,style='primary'){
 return '<button data-cmd="'+id+'" class="'+style+'">'+(ico?icon(ico):'')+label+'</button>';
}
function dialog(type,html,x=false){
 if(!modal)backTo=document.activeElement;
 modal=type;release();$('scene').inert=true;$('overlay').hidden=false;
 const p=$('panel');p.className='';
 p.innerHTML=(x?'<button class="round" data-cmd="close" aria-label="Cerrar">'+icon('close')+'</button>':'')+html;
 p.scrollTop=0;void p.offsetHeight;p.className='reveal';
 (p.querySelector('.primary,.levels button:enabled')||p.querySelector('button'))?.focus({preventScroll:true});
}
function close(focus=true){
 $('overlay').hidden=true;$('scene').inert=false;modal='';
 if(focus&&backTo?.isConnected)backTo.focus({preventScroll:true});
 backTo=null;last=performance.now();
}
function dismiss(){
 if(modal==='help'&&game){pause();return}
 if(modal==='result'){home();return}
 close();
}
function actionMenu(){
 let html='<div class="eyebrow">El rey del mate</div><h2 id="panelTitle">Niveles</h2><div class="levels">';
 levels.forEach((l,i)=>{
   const bonus=i===5,locked=!bonus&&i>record.unlocked;
   const pts=record.scores[i];
   const right=locked?icon('lock'):pts?pts+' pts':bonus?'Sin fin':(l.n*2+1)+' mates';
   html+='<button '+(locked?'disabled ':'')+'data-cmd="level'+i+'" class="'+(bonus?'bonus':'')+'"><span>'+(bonus?icon('infinite'):i+1)+'</span>'+l.name+'<small>'+right+'</small></button>';
 });
 dialog('levels',html+'</div><p class="fine">Completá las dos vueltas para desbloquear el siguiente nivel.</p>',true);
}
function help(){
 dialog('help','<div class="eyebrow">El rey del mate</div><h2 id="panelTitle">Cómo jugar</h2>'+
 '<div class="helpRows"><p><span class="num">1</span>Fijate a quién le toca y elegí su <b>gusto</b>. Cada mate empieza amargo.</p>'+
 '<p><span class="num">2</span>Mantené apretado <b>Cebar</b>. Soltá en la franja verde. Si acertás el centro, ganás 50 puntos extra.</p>'+
 '<p><span class="num">3</span>Tocá a la persona que sigue. Al terminar la vuelta se suma alguien y volvés al <b>lugar 1</b>.</p>'+
 '<p><span class="num sale">'+icon('life')+'</span>Si le errás o se acaba el tiempo, perdés una vida. Desde el nivel 4 y en Supervivencia, en la segunda vuelta se oculta el nombre al servir.</p></div>'+
 '<p class="footnote">En la compu, elegí con 1 a 4, cebá con la barra espaciadora y pasá el mate con el número de asiento. P pausa la partida.</p>'+action('close','Entendido','check'),true);
}
const goHome=()=>action('home','Volver al inicio','home','textlink');
function pause(){
 if(!game||game.state!=='play')return;
 const g=game;
 dialog('pause','<div class="eyebrow">'+g.level.name+'</div><h2 id="panelTitle">Pausa</h2>'+
 '<p>Vuelta '+g.lap+' · '+g.served+(g.served===1?' mate':' mates')+' · '+g.score+' puntos</p>'+
 action('resume','Seguir','play')+action('again','Reiniciar','retry','secondary')+action('help','Cómo jugar','question','secondary')+
 action('mute',record.sound?'Desactivar sonido':'Activar sonido',record.sound?'audio':'silent','textlink')+goHome(),true);
}
const stat=(n,word)=>'<span><b>'+n+'</b><small>'+word+'</small></span>';
function finish(){
 if(!game||modal)return;
 const g=game,won=g.state==='won',end=g.endless,best=g.score>record.scores[g.index],final=g.index===4&&won;
 if(won)record.unlocked=Math.max(record.unlocked,Math.min(4,g.index+1));
 if((end||won)&&best)record.scores[g.index]=g.score;
 if(end)record.mates=Math.max(record.mates,g.served);
 save();
 const heading=final?'¡Sos el rey del mate!':won?'¡Ronda completa!':end?'¡Fin de la ronda!':'¡Se enfrió la ronda!';
 const lead=final?'Completaste los cinco niveles. Probá cuánto aguantás en <b>Supervivencia</b>.':
 won?'¡Cebaste para todos! Se desbloqueó <b>'+levels[g.index+1].name+'</b>.':
 end?'Jugaste <b>'+Math.floor(g.elapsed)+' segundos</b> de tiempo activo. Tu mejor marca es de '+record.mates+(record.mates===1?' mate.':' mates.'):
 'Te quedaste sin vidas. '+(g.feedback.startsWith('Le tocaba')?'Seguí los números de la ronda y volvé al 1 en cada vuelta.':'Revisá el gusto y soltá en la zona verde antes de que se acabe el tiempo.');
 const metrics='<div class="stats">'+stat(g.score,'Puntos')+stat(g.served,'Mates')+stat(g.perfect,'Perfectos')+'</div>';
 const ctas=won?action('next',final?'Supervivencia':'Siguiente nivel',final?'infinite':'play')+action('again','Volver a jugar','retry','secondary'):
 action('again','Reintentar','retry')+action('levels','Niveles','grid','secondary');
 dialog('result','<span class="obj resultIcon" style="--i:'+(won?'2;--row:3':'0')+'"></span><div class="eyebrow">'+g.level.name+((end||won)&&best?' · Récord':'')+'</div><h2 id="panelTitle">'+heading+'</h2><p>'+lead+'</p>'+metrics+ctas+goHome());
}
function handle(e){
 const btn=e.target.closest('button[data-cmd]');if(!btn||btn.disabled)return;
 const cmd=btn.dataset.cmd;
 wake();sfx('click');
 if(cmd==='close')dismiss();
 else if(cmd==='resume')close();
 else if(cmd==='next')start(game.index+1);
 else if(cmd==='again')start(game.index);
 else if(cmd==='home')home();
 else if(cmd==='help')help();
 else if(cmd==='levels'){home();actionMenu()}
 else if(cmd==='mute'){toggle();pause()}
 else if(cmd.startsWith('level'))start(Number(cmd.slice(5)));
}
async function init(){
 showSound();
 try{await Promise.all([load(),document.fonts.ready])}
 catch{put('start','Reintentar');$('start').disabled=false;$('start').onclick=()=>location.reload();return}
 loaded=true;home();
 for(const [id,fn] of Object.entries({help,choose:actionMenu,start:()=>start(record.unlocked),survive:()=>start(5),pauseBtn:pause})){
   $(id).disabled=false;$(id).onclick=()=>{wake();sfx('click');fn()};
 }
 $('sound').onclick=toggle;
 $('panel').onclick=handle;
 $('overlay').onclick=e=>{if(e.target===$('overlay')&&modal!=='result')dismiss()};
 setupControls();
 let pending;
 new ResizeObserver(()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(resize)}).observe($('app'));
 requestAnimationFrame(loop);
}
init();
