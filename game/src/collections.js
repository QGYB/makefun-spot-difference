// Five illustrated collections with theme-specific scenery and objects.
import { boards, grain, jar, lantern, lightPool, plant, shelf, star } from './scene-art.js';

export const collections = [
  { sign:'BOTANICAL GLASSHOUSE', subtitle:'TROPICAL CONSERVATORY', wall:'#9bbca0', shade:'#3c695b', trim:'#315f50', floor:'#b69768', ink:'#183f36', light:'#d4e4a5', sky:'#7abfad', colors:['#e39d77','#d7c865','#6ca882','#e9b6b0'], labels:['MOSS','FERN','ALOE','IRIS','MINT','ROSE'], view:glasshouse, object:botany },
  { sign:'NIGHT OBSERVATORY', subtitle:'ATLAS OF THE NORTHERN SKY', wall:'#69719a', shade:'#2b354f', trim:'#293c59', floor:'#83708b', ink:'#252e4e', light:'#ead5a5', sky:'#202a54', colors:['#dbac66','#92aacd','#b093bd','#71a5a7'], labels:['MARS','RIGEL','VEGA','IO','LYRA','LUNA'], view:observatory, object:instrument },
  { sign:'CORAL AQUARIUM', subtitle:'THE LIVING REEF', wall:'#489d9f', shade:'#194b63', trim:'#195167', floor:'#658d91', ink:'#173d54', light:'#b8ead7', sky:'#226f92', colors:['#f58c80','#edbb70','#7fcdac','#a992ca'], labels:['FAN','KELP','REEF','COVE','TIDE','POLYP'], view:aquarium, object:coral },
  { sign:'WIZARD APOTHECARY', subtitle:'DRAUGHTS • ELIXIRS • TONICS', wall:'#9a769f', shade:'#45324e', trim:'#583c57', floor:'#a47776', ink:'#442c49', light:'#f7d29c', sky:'#3c3159', colors:['#d98a8b','#dbb269','#8bb88d','#b88fd0'], labels:['ASH','DEW','HEX','MIST','ROOT','MOON'], view:apothecary, object:potion },
  { sign:'ALPINE BAKERY', subtitle:'OVEN FRESH IN THE HIGH VALLEY', wall:'#e7b995', shade:'#985951', trim:'#8e5745', floor:'#c89469', ink:'#643b3a', light:'#fff0c3', sky:'#91b8bd', colors:['#d99751','#f4c278','#c77550','#df9b78'], labels:['RYE','OAT','BUN','ROLL','SEED','LOAF'], view:bakery, object:pastry },
];

const slots = [
  [59,111,'color',30], [521,111,'missing',30], [293,106,'detail',28],
  [124,213,'resized',30], [457,247,'lettering',27], [290,258,'color',39],
  [58,353,'extra',32], [167,389,'moved',39], [290,390,'detail',34],
  [411,389,'missing',32], [520,354,'resized',32],
];

export function collectionDifferences() {
  return slots.map(([x,y,kind,radius])=>({x,y,kind,radius}));
}

function plaque(p,x,y,w,h,label,fill,ink,size) {
  p.rect(x-w/2,y,w,h,fill,ink,4);
  p.rect(x-w/2+3,y+3,w-6,h-6,null,'#fff2ca67',2);
  for(const dx of [-1,1]) p.oval(x+dx*(w/2-7),y+h/2,1.5,1.5,ink,null);
  p.type(label,x,y+h/2+size*.34,size,ink);
}

function bough(p,x,y,s,fill) {
  p.c.save(); p.c.translate(x,y); p.c.scale(s,s);
  p.curve([0,25],[[2,4,-3,-17,7,-36]],null,fill,2.5);
  for(let i=0;i<8;i++) {
    const yy=15-i*6, dx=i%2?12:-13;
    p.curve([0,yy],[[dx*.4,yy-13,dx,yy-13,dx,yy-8],[dx,yy-2,dx*.4,yy+2,0,yy]],fill,null);
  }
  p.c.restore();
}

