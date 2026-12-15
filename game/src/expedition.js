// Ten locations. Each prop carries its own position, artwork and change rule.
import {grain, lightPool, star, plant, lantern, jar} from './scene-art.js';

const ink='#302539', cream='#ffefbf', red='#ee5950', mint='#6af1cf', gold='#ffbe42';
const blue='#52bfff',pink='#ff58a6',green='#58b858';

// Local coordinates keep both variants inside the same clickable circle.
export function drawProp(p,{x,y,art,kind,color},changed) {
  if((kind==='missing'&&changed)||(kind==='extra'&&!changed)) return;
  const fill=changed&&kind==='color'?(color===red||color===pink?mint:red):color;
  const detail=kind==='detail'&&changed;
  const scale=kind==='resized'&&changed?.55:kind==='moved'?.8:1;
  p.c.save();
  p.c.translate(x+(kind==='moved'?(changed?11:-11):0),y);
  p.c.scale(scale,scale);
  if(typeof art==='function') art(p,fill,detail);
  else switch(art) {
    case 'alien':
      for(const [j,row] of ['010000010','001111100','011111110','110101011','111111111','101111101','100101001','011000110'].entries())
        for(let i=0;i<9;i++) if(row[i]==='1') p.rect(i*4.6-20.7,j*4.6-18,4.7,4.7,fill,null);
      if(detail) p.rect(-7,-4,15,5,ink,null);
      break;
    case 'stick':
      p.oval(0,12,16,5,ink);p.rect(-3,-5,6,17,cream);p.oval(0,-9,11,11,fill);p.oval(-4,-12,4,3,cream,null);break;
    case 'flag':
      p.rect(-17,-18,4,36,ink);p.path([[-13,-17],[19,-17],[11,-5],[19,7],[-13,7]],fill);
      star(p,0,-5,8,cream,detail?6:4);break;
    case 'sun':
      for(let i=0;i<10;i++) {
        const a=i*.628;
        p.path([[Math.cos(a)*16,Math.sin(a)*16],[Math.cos(a)*22,Math.sin(a)*22]],null,fill,3);
      }
      p.oval(0,0,13,13,fill);p.oval(-4,-4,5,4,cream,null);break;
    case 'gem':
      p.path([[-20,-6],[-10,-15],[10,-15],[20,-6],[0,18]],fill);
      p.path([[-20,-6],[20,-6],[0,18],[8,-6],[0,-15],[-8,-6],[0,18]],null,ink,1.4);
      p.path([[-16,-7],[-9,-13],[-3,-13],[-8,-7]],cream,null);break;
    case 'crown':
      p.path([[-16,13],[-20,-12],[-9,-3],[0,-18],[9,-3],[20,-12],[16,13]],fill);
      p.rect(-16,9,32,6,fill);p.oval(0,2,5,5,detail?mint:red);break;
    case 'cup':
      p.oval(0,16,13,4,fill);p.rect(-3,-1,6,17,fill);
      p.curve([-15,-17],[[-15,10,15,10,15,-17]],fill);
      p.oval(0,-16,15,4,'#af2c49',ink);star(p,0,-7,5,cream);break;
    case 'jar':
      jar(p,-14,-19,28,37,fill,detail?'III':'I',gold);break;
    case 'gift':
      for(const d of [-1,1]) p.oval(d*7,-12,7,6,cream);
      p.rect(-16,-9,32,25,fill,ink,3);p.rect(-18,-10,36,7,fill);p.rect(-4,-10,8,26,cream);break;
    case 'candy':
      for(const d of [-1,1]) p.path([[d*6,0],[d*21,-10],[d*21,10]],cream);
      p.oval(0,0,13,13,fill);p.path([[-7,8],[3,-10],[8,-7],[-2,11]],cream,null);break;
    case 'shell':
      for(let j=-2;j<=2;j++) {
        p.c.save();p.c.rotate(j*.47);
        p.oval(0,-5,7,15,fill);p.c.restore();
      }
      p.oval(0,10,8,6,cream);break;
    case 'flower':
      for(let i=0;i<6;i++) p.oval(Math.cos(i*Math.PI/3)*12,Math.sin(i*Math.PI/3)*12,8,8,fill);
      p.oval(0,0,8,8,gold);break;
    case 'fish':
      p.path([[-7,0],[-21,-12],[-21,12]],fill);
      p.oval(3,0,17,12,fill);p.oval(12,-3,3,3,ink);
      if(detail) for(const dx of [-6,1]) p.rect(dx,-8,4,16,cream,null);break;
    case 'clock':
      p.oval(0,0,22,22,fill);p.oval(0,0,18,18,cream);
      for(let j=0;j<12;j++) p.oval(Math.cos(j*.524)*15,Math.sin(j*.524)*15,1.3,1.3,ink,null);
      p.path([[0,-12],[0,0],[detail?-10:10,4]],null,ink,3);break;
    case 'snow':
      p.oval(0,7,14,13,'#faffff');p.oval(0,-9,10,10,'#faffff');
      p.rect(-12,-3,24,6,fill);p.oval(-3,-11,2,2,ink,null);
      p.path([[0,-10],[14,-7],[0,-6]],'#f28422');p.oval(0,10,2,2,ink);break;
    case 'star': star(p,0,0,22,fill,detail?8:5);p.oval(0,0,4,4,cream,null);break;
    default:
      p.rect(-21,-14,42,28,ink,cream,5);
      p.type(changed?art.split('/')[1]:art.split('/')[0],0,6,16,fill);
  }
  p.c.restore();
}

