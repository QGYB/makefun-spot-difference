// Composes the illustrated boards, HUD, feedback and menus on the canvas.
import { CONTROLS, HEIGHT, LEVELS, PICTURE, WIDTH, levelButton } from './config.js';
import { differences, paintScene, paintSceneLife } from './levels.js';
import { pen, star } from './scene-art.js';
import { clearStats } from './state.js';

const ivory='#fff1d2', soft='#b9c5ad', gold='#f2c178', lime='#dfff9a';
const dark='#1c2722', edge='#465449';
const serif='Georgia, serif', sans='system-ui, sans-serif';
const sceneCache=new Map();
let backdrop;

function type(c,value,x,y,size,{color=ivory,weight=600,align='left',family=sans}={}) {
  c.font=`${weight} ${size}px ${family}`;
  c.textAlign=align; c.textBaseline='alphabetic'; c.fillStyle=color; c.fillText(value,x,y);
}

function spaced(c,value,x,y,color=gold) {
  c.save(); c.letterSpacing='2px';
  type(c,value,x,y,11,{color,weight:750});
  c.restore();
}

function center(c,value,x,y,size,options={}) {
  type(c,value,x,y,size,{...options,align:'center'});
}

function button(p,box,label,active=false) {
  const [x,y,w,h]=box;
  p.rect(x,y,w,h,active?gold:'#29372d',active?'#eec680':'#536453',8);
  center(p.c,label,x+w/2,y+h/2+5,14,{color:active?'#30271d':ivory,weight:750});
}

function scene(level,panel) {
  const key=level*2+panel;
  if (!sceneCache.has(key)) {
    const canvas=document.createElement('canvas');
    canvas.width=PICTURE.width; canvas.height=PICTURE.height;
    paintScene(canvas.getContext('2d'),level,panel===1);
    sceneCache.set(key,canvas);
  }
  return sceneCache.get(key);
}

function background(p) {
  p.rect(0,0,1280,800,p.gradient(0,800,'#29382e','#1b241f'),null);
  for(let y=15;y<800;y+=14) {
    for(let x=12+(y%4)*3;x<1280;x+=18) p.oval(x,y,.7,.7,'#a8b49524',null);
  }
  p.rect(22,21,1236,758,null,'#5a6954',16);
  p.rect(28,27,1224,746,null,'#3e4f41',13);
  for(const x of [39,1241]) for(const y of [38,761]) star(p,x,y,5,gold);
}

function hud(p,s) {
  const c=p.c, level=LEVELS[s.level], total=differences[s.level].length;
  star(p,63,62,13,gold);
  star(p,78,51,5,ivory);
  type(c,'Almost Alike',91,75,39,{family:serif,weight:700});
  spaced(c,`SCENE 0${s.level+1} / 05`,53,113,level.accent);
  type(c,level.name,53,145,28,{family:serif,weight:700});
  for(let i=0;i<5;i++) p.rect(54+i*23,160,17,4,i===s.level?gold:i<s.level?'#8d9f72':'#566556',null,2);

  p.rect(387,46,504,124,'#18241e',edge,12);
  const found=s.found.size;
  spaced(c,'DIFFERENCES',412,72,soft);
  type(c,`${found} of ${total} found`,412,119,38,{family:serif,weight:700});
  p.path([[681,75],[681,132]],null,edge);
  type(c,`${total-found}`,708,122,52,{color:lime,weight:750});
  type(c,'remain',757,117,24,{color:lime,weight:650});
  for(let i=0;i<total;i++) {
    const w=454/total;
    p.rect(412+i*w,144,w-5,5,i<found?lime:'#3d5041',null,2);
  }

  const low=s.time<15;
  const timerColor=low?'#ff8a78':gold;
  spaced(c,'TIME LEFT',920,62,soft);
  type(c,`${Math.ceil(s.time)}s`,1227,67,24,{color:timerColor,align:'right',weight:770});
  p.rect(920,78,308,9,'#14221b',null,5);
  c.save();
  c.globalAlpha=low?.7+.3*Math.sin(s.now*12):1;
  p.rect(920,78,308*s.time/level.time,9,timerColor,null,5);
  c.restore();
  spaced(c,'SCORE',920,115,soft);
  type(c,s.points.toLocaleString('en-US'),920,145,26,{weight:750});
  p.curve([1088,145],[[1073,146,1070,131,1082,123],[1083,134,1090,125,1089,116],[1103,129,1105,143,1088,145]],gold,'#be8053');
  type(c,`${s.streak}× streak`,1108,143,17,{color:gold,weight:700});
  p.path([[50,185],[1230,185]],null,'#637258');
}