function glasshouse(p,t,changed) {
  for(let i=0;i<15;i++) bough(p,221+i*10,156+i%3*15,1.2+i%4*.2,['#5c9d7b','#83ac7e','#367767'][i%3]);
  for(const x of [241,340]) p.path([[x,66],[x,192]],null,'#e1dfad9a',3);
  p.path([[217,132],[363,132]],null,'#e1dfad9a',3);
  const wings=changed(2)?'#ea9b82':'#f7d674';
  for(const dx of [-1,1]) {
    p.oval(293+dx*7,103,8,6,wings,t.ink);
    p.oval(293+dx*5,111,5,4,wings,t.ink);
  }
  p.path([[293,99],[293,114]],null,t.ink,2);
}

function observatory(p,t,changed) {
  for(let i=0;i<50;i++) {
    const x=219+i*47%143, y=68+(i*31+i*i*7)%118;
    p.oval(x,y,i%6===0?1.8:.8,i%6===0?1.8:.8,'#ebddbb',null);
  }
  const constellation=[[229,143],[250,119],[266,130],[284,153],[312,143],[335,160],[351,141]];
  p.path(constellation,null,'#93b4da',1);
  for(const [x,y] of constellation) star(p,x,y,3,'#e9d8a8');
  lightPool(p,293,105,46,36,'#b8c0ff57');
  p.oval(293,105,15,15,'#f4d9a6',null);
  if(!changed(2)) p.oval(300,99,13,13,t.sky,null);
}

function fish(p,x,y,s,fill,spots) {
  p.c.save(); p.c.translate(x,y); p.c.scale(s,s);
  p.path([[-13,0],[-25,-10],[-25,10]],fill);
  p.oval(0,0,17,9,fill);
  p.oval(10,-2,2,2,'#172f44',null);
  for(let i=0;i<spots;i++) p.path([[-9+i*5,-6],[-6+i*5,5]],null,'#ffe8aa',1.6);
  p.c.restore();
}

function aquarium(p,t,changed) {
  for(let i=0;i<9;i++) p.path([[220+i*17,67],[229+i*17,67],[206+i*19,190]],'#c9f8e622',null);
  for(let i=0;i<22;i++) {
    const x=222+i*31%137, y=71+i*47%116;
    p.oval(x,y,2+i%3,2+i%3,null,'#b1eedb88');
  }
  for(let i=0;i<10;i++) bough(p,222+i*15,182,.5+i%4*.16,t.colors[i%4]);
  fish(p,251,146,.62,t.colors[3],2);
  fish(p,337,127,-.68,t.colors[2],3);
  fish(p,293,106,1,t.colors[0],changed(2)?0:3);
}

function apothecary(p,t,changed) {
  lightPool(p,293,122,80,67,'#d4a8eb76');
  p.oval(293,122,54,48,null,'#ac84b6');
  p.oval(293,122,46,40,null,'#ac84b6');
  for(let i=0;i<13;i++) {
    const angle=i*Math.PI*2/13;
    star(p,293+Math.cos(angle)*53,122+Math.sin(angle)*48,3,t.light);
  }
  p.path([[293,82],[330,142],[254,142],[293,82]],null,'#e1b5d4',1);
  star(p,293,106,13,changed(2)?'#c6bcff':t.light,changed(2)?6:4);
  lantern(p,293,169,.55);
}

function bakery(p,t,changed) {
  p.path([[215,160],[249,102],[267,124],[293,92],[333,143],[354,115],[366,149],[366,193],[215,193]],'#748b9b');
  p.path([[235,126],[249,102],[264,124],[252,120],[247,126],[245,118]],'#fff0d2',null);
  p.path([[272,119],[293,92],[318,126],[300,116],[296,123],[289,114],[283,120]],'#fff0d2',null);
  p.path([[215,166],[260,145],[301,158],[331,148],[366,161],[366,193],[215,193]],'#749373');
  for(let i=0;i<9;i++) {
    const x=220+i*17,y=155+i*13%24;
    p.path([[x-6,y+14],[x,y],[x+6,y+14]],'#476e5f',null);
  }
  p.path([[285,112],[293,104],[301,112],[301,122],[285,122]],'#9c5845');
  p.rect(290,113,6,9,changed(2)?'#799ca8':'#f5d293',null);
}

function botany(p,fill,detail,i) {
  plant(p,0,0,1,fill,detail?'#f2a3ba':'#f2d58b');
  if(i%2===0) bough(p,3,-28,.65,'#52886c');
  p.path([[-11,-8],[10,-8]],null,'#fff1c38c',1.2);
}