export function paintExpedition(p,t,changed) {
  p.rect(0,0,580,450,p.gradient(0,304,t.sky,t.horizon),null);
  p.rect(0,300,580,150,p.gradient(300,150,t.floor,t.horizon),null);
  grain(p,0,0,580,450,380);
  lightPool(p,320,123,278,222,'#ffecb44d');
  t.draw(p,t);
  const [y,...names]=t.labels;
  for(let i=0;i<names.length;i++) {
    const w=560/names.length,x=10+i*w;
    p.rect(x,y,w-4,21,ink,t.accent,5);
    p.oval(x+6,y+10,2,2,t.accent,null);
    p.type(names[i],x+w/2,y+15,12,cream);
  }
  t.spots.forEach((spot,i)=>drawProp(p,spot,changed(i)));
}

export const expeditions=[
  location(arcade,'#130c3d','#512883','#171437',mint,[359,'P1','P2','BONUS','CREDIT','LEVEL','SCORE','P3','P4'],[
    [67,35,'alien','color',pink],[492,35,'star','missing',gold],[455,92,'2X/3X','lettering'],
    [105,216,'alien','resized',gold],[289,216,'alien','color',pink],[473,216,'alien','moved'],
    [66,280,'stick','missing',red],[250,280,'stick','color',gold],[434,280,'stick','resized',blue],
    [172,403,'gem','extra',pink],[288,405,'crown','detail',gold],[409,404,'gem','moved'],[527,404,'cup','missing',gold]
  ]),
  location(desert,'#f5764d','#ffe4a3','#d98649','#6de4d7',[317,'SILK','TEA','DATES','SALT','FIGS','SPICE','GOLD'],[
    [88,72,'sun','missing',gold],[337,119,'flag','color',red],[494,56,'star','extra',cream],
    [169,156,'flag','resized'],[403,183,'IV/VI','lettering',cream],[97,248,'gem','color'],
    [260,248,'star','detail',gold],[420,248,'gem','missing',gold],[542,276,'jar','extra',red],
    [61,385,'jar','resized'],[195,388,'cup','moved',gold],[329,388,'jar','detail',red],[479,387,'gift','color']
  ]),
  location(cove,'#3fb8dc','#ffe5a0','#ffbf5c',gold,[314,'RUM','SALT','PEARL','MAPS','COIN','GEMS','ROPE'],[
    [63,46,'sun','resized'],[208,93,'flag','missing',red],[310,74,'flag','color',ink],[472,53,'star','extra',cream],
    [167,197,'gem','extra',red],[303,170,'star','detail',red],[403,161,'VII/II','lettering',cream],
    [101,271,'fish','moved',red],[491,261,'fish','color',mint],[93,383,'gem','color',mint],
    [202,373,'shell','resized',pink],[316,387,'cup','missing'],[435,383,'crown','detail']
  ]),
  location(winter,'#283d84','#f4acac','#cde9ff','#ffd889',[364,'COCOA','SLEDS','TOYS','PINE','CIDER','SKATES','BELLS'],[
    [52,59,'star','extra'],[170,101,'star','resized'],[288,94,'star','color'],[502,92,'clock','detail'],
    [116,180,'NO/NE','lettering'],[387,167,'flag','missing',red],[289,226,'gift','color',red],
    [165,308,'snow','moved',red],[407,308,'snow','missing',blue],[54,409,'gift','resized',green],
    [203,412,'gift','color',red],[324,410,'snow','extra',green],[480,414,'gift','moved',pink]
  ]),
  location(temple,'#c2da65','#186856','#244b32','#ffce4e',[321,'EAST','JADE','RAIN','SUN','MOON','FIRE','WEST'],[
    [64,48,'flower','color',pink],[178,87,'sun','extra'],[414,79,'flag','missing',red],[524,47,'flower','resized',cream],
    [291,104,'IX/XI','lettering'],[105,196,'gem','missing',mint],[290,171,'crown','detail'],
    [475,249,'flower','color',red],[223,267,'jar','moved',mint],[41,370,'star','extra'],
    [181,394,'jar','detail',red],[333,375,'gem','resized',mint],[497,389,'cup','moved']
  ]),
  location(station,'#77a1a3','#ffdaa2','#98614b','#ffc469',[306,'LOCAL','NORTH','MAIL','EXPRESS','SOUTH','DINER','SLEEPER'],[
    [79,59,'clock','detail'],[182,90,'flag','color',red],[504,74,'sun','missing'],
    [104,175,'1A/2B','lettering'],[260,149,'flag','extra',mint],[384,125,'star','resized'],
    [512,202,'star','color'],[171,244,'gem','extra',mint],[331,263,'clock','resized'],
    [108,390,'gift','missing',blue],[280,390,'star','detail'],[452,390,'gift','color',red],[541,366,'jar','moved',green]
  ]),
  location(party,'#9246a3','#ff9679','#783454','#ffcd66',[357,'LIME','FIZZ','PEACH','MINT','ICE','ROSE','BERRY'],[
    [38,61,'star','resized'],[189,109,'flag','missing',red],[337,107,'star','extra',cream],[495,124,'flower','color',pink],
    [109,205,'HI/HO','lettering'],[291,178,'crown','detail'],[414,218,'flower','moved',mint],
    [150,278,'cup','color',mint],[298,278,'candy','missing',pink],[430,276,'cup','resized'],
    [146,406,'gift','extra',mint],[264,408,'gift','moved',red],[414,407,'flower','color',cream]
  ]),
  location(bell,'#0789a2','#072047','#163254','#7cf9eb',[339,'AIR','DEPTH','LIGHT','SONAR','OXYGEN','VALVE','PUMP'],[
    [67,48,'fish','moved',gold],[190,95,'fish','color',pink],[418,108,'fish','detail',gold],[519,55,'star','extra',cream],
    [94,169,'shell','missing',pink],[289,141,'08/09','lettering'],[220,227,'fish','resized',pink],[357,227,'fish','color'],
    [501,273,'fish','missing',gold],[63,398,'gem','extra'],[191,395,'shell','resized',gold],[312,396,'star','detail',red],[489,398,'jar','moved']
  ]),
  location(candy,'#ff91ae','#ffe7ab','#69cfcc','#fff3bb',[309,'MELON','COLA','BERRY','LEMON','MINT','PLUM','PEAR'],[
    [93,35,'candy','missing',red],[479,34,'candy','color',pink],[220,92,'01/10','lettering'],
    [68,169,'jar','detail',mint],[294,164,'star','resized',red],[495,174,'candy','moved',green],
    [167,215,'candy','extra',pink],[345,246,'gem','color',blue],[444,247,'jar','missing',gold],
    [52,366,'gift','resized',pink],[197,367,'candy','color',mint],[341,369,'candy','extra',gold],[512,369,'gift','moved',mint]
  ]),
  location(hall,'#372043','#8b594a','#604133',gold,[325,'DUKE','EARL','QUEEN','KING','LORD','PAGE','BARD'],[
    [99,57,'flag','color',red],[209,90,'star','extra'],[378,93,'flag','resized',blue],[484,57,'flag','missing',red],
    [93,171,'gem','color',mint],[289,190,'crown','detail'],[485,170,'IV/VI','lettering'],
    [125,282,'cup','missing'],[300,276,'gem','resized',mint],[446,290,'cup','extra'],
    [79,388,'jar','detail',red],[276,397,'crown','moved'],[494,385,'jar','color',green]
  ])
];
function location(draw,sky,horizon,floor,accent,labels,items) {
  const spots=items.map(([x,y,art,kind,color=accent])=>({x,y,art,kind,color,radius:kind==='moved'?34:29}));
  return {draw,sky,horizon,floor,accent,labels,spots};
}

