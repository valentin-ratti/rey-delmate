const paths={
 D:[85,'M0 2H44Q85 2 85 43V80Q85 119 44 119H0ZM31 28V93H41Q54 93 54 78V43Q54 28 41 28Z'],
 Y:[90,'M0 2H33L45 45L58 2H90L60 74V119H30V74Z'],' ':[25,''],
 '¡':[32,'M1 119V97L6 42H26L31 97V119ZM16 0A16 16 0 1 1 15.8 0Z'],
 '!':[32,'M1 1V23L6 78H26L31 23V1ZM16 88A16 16 0 1 1 15.8 88Z'],
 ',':[31,'M2 88H30V113L16 136H1L10 118H2Z'],
 B:[84,'M0 2H49Q82 2 82 32Q82 53 67 58Q84 62 84 84Q84 119 52 119H0ZM31 26V49H40Q52 49 52 37Q52 26 41 26ZM31 71V95H42Q53 95 53 83Q53 71 41 71Z'],
 J:[77,'M5 2H76V85Q76 121 38 121Q0 121 0 86V64H29V84Q29 95 37 95Q45 95 45 84V29H5Z'],
 F:[77,'M0 2H77V29H31V50H69V77H31V119H0Z'],
 E:[77,'M0 2H77V28H31V47H69V72H31V93H77V119H0Z'],
 R:[87,'M0 2H48Q83 2 83 42Q83 68 67 74L87 119H53L38 81H31V119H0ZM31 28V56H42Q53 56 53 42Q53 28 42 28Z'],
 U:[86,'M0 2H31V80Q31 94 43 94T55 80V2H86V85Q86 121 43 121T0 85Z'],
 L:[66,'M0 2H31V91H66V119H0Z'],
 T:[79,'M0 2H79V29H55V119H24V29H0Z'],
 I:[32,'M0 2H32V119H0Z'],
 M:[107,'M0 119V2H37L54 57L70 2H107V119H78V57L64 98H43L29 57V119Z'],
 O:[84,'M34 0H50Q84 0 84 34V85Q84 121 50 121H34Q0 121 0 85V34Q0 0 34 0ZM42 26Q31 26 31 38V82Q31 95 42 95T53 82V38Q53 26 42 26Z'],
 C:[82,'M82 47H51V37Q51 26 41 26T31 37V84Q31 95 41 95T51 84V71H82V88Q82 121 47 121H34Q0 121 0 88V33Q0 0 34 0H47Q82 0 82 33Z'],
 H:[85,'M0 2H31V46H54V2H85V119H54V73H31V119H0Z'],
 A:[92,'M0 119 23 2H69L92 119H61L58 98H34L30 119ZM38 74H54L46 31Z'],
 N:[89,'M0 2H31L60 60V2H89V119H59L30 61V119H0Z'],
 G:[86,'M85 42H54V37Q54 26 43 26Q31 26 31 38V83Q31 96 43 96Q55 96 55 84V76H42V52H86V90Q86 121 47 121H35Q0 121 0 87V35Q0 0 34 0H48Q85 0 85 34Z']
};
function row(id,str,x,y,w,h){
 const n=[...str].reduce((a,k)=>a+paths[k][0]+8,-8);
 let r='<g id="'+id+'" stroke-linejoin="round" fill-rule="evenodd" transform="translate('+x+' '+y+') scale('+w/n+' '+h/121+')">';
 let p=0;

 for(let k of str){
   if(k!==" ")r+='<path transform="translate('+p+' 0)" d="'+paths[k][1]+'"/>';p+=paths[k][0]+8;
 }
 return r+'</g>';
}
const out=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-15 5 978 464" stroke-linejoin="round" stroke-linecap="round"><title>El rey del mate</title><defs>
<linearGradient id="cream" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".63" stop-color="#fffdf5"/><stop offset="1" stop-color="#ffeecb"/></linearGradient>
<linearGradient id="orange" x2="0" y2="1"><stop stop-color="#ffce32"/><stop offset=".54" stop-color="#ff9c18"/><stop offset="1" stop-color="#ff7415"/></linearGradient>
${row('top','EL REY',226,0,570,149)}${row('bottom','DEL MATE',0,173,802,146)}</defs>
<g transform="translate(112 108) rotate(-5.4) skewX(-14)">
 <g fill="#132437" stroke="#132437" stroke-width="24">
 <use xlink:href="#top" y="11"/><use xlink:href="#top"/>
 <use xlink:href="#bottom" y="11"/><use xlink:href="#bottom"/>
 <path d="M16 198H-29M5 231H-49M5 264H-24M793 42H831M788 72H849M787 102H825"/>
 </g>
 <path d="M-29 198H-8M-49 231H-8M-24 264H-8" stroke="#ffa122" stroke-width="8"/>
 <path d="M802 42H831M802 72H849M802 102H825" stroke="#fff8de" stroke-width="8"/>
 <use xlink:href="#top" y="10" fill="#a3b5bf" stroke="#a3b5bf" stroke-width="3"/>
 <use xlink:href="#top" fill="url(#cream)" stroke="url(#cream)" stroke-width="3"/>
 <use xlink:href="#bottom" y="9" stroke="#ce4810" fill="#ce4810" stroke-width="3"/>
 <use xlink:href="#bottom" fill="url(#orange)" stroke="url(#orange)" stroke-width="3"/>
 <g transform="translate(4 -10) skewX(10) rotate(-6 90 74)">
 <g id="mate" stroke="#132437" stroke-width="11">
  <path d="M46 40Q-11 115 46 149Q88 177 143 151Q193 120 144 40Z" fill="#ac4621"/>
  <path d="M38 63Q17 109 54 131Q89 157 130 123Q153 102 147 60Z" fill="#e97126" stroke="none"/>
  <path d="M29 111Q83 151 161 112" fill="none" stroke="#ffba33" stroke-width="9"/>
  <path d="M40 81L47 70" stroke-width="8" stroke="#ffcf76"/>
  <ellipse cx="94" cy="45" rx="63" ry="26" fill="#97acbe"/>
  <ellipse cx="94" cy="42" rx="56" ry="17" stroke-width="6" fill="#66ad23" stroke="#fffadf"/>
  <path d="M62 38L74 36M93 46L85 48M125 44H119M106 35H110" stroke="#cceb3d" stroke-width="6"/>
  <path d="M132 42L164 -17L194 -29" fill="none" stroke-width="26"/>
  <path d="M132 42L164 -17L194 -29" fill="none" stroke="#fdfcf2" stroke-width="9"/>
  <path d="M141 11L150 16" stroke="#ffbb1f" stroke-width="11"/>
  <g transform="rotate(-8 52 10)">
   <path d="M-8 -36L34 -14L53 -54L78 -16L114 -46L100 19H5Z" fill="#ffd333" stroke-width="10"/>
   <path d="M16 4H91" stroke="#ff8b16" stroke-width="11"/>
   <g fill="#ffcb25" stroke-width="8"><circle cx="-9" cy="-38" r="10"/><circle cx="52" cy="-55" r="10"/><circle cx="114" cy="-47" r="10"/></g>
   <path d="M44 -8L54 -21L66 -8L55 4Z" fill="#f3422d" stroke="#ad431a" stroke-width="3"/>
  </g>
  <ellipse cx="70" cy="93" rx="6" ry="9" fill="#132437" stroke="none"/>
  <ellipse cx="116" cy="93" rx="6" ry="9" fill="#132437" stroke="none"/>
  <path d="M84 102Q93 113 103 102" stroke-width="6" fill="none"/>
 </g>
 <path d="M-3 56V88M-18 72H12M190 67V89M180 78H201" stroke="#132437" stroke-width="14"/>
 <path d="M-3 56V88M-18 72H12M190 67V89M180 78H201" stroke="#fff9da" stroke-width="6"/>
 </g>
</g></svg>`;
require('fs').writeFileSync('dist/logo.svg',out);
require('fs').writeFileSync('dist/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-36 -80 256 256" stroke-linecap="round" stroke-linejoin="round">'+out.slice(out.indexOf('<g id="mate"'),out.indexOf('<path d="M-3 56'))+'</svg>');