function instrument(p,fill,detail,i) {
  p.oval(0,1,23,4,'#251c3f66',null);
  p.rect(-16,-6,32,7,fill,undefined,2);
  p.path([[-7,-6],[0,-22],[7,-6]],fill);
  if(i%3===0) {
    p.path([[-20,-18],[15,-41],[22,-32],[-15,-11]],fill);
    p.oval(20,-37,5,7,'#a7d8d3');
    p.path([[-12,-17],[13,-34]],null,'#fff3c3',1.7);
    if(detail) p.path([[-6,-26],[0,-17],[5,-22],[0,-31]],null,'#fff3c3',2);
  } else {
    p.oval(0,-29,18,17,fill);
    p.oval(0,-29,13,12,'#2f4464');
    for(let j=0;j<(detail?8:4);j++) {
      const a=j*Math.PI/4;
      p.oval(Math.cos(a)*9,-29+Math.sin(a)*9,1,1,'#ffe4a6',null);
    }
    p.path([[0,-29],[6,-37]],null,'#ffe4a6',1.8);
  }
}

function coral(p,fill,detail,i) {
  p.oval(0,0,23,5,'#44677e');
  if(i%3===0) fish(p,1,-23,.83,fill,detail?0:3);
  else {
    for(let j=0;j<5;j++) bough(p,(j-2)*6,-13,.45+j%3*.13,j%2?'#9ed6b4':fill);
    if(detail) p.oval(0,-27,6,6,'#ffe2a3','#7c5482');
  }
  for(let j=0;j<5;j++) p.oval(-16+j*8,-1,3,2,'#a8c0b3',null);
}

function potion(p,fill,detail,i) {
  const w=i%3===0?37:28;
  jar(p,-w/2,-44,w,45,fill,'','#9b6e56');
  p.oval(0,-17,9,9,'#f4d098');
  star(p,0,-17,6,detail?'#8f648b':'#c37855',detail?5:4);
  p.path([[-w/2+3,-33],[w/2-3,-33]],null,'#ffe2bda0',1.2);
}

function pastry(p,fill,detail,i) {
  p.oval(0,0,24,6,'#936351');
  p.oval(0,-15,22,16,fill);
  p.oval(0,-18,19,10,'#f7ce8588',null);
  for(let j=0;j<(detail?5:3);j++) {
    const x=-12+j*(detail?6:11);
    p.curve([x-3,-13],[[x+3,-16,x+4,-21,x+2,-25]],null,'#fff0bf',2.2);
  }
  for(let j=0;j<6;j++) p.oval(-15+j*6,-8+j%2*3,1,1,'#8f5844',null);
}

function foregroundDesign(p,t) {
  if(t.object===coral) {
    for(let i=0;i<36;i++) {
      const x=99+i*67%392, y=366+i*31%60;
      p.oval(x,y,2+i%3,1+i%2,t.colors[i%4]+'85',null);
    }
  } else if(t.object===instrument) {
    p.oval(290,396,95,26,null,'#d4b48165');
    p.oval(290,396,82,22,null,'#d4b48165');
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6;
      star(p,290+Math.cos(a)*92,396+Math.sin(a)*24,3,t.light);
    }
  } else if(t.object===botany) {
    for(let i=0;i<12;i++) bough(p,108+i*33,411,.31,i%2?'#84a583':'#c4c68d');
  } else if(t.object===potion) {
    const glyph=[[211,415],[239,371],[322,371],[369,416],[211,415]];
    p.path(glyph,null,'#d6afd27e',1.4);
    for(const [x,y] of glyph.slice(0,-1)) star(p,x,y,5,t.light);
  } else {
    for(let i=0;i<8;i++) p.path([[116+i*48,365],[91+i*56,426]],null,'#f2bd8788',3);
  }
}

function exhibit(p,t,x,base,i,{scale=1,color=t.colors[i%4],detail=false,label=t.labels[i%6]}={}) {
  p.c.save();
  p.c.translate(x,base); p.c.scale(scale,scale);
  p.oval(0,0,25,5,'#241f2f47',null);
  t.object(p,color,detail,i);
  if(label) plaque(p,0,5,46,15,label,t.light,t.ink,9);
  p.c.restore();
}