function badge(p,x,y,w,title,color,fill=ink,size=22) {
  p.rect(x-w/2+2,y-16,w,40,'#24132b66',null,10);
  p.rect(x-w/2,y-20,w,40,fill,color,9);
  p.rect(x-w/2+4,y-16,w-8,32,null,color+'88',6);
  for(const d of [-1,1]) star(p,x+d*(w/2-14),y,5,color);
  p.type(title,x,y+size*.34,size,color);
}

function stringLights(p,y,color,drop=48) {
  for(let side=0;side<2;side++) {
    const x=side*290;
    p.curve([x,y],[[x+90,y+drop*1.33,x+200,y+drop*1.33,x+290,y]],null,ink,3);
    for(let i=0;i<10;i++) {
      const t=(i+.5)/10,xx=x+290*t,yy=y+drop*4*t*(1-t);
      p.rect(xx-3,yy,6,8,ink);
      lightPool(p,xx,yy+10,19,19,'#ffdb7777');
      p.oval(xx,yy+10,5,7,[cream,color,gold][i%3]);
      p.oval(xx-1,yy+8,2,2,'white',null);
    }
  }
}

function landscape(p,colors,base) {
  colors.forEach((color,j)=>{
    const y=base+j*38;
    for(let i=-1;i<6;i++) {
      const x=i*121+j*43,h=44+(i+3)*37%75;
      p.path([[x-105,y+67],[x,y-h],[x+130,y+67]],color,null);
      p.path([[x,y-h],[x+130,y+67],[x+33,y+67]],'#3920362b',null);
    }
  });
}