function ring(p,d,age,phase,points) {
  const pop=age<.16?.58+.54*Math.sin(age/.16*Math.PI/2):1+.12*Math.max(0,1-(age-.16)/.14);
  const radius=(Math.min(33,d.radius-6)+Math.sin(phase*3+d.x)*1.7)*pop;
  p.oval(d.x,d.y,radius+2,radius+2,'#20362426','#28372b');
  const c=p.c;
  c.save(); c.shadowColor='#dfff9a'; c.shadowBlur=10;
  c.beginPath(); c.arc(d.x,d.y,radius,0,Math.PI*2);
  c.strokeStyle=lime; c.lineWidth=3.8; c.stroke(); c.restore();
  const bx=d.x+radius*.73,by=d.y-radius*.73;
  p.oval(bx,by,10,10,lime,'#36482e');
  p.path([[bx-4,by],[bx-1,by+3],[bx+5,by-4]],null,'#2e452a',2.1);
  if(age>=.85) return;
  c.save(); c.globalAlpha=Math.max(0,1-age/.85);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4+.18;
    const travel=radius+12+age*42;
    star(p,d.x+Math.cos(a)*travel,d.y+Math.sin(a)*travel,i%2?4:6,lime);
  }
  const labelY=Math.max(21,d.y-radius-7-age*16);
  p.rect(d.x-27,labelY-16,54,22,'#25362a','#afc880',8);
  center(c,`+${points}`,d.x,labelY,14,{color:lime,weight:800});
  c.restore();
}

function feedback(p,s,panel) {
  const items=differences[s.level];
  for(const [i,{at,points}] of s.found) ring(p,items[i],s.now-at,s.now,points);
  if(panel===0 && s.hint && s.now-s.hint.at<1.6) {
    const elapsed=s.now-s.hint.at,d=items[s.hint.index];
    const radius=53+Math.sin(elapsed*8)*6;
    p.c.save(); p.c.globalAlpha=Math.min(1,(1.6-elapsed)*4);
    p.c.setLineDash([8,7]);
    p.oval(d.x,d.y,radius,radius,'#ffe0a12b',gold);
    p.c.setLineDash([]); p.c.restore();
  }
  if(s.wrong?.panel===panel && s.now-s.wrong.at<.48) {
    const {x,y,at}=s.wrong;
    p.c.save(); p.c.globalAlpha=1-(s.now-at)/.48;
    const ripple=22+(s.now-at)*56;
    p.oval(x,y,ripple,ripple,null,'#ffb29b');
    p.oval(x,y,19,19,'#65352a','#ffac92');
    p.path([[x-7,y-7],[x+7,y+7]],null,'#ffd1ba',3);
    p.path([[x+7,y-7],[x-7,y+7]],null,'#ffd1ba',3);
    p.c.restore();
  }
  if(s.phase==='play' && s.reticle.visible && panel===s.reticle.panel) {
    const {x,y}=s.reticle;
    p.oval(x,y,17,17,null,'#151c18');
    p.oval(x,y,15,15,null,ivory);
    p.path([[x-7,y],[x+7,y]],null,ivory,2);
    p.path([[x,y-7],[x,y+7]],null,ivory,2);
  }
}

function picture(p,s,panel,preview=false) {
  const c=p.c,{x:xs,y,width:w,height:h}=PICTURE,x=xs[panel];
  const shake=s.wrong?.panel===panel && s.now-s.wrong.at<.28
    ? Math.sin((s.now-s.wrong.at)*89)*5*(1-(s.now-s.wrong.at)/.28):0;
  c.save(); c.translate(x+shake,y);
  p.rect(-5,-5,w+10,h+12,'#101a16','#66735a',13);
  p.rect(-2,-2,w+4,h+4,'#b28a61','#c7a477',10);
  c.save(); c.beginPath(); c.roundRect(0,0,w,h,8); c.clip();
  c.drawImage(scene(s.level,panel),0,0);
  paintSceneLife(p,s.level,s.now);
  if(!preview) feedback(p,s,panel);
  c.restore();
  c.restore();
  if(!preview) {
    spaced(c,panel?'B  /  TWIN':'A  /  ORIGINAL',x,219,ivory);
    type(c,panel?'Compare with the original':'Mark differences in either picture',x+w,219,12,{align:'right',color:soft});
  }
}

function footer(p,s) {
  const c=p.c;
  type(c,'CLICK / SPACE',51,734,12,{color:gold,weight:800});
  type(c,'Mark a difference',156,734,14);
  type(c,'ARROWS',315,734,12,{color:gold,weight:800});
  type(c,'Move',380,734,14);
  type(c,'TAB',453,734,12,{color:gold,weight:800});
  type(c,'Switch picture',488,734,14);
  type(c,'R',627,734,12,{color:gold,weight:800});
  type(c,'Restart',646,734,14);
  button(p,CONTROLS.hint,`Hint [H] · ${s.hints}`,s.hints>0&&s.phase==='play');
  button(p,CONTROLS.pause,'Pause [P]');
  button(p,CONTROLS.mute,s.muted?'Muted [M]':'Sound [M]');
}