export function paintCollection(p,t,changed) {
  p.rect(0,0,580,450,p.gradient(0,375,t.wall,t.shade),null);
  for(let y=12;y<323;y+=30) for(let x=-20;x<580;x+=56) {
    p.rect(x+y%3*12,y,54,28,'#fff1c214','#28233737',3);
  }
  grain(p,0,0,580,330,290);
  lightPool(p,290,134,212,164,'#ffdb9659');
  for(const x of [77,503]) {
    if(t.object===botany) {
      for(let i=0;i<6;i++) bough(p,x-35+i*14,43,.75-i%3*.08,t.colors[(i+2)%4]);
    } else if(t.object===coral) {
      for(let i=0;i<10;i++) p.oval(x-49+i*11,17+i*13%33,3+i%4,3+i%4,null,'#b4e7d1');
    } else if(t.object===instrument) {
      p.path([[x-45,38],[x-22,30],[x+2,37],[x+24,18],[x+46,26]],null,'#bac9e0',1);
      for(let i=0;i<5;i++) star(p,x-45+i*22,[38,30,37,18,26][i],4,t.light);
    } else if(t.object===potion) {
      p.path([[x-44,30],[x+44,30]],null,t.light,1);
      for(let i=-2;i<=2;i++) star(p,x+i*17,30,5+2*(2-Math.abs(i)),t.light);
    } else {
      for(let i=-2;i<=2;i++) {
        const px=x+i*19;
        p.curve([px-5,44],[[px+11,38,px-9,27,px+5,18]],null,t.light,2.4);
      }
    }
  }
  boards(p,313,450,t.floor,t.shade);
  lightPool(p,291,391,250,73,'#ffd99476');

  p.rect(209,59,162,137,t.trim,t.ink,14);
  p.rect(217,65,146,124,p.gradient(64,125,t.sky,t.shade),t.light,8);
  t.view(p,t,changed);
  shelf(p,191,205,170);
  plaque(p,290,13,333,37,t.sign,t.light,t.ink,22);

  for(const left of [17,380]) {
    p.rect(left,60,183,233,t.trim,t.ink,8);
    p.rect(left+5,65,173,222,p.gradient(65,222,t.shade,t.wall),t.light,5);
    grain(p,left+7,68,169,214,85);
    for(const base of [132,235]) shelf(p,base+22,left-3,189);
    for(const x of [left+10,left+173]) for(const y of [72,168,277]) {
      p.oval(x,y,2.3,2.3,t.light,t.ink);
    }
  }
  const shelfXs=[59,124,181,399,457,521];
  shelfXs.forEach((x,i)=>{
    if(i!==5||!changed(1)) exhibit(p,t,x,132,i,{color:i===0&&changed(0)?t.colors[3]:t.colors[i%4]});
    exhibit(p,t,x,235,i+2,{scale:i===1&&changed(3)?.66:1,label:i===4&&changed(4)?'RARE':t.labels[(i+2)%6]});
  });
  p.oval(290,321,81,10,'#251e314c',null);
  p.rect(223,283,134,32,t.trim,t.ink,5);
  plaque(p,290,292,124,16,t.subtitle,t.light,t.ink,6.4);
  p.rect(217,276,146,12,t.floor,t.ink,4);
  lightPool(p,290,243,68,45,'#f9de8c66');
  exhibit(p,t,290,272,3,{scale:1.26,color:changed(5)?t.colors[1]:t.colors[3],label:''});

  p.path([[113,354],[468,354],[520,436],[60,436]],t.trim,t.ink,2);
  p.path([[126,362],[453,362],[492,426],[88,426]],null,t.light,1.5);
  foregroundDesign(p,t);
  for(let i=0;i<23;i++) {
    const x=106+i*16.6;
    p.path([[x,421],[x+4,413],[x+8,421],[x+4,426]],t.floor,null);
  }
  const foreground=[[58,372],[167,406],[290,409],[411,406],[520,372]];
  foreground.forEach(([x,base],i)=>{
    if((i===0&&!changed(6))||(i===3&&changed(9))) return;
    const moved=i===1?(changed(7)?181:153):x;
    exhibit(p,t,moved,base,i+1,{scale:i===4&&changed(10)?.63:1.12,detail:i===2&&changed(8),label:''});
  });
  for(const x of [29,551]) {
    p.oval(x,418,20,7,'#30253266',null);
    p.rect(x-16,395,32,24,t.floor,t.ink,5);
    p.oval(x,395,16,5,t.light,t.ink);
    for(let i=-2;i<=2;i++) p.path([[x+i*5,401],[x+i*4,414]],null,t.trim,1.2);
  }
}