function palm(p,x,y,s,leaf) {
  p.c.save();p.c.translate(x,y);p.c.scale(s,s);
  p.curve([-12,0],[[-10,-60,24,-109,4,-160],[39,-125,9,-47,13,0]],'#af633b');
  for(let i=0;i<10;i++) p.path([[i-8,-i*12],[i+11,-i*12-5]],null,'#693b32',3);
  p.c.translate(6,-151);
  for(let i=0;i<8;i++) {
    p.c.rotate(Math.PI/4);
    p.curve([0,0],[[24,-28,67,-26,88,7],[56,-1,38,21,0,0]],i%2?leaf:'#24775a');
    p.path([[4,0],[49,-5],[79,4]],null,'#accc66',2);
    for(let j=0;j<4;j++) p.path([[19+j*12,-3],[27+j*12,7-j]],null,'#174c42',1);
  }
  for(const dx of [-9,5,16]) p.oval(dx,7+dx%6,8,9,'#a46034');
  p.c.restore();
}

function arcade(p,t) {
  for(let x=0;x<580;x+=29) p.path([[x,0],[x,310]],null,'#b668ff39');
  for(let y=0;y<310;y+=21) p.path([[0,y],[580,y]],null,'#ff75e539');
  for(let i=0;i<7;i++) {
    const x=8+i*82;
    p.rect(x,71,72,42,ink,t.accent,5);
    if(i!==5) p.type(['GO!','PIXEL','COIN','PLAY','RUSH','','GO!'][i],x+36,98,16,i%2?mint:gold);
  }
  lightPool(p,290,40,260,55,'#fa329dcc');
  for(let i=0;i<16;i++) {
    const x=148+i*19;
    p.path([[x,0],[x-8,11],[x,22]],null,i%2?mint:pink,2);
  }
  badge(p,290,36,276,'NEON ARCADE',mint,'#421657',26);
  for(let i=-8;i<=8;i++) p.path([[290+i*24,294],[290+i*85,450]],null,'#da67fb',1);
  for(let i=0;i<7;i++) p.path([[0,300+i*i*4],[580,300+i*i*4]],null,'#5aadee',1);
  for(let i=0;i<3;i++) {
    const x=21+i*184,a=[mint,'#ff629f',gold][i];
    p.oval(x+84,361,92,13,'#180e3688',null);
    p.rect(x,119,168,237,p.gradient(120,230,'#6028a5','#251343'),ink,12);
    p.rect(x+7,126,154,218,null,a,9);
    p.rect(x+14,133,140,32,ink,a,6);
    p.type(['COSMIC','MEOW!','TURBO'][i],x+84,156,21,a);
    p.rect(x+14,171,140,92,'#100e33','#130f27',11);
    lightPool(p,x+84,215,72,51,a+'66');
    for(let k=0;k<19;k++) p.rect(x+19,178+k*4,130,1,a+'25',null);
    for(const side of [-1,1]) {
      const xx=x+84+side*46;
      for(let k=0;k<3;k++) {
        const yy=197+k*18;
        if(i===0) star(p,xx,yy,5+k,a);
        else if(i===1) {
          for(const dx of [-3,3]) p.oval(xx+dx,yy-2,4,4,a,null);
          p.path([[xx-7,yy],[xx,yy+7],[xx+7,yy]],a,null);
        } else p.path([[xx-6,yy+3],[xx,yy-4],[xx+6,yy+3]],null,a,3);
      }
    }
    for(let j=0;j<42;j++) p.rect(x+20+j*53%126,177+j*37%78,2,2,'#d5daff',null);
    for(let j=0;j<5;j++) {
      p.rect(x+21+j*26,248,21,6,a,null);
      p.rect(x+21+j*26,181,14,4,'#e484ef',null);
    }
    p.path([[x+8,267],[x+160,267],[x+174,300],[x-6,300]],'#453078',a,2);
    p.rect(x-5,300,178,9,a);
    for(let j=0;j<3;j++) p.oval(x+99+j*21,285,8,5,[red,mint,gold][j]);
    p.rect(x+61,313,46,28,ink,a,3);
    p.rect(x+73,320,22,5,gold,null);
    p.type('25¢',x+84,337,11,cream);
    for(const dx of [22,119]) for(let j=0;j<4;j++) p.rect(x+dx,317+j*6,25,3,ink,null);
  }
  for(let i=0;i<5;i++) {
    const x=52+i*119;
    p.oval(x,429,36,7,'#120f37aa',null);
    p.rect(x-7,398,14,30,'#92b8df');
    p.oval(x,426,24,5,'#6870ae');
    p.oval(x,398,34,12,'#5a287a');
    p.oval(x,392,34,11,i%2?'#ed578e':'#7a60de');
  }
}