function title(p,s) {
  const c=p.c;
  picture(p,s,0,true); picture(p,s,1,true);
  p.rect(46,232,1188,151,p.gradient(232,151,'#19251ff0','#19251f00'),null,8);
  star(p,608,69,9,gold); star(p,640,62,15,gold); star(p,673,69,9,gold);
  center(c,'Almost Alike',640,150,82,{family:serif,weight:700});
  center(c,'Two pictures. A handful of differences. Race the clock to find them.',640,194,19,{color:soft});
  center(c,`PREVIEW  /  ${LEVELS[s.level].name.toUpperCase()}`,640,270,14,{color:gold,weight:800});
  LEVELS.forEach((level,i)=>{
    const [x,y,w,h]=levelButton(i);
    p.rect(x,y,w,h,i===0?gold:'#304035',i===0?gold:edge,7);
    const color=i===0?dark:ivory;
    type(c,`${i+1}`,x+13,y+35,25,{family:serif,color});
    type(c,level.name,x+44,y+23,15,{color,weight:750});
    type(c,`${differences[i].length} changes · ${level.time}s`,x+44,y+43,12,{color:i===0?'#624733':soft});
  });
}

function overlay(p,s) {
  const c=p.c;
  const labels={
    over:['Time ran out',`${s.found.size} found  ·  ${s.points.toLocaleString('en-US')} points`,'Try again [R]'],
    pause:['Paused','Your clock is stopped.','Resume [P]'],
  };
  const [heading,detail,action]=labels[s.phase];
  p.rect(0,0,WIDTH,HEIGHT,'#15221bbb',null);
  p.rect(454,334,372,246,'#18251f','#d8ac74',13);
  p.rect(462,342,356,230,null,edge,9);
  star(p,640,363,11,gold);
  center(c,heading,640,410,36,{family:serif,weight:700});
  center(c,detail,640,442,16,{color:soft});
  button(p,CONTROLS.primary,action,true);
  button(p,CONTROLS.home,'Scene select [Esc]');
}

function completion(p,s) {
  const victory=s.phase==='victory';
  const {stars,accuracy,time}=clearStats(s);
  p.rect(49,703,782,62,'#1b291f','#647556',8);
  type(p.c,victory?'All scenes solved':'Scene complete',64,732,23,{family:serif,weight:700});
  type(p.c,`+${s.bonus} time bonus · ${s.points.toLocaleString('en-US')} total`,65,752,13,{color:gold});
  for(let i=0;i<3;i++) star(p,321+i*25,730,11,i<stars?gold:'#536252',5);
  const elapsed=s.now-s.clearedAt;
  if(elapsed<1.05) {
    p.c.save(); p.c.globalAlpha=1-elapsed/1.05;
    for(let i=0;i<12;i++) {
      const angle=i*Math.PI/6, travel=26+elapsed*(31+i%3*4);
      star(p,346+Math.cos(angle)*travel,732+Math.sin(angle)*travel*.46,2+i%3,i%2?gold:lime,4);
    }
    p.c.restore();
  }
  const stats=[['ACCURACY',`${accuracy}%`],['BEST STREAK',`${s.bestStreak}×`],['TIME LEFT',`${time}s`]];
  stats.forEach(([label,value],i)=>{
    const x=426+i*133;
    p.path([[x-15,713],[x-15,754]],null,edge);
    spaced(p.c,label,x,723,soft);
    type(p.c,value,x,750,23,{weight:750});
  });
  button(p,CONTROLS.clearPrimary,victory?'Play again [Enter]':'Next scene [Enter]',true);
  button(p,CONTROLS.clearHome,'Scene select [Esc]');
}

export function render(context,state) {
  const p=pen(context);
  context.lineJoin='round'; context.lineCap='round';
  if(!backdrop) {
    backdrop=document.createElement('canvas');
    backdrop.width=WIDTH; backdrop.height=HEIGHT;
    background(pen(backdrop.getContext('2d')));
  }
  context.drawImage(backdrop,0,0);
  if(state.phase==='title') { title(p,state); return; }
  hud(p,state);
  picture(p,state,0); picture(p,state,1);
  if(state.phase==='clear'||state.phase==='victory') completion(p,state);
  else {
    footer(p,state);
    if(state.phase!=='play') overlay(p,state);
  }
}