function desert(p,t) {
  p.oval(424,107,61,61,'#fff4b2',null);
  landscape(p,['#e79856','#b95c40'],194);
  for(let i=0;i<7;i++) {
    const x=147+i*44,y=157+i*31%35;
    p.rect(x,y,46,70,'#f2c178');
    p.oval(x+23,y,22,19,'#459c99');
    for(let j=0;j<3;j++) p.rect(x+5+j*13,y+24,7,15,'#713834');
  }
  p.curve([0,214],[[177,184,352,275,580,214],[580,270,580,313,580,326],[333,318,0,307,0,214]],'#f6bd62',null);
  for(const [x,s] of [[42,.87],[524,1.08]]) palm(p,x,251,s,'#70943e');
  for(const x of [98,260,420]) {
    p.oval(x,308,71,9,'#803f3044',null);
    for(const dx of [-34,-21,23,34]) p.path([[x+dx,258],[x+dx-5,304],[x+dx+3,304],[x+dx+10,254]],'#a5502c');
    p.curve([x-46,251],[[x-33,189,x+1,246,x+24,229],[x+54,228,x+31,166,x+66,185],[x+89,200,x+59,195,x+59,202],[x+46,246,x+55,297,x-38,267]],'#c57838');
    p.oval(x+64,189,2,2,ink);
    p.rect(x-26,231,51,34,'#ae2d38',ink,4);
    for(let j=0;j<5;j++) p.path([[x-24+j*10,261],[x-19+j*10,274],[x-14+j*10,261]],gold);
  }
  for(let i=0;i<18;i++) p.path([[i*34,0],[i*34+34,0],[i*34+14,33+i%3*6]],i%2?'#b43239':cream);
  badge(p,286,57,240,'SILK ROAD',cream,'#943e30');
  p.path([[82,354],[484,354],[557,436],[20,436]],'#b33139');
  for(let i=0;i<22;i++) star(p,49+i*23,425,7,t.accent);
}

function cove(p,t) {
  landscape(p,['#75b6ad','#438b7d'],199);
  p.rect(0,209,580,122,p.gradient(209,122,'#007e92','#69ead2'),null);
  for(let i=0;i<90;i++) p.oval(i*71%580,214+i*29%115,5+i%16,1,'#faffde99',null);
  p.oval(304,292,162,14,'#126a77aa',null);
  for(const [x,y,w] of [[207,109,75],[302,62,95],[403,114,64]]) {
    p.rect(x-4,y-17,8,253-y,'#884627');
    for(let i=0;i<2;i++) {
      const yy=y+34+i*53;
      p.curve([x-w/2,yy],[[x-w/2+14,yy+13,x-w/2+3,yy+33,x-w/2-11,yy+43],[x-11,yy+37,x+29,yy+57,x+w/2,yy+40],[x+w/2+12,yy+19,x+w/2+4,yy+12,x+w/2,yy]],cream);
      p.rect(x-w/2-5,yy-3,w+10,5,'#a66936');
    }
  }
  p.path([[135,227],[237,238],[385,235],[465,211],[418,281],[203,289]],'#8f442a');
  for(let j=0;j<3;j++) p.path([[156+j*13,239+j*15],[224,248+j*15],[411,245+j*15],[450-j*11,228+j*15]],null,'#ec9948',3);
  for(let j=0;j<9;j++) p.oval(206+j*26,261,8,8,ink,gold);
  p.path([[0,239],[108,323],[436,335],[580,269],[580,450],[0,450]],'#ffd588',null);
  palm(p,43,310,1.22,'#79b542');palm(p,545,288,.94,'#85b942');
  badge(p,300,30,220,'PIRATE COVE',gold,'#542e25');
  for(const x of [25,367]) {
    p.rect(x,344,136,73,'#994926',ink,11);
    for(let j=0;j<4;j++) p.rect(x+2,352+j*15,132,14,'#bd6931');
    for(const dx of [14,105]) p.rect(x+dx,344,16,73,gold);
    p.rect(x+51,367,35,30,'#ffda6e',ink,5);
  }
  for(let i=0;i<34;i++) p.oval(174+i*71%179,392+i*17%42,9,4,gold,'#af5926');
}

function winter(p,t) {
  landscape(p,['#b8cbe5','#7187b5'],184);
  p.rect(0,265,580,185,'#eaf9ff',null);
  for(let i=0;i<5;i++) {
    const x=i*120-11,y=150+(i%2)*33;
    p.rect(x,y,119,290-y,['#a84a55','#638cad','#d98959'][i%3]);
    p.path([[x-6,y+8],[x+60,y-80],[x+126,y+8]],'#533957');
    p.path([[x-7,y+9],[x+60,y-82],[x+126,y+9]],null,'#f5fdff',12);
    p.rect(x+44,226,32,64,'#462d49',cream,6);
    for(const dx of [10,83]) for(let j=0;j<2;j++) {
      p.rect(x+dx,205+j*43,26,32,'#ffcf65',cream,2);
      p.path([[x+dx+13,205+j*43],[x+dx+13,237+j*43]],null,ink);
      p.rect(x+dx-3,235+j*43,32,5,'white',null,2);
    }
  }
  for(const [x,y,s] of [[78,348,.72],[288,363,1.32],[496,346,.8]]) {
    p.oval(x,y,70*s,12,'#49598759',null);
    p.rect(x-7,y-44,14,44,'#6c4453');
    for(let j=0;j<4;j++) {
      const yy=y-(23+j*37)*s,w=(69-j*12)*s;
      p.path([[x-w,yy],[x,yy-77*s],[x+w,yy]],'#145350');
      p.path([[x-w,yy],[x,yy-77*s],[x+w,yy]],null,'#d4f6ff',5);
      for(let k=-2;k<=2;k++) p.oval(x+k*w*.31,yy-12,4,5,k%2?red:gold);
    }
  }
  for(let i=0;i<124;i++) p.oval(i*113%580,i*73%350,1+i%3,1+i%3,'#ffffffbd',null);
  stringLights(p,1,red);badge(p,290,45,228,'SNOW SQUARE',cream,'#75344c');
  for(let j=0;j<10;j++) p.oval(10+j*63,422+j*7%19,37,10,'#b5cee5',null);
}

function temple(p,t) {
  for(let j=0;j<50;j++) {
    const x=j*71%580;
    p.rect(x,0,12,302,'#10382855',null);
    for(let k=0;k<5;k++) p.oval(x+k*9,j*47%216+k*8,25,12,['#17634d','#487f39','#085044'][j%3],null);
  }
  for(let j=0;j<9;j++) {
    const w=108+j*39,y=84+j*27;
    p.rect(290-w/2,y,w,29,'#73804b',ink,4);
    for(let k=0;k<Math.floor(w/36);k++) p.rect(292-w/2+k*36,y+2,34,24,'#a89c59','#525a35',3);
    p.rect(286-w/2,y-3,w+8,7,'#cee279');
    p.rect(246-j*6,y,88+j*12,26,'#b2995c');
    for(let k=0;k<3;k++) p.rect(246-j*6,y+k*9,88+j*12,4,'#786840',null);
  }
  p.rect(215,84,150,118,'#c3a054',ink,8);
  p.rect(245,121,90,82,'#10372b',ink,32);
  for(const x of [105,475]) {
    p.rect(x-34,138,68,187,'#597551');
    for(let j=0;j<4;j++) {
      p.rect(x-41,119+j*52,82,51,'#91a458',ink,8);
      p.rect(x-33,126+j*52,66,36,'#56724a',ink,6);
      for(const dx of [-17,17]) p.oval(x+dx,144+j*52,10,10,gold);
    }
    palm(p,x-48,270,1.24,'#7da638');
  }
  badge(p,290,46,226,'JADE TEMPLE',gold,'#154534');
  for(let i=0;i<18;i++) plant(p,i*34,440-i%4*12,1.25,'#665632',i%2?red:gold);
}

function station(p,t) {
  for(let i=0;i<11;i++) {
    const x=i*58;
    p.path([[x,216],[x,72],[290,-84]],null,'#553d35',6);
    p.path([[x+4,216],[x+4,74],[290,-80]],null,'#e5b573',2);
  }
  for(let i=0;i<4;i++) p.rect(0,18+i*42,580,6,'#47312e');
  for(let i=0;i<9;i++) p.oval(416+i*18,88-i*7,28+i*2,19+i,'#fff1d8ba',null);
  p.rect(0,281,580,14,ink);
  p.rect(-10,141,238,124,'#943931',ink,7);
  p.rect(211,105,121,163,'#23534f',ink,7);
  p.rect(200,98,140,14,'#5a2d2a',ink,5);
  for(let i=0;i<6;i++) p.rect(6+i*52,i<4?155:124,41,57,p.gradient(124,88,'#ffefad','#be723a'),ink,9);
  p.rect(327,150,184,107,'#254342',ink,24);
  p.path([[391,150],[387,104],[375,84],[445,84],[433,104],[429,150]],'#393439');
  p.rect(371,81,78,10,'#b87f3f');
  for(let j=0;j<5;j++) p.rect(337+j*35,155,8,96,'#c18b4e');
  p.oval(508,204,33,55,'#655246');
  p.oval(513,204,26,44,'#232e32',gold);
  p.rect(0,242,533,14,'#a7352d');
  for(const x of [38,133,239,331,420,493]) {
    p.oval(x,264,34,34,ink);
    p.oval(x,264,27,27,'#b03e32',gold);
    for(let i=0;i<8;i++) p.path([[x,264],[x+26*Math.sin(i*.785),264+26*Math.cos(i*.785)]],null,ink,3);
    p.oval(x,264,9,9,gold);
  }
  p.rect(229,265,202,8,'#c4905a');
  badge(p,277,47,231,'CENTRAL • 1896',cream,'#214946');
  for(let j=0;j<4;j++) {
    p.rect(0,336+j*31,580,3,'#46292355',null);
    for(let i=0;i<6;i++) p.rect(i*117+j%2*54,336+j*31,2,31,'#46292355',null);
  }
  for(const x of [38,210,385]) {
    p.rect(x+48,347,45,23,null,ink,8);
    p.rect(x,358,140,69,'#a45934',ink,8);
    for(const dx of [15,110]) p.rect(x+dx,358,13,69,'#5a3429');
    p.rect(x+55,381,30,18,gold,ink,4);
  }
}

function party(p,t) {
  p.oval(428,116,60,60,'#ffdc8c',null);
  for(let i=0;i<18;i++) {
    const x=i*34,y=104+i*67%106;
    p.rect(x,y,36,296-y,i%2?'#795184':'#513f72');
    p.rect(x+13,y-16,12,16,'#493456');
    for(let j=0;j<4;j++) for(let k=0;k<3;k++) p.rect(x+5+k*10,y+9+j*21,5,11,(j+k+i)%3?cream:ink,null);
  }
  for(let i=0;i<24;i++) p.rect(i*25,217,5,90,ink);
  p.rect(0,211,580,9,'#8c4d59');
  for(let i=0;i<13;i++) plant(p,i*48,302,1.28,'#cb615a',i%2?'#ff84ac':cream);
  stringLights(p,0,mint,60);
  badge(p,290,38,222,'ROOF PARTY',cream,'#8e355b');
  for(const x of [55,528]) {
    for(let i=0;i<5;i++) {
      const xx=x+(i-2)*19,y=97+(i*47)%59;
      p.path([[xx,y],[x,271]],null,cream,1);
      p.oval(xx,y,18,24,[gold,'#eb4481',mint][i%3]);
      p.oval(xx-6,y-9,4,7,'#ffffff88',null);
    }
  }
  p.rect(86,300,408,125,'#f19791',ink,13);
  for(let i=0;i<13;i++) p.rect(92+i*31,315,14,108,'#fff6c755',null);
  p.oval(290,297,205,37,cream);
  for(let i=0;i<11;i++) p.oval(105+i*37,338,19,15,i%2?cream:'#e54b6e');
  for(let i=0;i<3;i++) {
    const w=115-i*30,y=270-i*34;
    p.rect(290-w/2,y,w,35,'#eb787b',ink,9);
    p.oval(290,y,w/2,10,cream);
    for(let j=0;j<5;j++) p.oval(290+(j-2)*w/6,y+5,5,7,red);
  }
  for(const x of [40,541]) plant(p,x,419,1.5,'#8e3659',gold);
}

function bell(p,t) {
  for(let i=0;i<7;i++) p.path([[i*104,0],[i*104+30,0],[i*104-62,287],[i*104-134,287]],'#95fffb18',null);
  for(let i=0;i<96;i++) {
    const x=i*83%578,y=i*47%337;
    p.oval(x,y,2+i%6,2+i%6,null,'#9cfff775');
  }
  for(const i of [0,2,8,10,11]) {
    const x=i*47+23,y=97+i*59%176;
    p.path([[x-9,y],[x-24,y-9],[x-24,y+9]],'#f38372');
    p.oval(x,y,18,9,i%2?'#ffd353':'#ff725e');
    p.oval(x+10,y-2,2,2,ink);
    p.path([[x-3,y-7],[x-6,y+6]],null,cream,3);
  }
  p.rect(282,0,16,119,'#785133');
  p.oval(290,122,25,36,null,gold);
  p.curve([157,325],[[174,218,142,110,290,110],[438,110,406,218,423,325]],p.gradient(110,211,'#ffd877','#a85225'));
  for(const y of [160,282,312]) p.rect(y===160?193:151,y,y===160?194:278,17,'#da8740',ink,6);
  for(let i=0;i<13;i++) p.oval(164+i*21,320,5,5,gold);
  for(const x of [220,357]) {
    p.oval(x,228,51,51,'#80562e');
    p.oval(x,228,40,40,'#123553',cream);
    for(let j=0;j<10;j++) p.oval(x+46*Math.cos(j*.628),228+46*Math.sin(j*.628),3,3,gold);
    p.path([[x-28,232],[x+4,199],[x+15,202],[x-24,245]],'#65cbd678',null);
  }
  badge(p,290,44,244,'ABYSS • 800 M',mint,'#102d49');
  for(let i=0;i<22;i++) {
    const x=i*28,h=22+i*49%86;
    for(let k=-1;k<=1;k++) p.curve([x,429],[[x+21*k,403,x-22,433-h,x+17*k,428-h]],null,['#ed6468','#42c29e','#985ccb'][i%3],7);
    p.oval(x,434,20,10,'#386371');
  }
}

function candy(p,t) {
  for(let i=-3;i<16;i++) p.path([[i*45,0],[i*45+19,0],[i*45+158,311],[i*45+139,311]],'#fff6d778',null);
  for(const x of [15,425]) {
    for(let j=0;j<3;j++) {
      const y=111+j*78;
      p.rect(x,y,140,10,'#bd5967',ink,4);
      for(let k=0;k<4;k++) {
        if((x===15&&j===1&&k===1)||(x===425&&((j===2&&k===0)||(j===1&&(k===1||k===2))))) continue;
        jar(p,x+4+34*k,y-50+k%2*8,30,50-k%2*8,[mint,gold,'#ee688b','#c59aeb'][(j+k)%4],['A','B','C','D'][k],cream);
      }
    }
  }
  p.rect(184,102,212,202,'#bc365e',ink,31);
  p.rect(199,94,182,183,'#7ccdd1',ink,54);
  for(let j=0;j<8;j++) for(let k=0;k<7;k++) {
    const x=220+k*23+j%2*5,y=246-j*17;
    if(j===7&&(k===0||k===6)) continue;
    p.oval(x,y,12,12,['#fc778d',gold,mint,'#cb84ed',cream][(j*3+k)%5]);
    p.oval(x-4,y-4,4,3,'#ffffffa0',null);
  }
  p.rect(181,79,218,24,'#ff657d',ink,11);
  p.rect(175,263,230,45,'#e84362',ink,10);
  for(let i=0;i<10;i++) p.oval(190+i*22,284,6,6,cream);
  badge(p,290,39,239,'SUGAR WORKS',cream,'#a02652');
  p.rect(0,350,580,63,'#553258',ink,10);
  for(let i=0;i<13;i++) {
    const x=i*46+14;
    p.oval(x,382,23,23,'#aa789a');
    p.oval(x,382,15,15,'#63345f');
    star(p,x,382,9,cream,6);
  }
  for(let i=0;i<6;i++) {
    const x=i*99+11;
    p.rect(x,395,73,43,i%2?'#70d6ba':'#f9818f',ink,6);
    p.rect(x+31,395,11,43,cream);
  }
}

function hall(p,t) {
  for(let j=0;j<12;j++) for(let k=-1;k<10;k++) p.rect(k*65+j%2*32,j*26,64,25,'#72546455','#39263988',4);
  for(const x of [95,290,485]) {
    p.curve([x-55,239],[[x-55,131,x-67,104,x,53],[x+67,104,x+55,131,x+55,239]],'#4865a3',gold,4);
    for(let j=-1;j<=1;j++) for(let k=0;k<3;k++) {
      const xx=x+j*33,y=126+k*43;
      p.path([[xx,y-21],[xx+16,y],[xx,y+21],[xx-16,y]],(k+j)%2?'#b84252':'#edab54',ink);
    }
    p.rect(x-58,235,116,8,gold);
  }
  p.path([[234,294],[346,294],[493,450],[87,450]],'#972342',gold,5);
  for(const x of [24,176,404,556]) {
    p.rect(x-17,0,34,304,'#c38c66');
    p.rect(x-11,0,7,297,'#ffcf9377',null);
    for(const y of [12,76,268,289]) p.rect(x-23,y,46,15,'#9a6153',ink,3);
    lantern(p,x,166,1.25);
  }
  p.rect(224,133,132,175,'#8a233f',gold,6);
  p.rect(235,144,110,149,null,'#d99844',6);
  for(let j=0;j<6;j++) for(let k=0;k<5;k++) star(p,246+k*22,158+j*23,4,gold);
  for(const x of [205,347]) {
    p.rect(x,239,28,84,'#89532c',gold,5);
    p.oval(x+14,237,16,16,gold);
  }
  p.rect(222,272,142,31,'#d93f50',gold,6);
  badge(p,290,37,227,'ROYAL HALL',gold,'#621938');
  for(const x of [0,380]) {
    p.rect(x,360,200,77,'#78412c');
    p.rect(x,350,200,18,'#c37b47');
    for(let i=0;i<6;i++) p.path([[x+i*33,369],[x+i*33+16,412],[x+i*33+33,369]],'#93224b',gold);
  }
}
