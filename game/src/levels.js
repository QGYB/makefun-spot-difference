// Paints the original scenes and routes all thirty illustrated pairs.
import { atlas, paintAtlas } from './atlas.js';
import { pen, colors, star, plant, jar, book, shelf, boards, lantern, tile, fruit, grain, lightPool, steam } from './scene-art.js';
import { collections, paintCollection, collectionDifferences } from './collections.js';
import { expeditions, paintExpedition } from './expedition.js';

const cream = '#f0ce9a';
const gold = '#efbc70';
const red = '#cf7259';
const teal = '#568c80';
const plum = '#896176';
const green = '#829366';

function arch(p,x,y,w,h,top,bottom) {
  const rise = w*.47;
  const shape = (dx,dy,fill,line) => p.curve([x-dx,y+h+dy],[
    [x-dx,y+h,x-dx,y+rise,x-dx,y+rise],
    [x-dx,y-dy,x+w+dx,y-dy,x+w+dx,y+rise],
    [x+w+dx,y+rise,x+w+dx,y+h,x+w+dx,y+h+dy],
  ],fill,line,2);
  shape(7,7,'#54383e','#382c32');
  shape(0,0,p.gradient(y,h,top,bottom),'#e5ab76');
}

function kitchen(p, changed) {
  p.rect(0,0,580,450,p.gradient(0,430,'#efbd91','#9b6251'),null);
  for (let y=0;y<330;y+=30) for(let x=0;x<580;x+=34) tile(p,x,y,34,30,['#e5ae85','#edbf97','#d8a480'][(x/34+y/15)%3]);
  grain(p,0,0,580,235,180);
  arch(p,207,25,164,162,'#769489','#e5b17a');
  p.path([[210,145],[239,108],[264,132],[300,89],[367,145],[367,185],[210,185]],'#91a075');
  p.oval(324,78,17,17,gold,null);
  p.path([[289,40],[289,187]],null,'#68483e',5);
  p.path([[208,112],[370,112]],null,'#68483e',5);
  shelf(p,187,191,195);
  plant(p,235,187,.68,red);
  plant(p,344,187,.72,teal,'#efa78b');
  for (let row=0;row<2;row++) {
    const y=103+row*91;
    shelf(p,y,15,158);
    for(let i=0;i<4;i++) {
      const h=35+(i*13+row*8)%27;
      jar(p,23+i*36,y-h,30,h,row===0&&i===1&&changed(0)?teal:colors[(i+row)%6],['TEA','FIG','SALT','RYE'][i]);
    }
  }
  p.path([[411,58],[558,58]],null,'#6f4c42',5);
  for (let i=0;i<4;i++) {
    const x=430+i*37, y=96+i%2*21;
    if (i===2 && changed(1)) continue;
    p.path([[x,59],[x,y]],null,'#845444',5);
    p.oval(x,y+13,12,17,i%2?gold:red);
    p.oval(x,y+13,7,11,i%2?'#dc955b':'#b6604f','#a7644e');
    p.path([[x-4,y+8],[x-4,y+16]],null,'#ffdc9c',1);
  }
  p.rect(404,166,155,46,'#8b5b4f',undefined,5);
  p.type('SAFFRON',482,195,19,cream);
  boards(p,246,450,'#d4a073','#956251');
  p.rect(0,240,580,17,'#865745');
  p.rect(0,257,580,9,'#5d403b');
  grain(p,0,240,580,17,30);
  for (let i=0;i<5;i++) {
    p.rect(i*113+13,354,104,83,i%2?'#ba795d':'#a76c58',undefined,5);
    p.rect(i*113+23,365,84,61,null,'#774b45',3);
    p.rect(i*113+28,381,74,40,p.gradient(381,40,'#d49369','#9d6251'),'#dfa37b',3);
    grain(p,i*113+29,382,72,38,20);
    p.oval(i*113+65,373,9,3,gold);
  }
  p.oval(114,282,85,15,'#51332b56',null);
  p.oval(111,261,64,27,'#e6af73');
  p.oval(111,253,58,17,'#ad6b50');
  for(let i=0;i<7;i++) fruit(p,72+i*13,246+i%2*7,i%2?gold:red);
  const cupX=changed(2)?218:187;
  p.oval(cupX+23,290,10,11,null,'#65473e');
  p.rect(cupX,277,25,26,teal,undefined,5);
  p.oval(cupX+12,277,12,4,'#67453c');
  p.oval(330,299,65,19,'#5c3b325a',null);
  p.rect(289,259,85,44,'#edce9c',undefined,12);
  p.oval(331,257,32,14,changed(3)?plum:teal);
  p.oval(331,244,8,5,gold);
  p.path([[371,272],[400,255],[394,279],[371,290]],cream);
  p.rect(427,269,105,55,cream,undefined,5);
  for (let i=0;i<(changed(4)?3:6);i++) p.path([[439+i*14,273],[439+i*14,319]],null,red,4);
  p.oval(548,307,11,19,green);
  p.oval(263,325,24,6,'#553d3877',null);
  p.oval(263,321,20,5,cream);
  p.path([[251,319],[256,309],[273,313],[278,319]],'#e8ad69');
  p.path([[258,314],[261,311],[266,315]],null,'#f9d69d');
  jar(p,4,284,27,42,'#749185','OIL',gold);
}

function market(p,changed) {
  p.rect(0,0,580,450,p.gradient(0,450,'#f1c69e','#927053'),null);
  grain(p,0,0,580,228,140);
  p.oval(487,57,28,28,'#fae4a9',null);
  for (let i=0;i<11;i++) {
    const x=i*55, y=98+(i*31)%61;
    p.path([[x,y],[x+28,y-31],[x+56,y],[x+56,235],[x,235]],i%2?'#c78874':'#d89b7b');
    p.rect(x+15,y+19,17,29,'#8c6566',undefined,5);
    p.path([[x+4,y-2],[x+28,y-28],[x+49,y-4]],null,'#f0b191',1.5);
    p.path([[x+23,y+23],[x+23,y+45]],null,'#d6a08a',1);
  }
  for(const [x,y] of [[88,25],[119,19],[483,19],[513,32]]) {
    p.curve([x-8,y],[[x-5,y-4,x-2,y-3,x,y+1],[x+2,y-3,x+5,y-4,x+8,y]],null,'#805c62',1.6);
  }
  boards(p,243,450,'#bf9876','#866955');
  for(let row=0;row<7;row++) for(let col=0;col<14;col++) {
    const x=col*46-(row%2)*22,y=355+row*15;
    p.rect(x+2,y,42,12,(col+row)%3?'#dea9782b':'#68473f35','#66453e50',4);
    p.path([[x+8,y+3],[x+28,y+3]],null,'#f8c89640',1);
  }
  p.rect(26,74,12,313,'#80584e'); p.rect(542,74,12,313,'#80584e');
  for (let i=0;i<12;i++) {
    const x=19+i*45, fill=i===9&&changed(0)?teal:i%2?cream:red;
    p.path([[x+12,28],[x+57,28],[x+45,93],[x,93]],fill);
    p.oval(x+22,92,22,10,fill);
    p.curve([x+2,93],[[x+12,105,x+32,105,x+43,93],[x+32,99,x+12,99,x+2,93]],'#653b4142',null);
    p.path([[x+16,33],[x+6,85]],null,'#ffe3ba82',1.3);
  }
  for(let i=0;i<8;i++) {
    const x=42+i*69;
    if(x>=204&&x<=367) continue;
    p.path([[x,111],[x+26,119],[x+11,141]],colors[i%6]);
  }
  p.rect(190,106,200,43,'#51343688',null,7);
  p.rect(190,100,200,43,'#663e39','#e4ae78',6);
  p.rect(196,105,188,33,null,'#a97556',4);
  p.type('SUNDAY MARKET',290,128,19,'#fff0c6');
  plant(p,66,232,1.25,plum,'#e99689');
  plant(p,120,224,1.15,teal,gold);
  if (!changed(1)) plant(p,183,232,1.05,red,'#f8ca9e');
  for(let i=0;i<5;i++) jar(p,238+i*50,186-i%2*14,36,52+i%2*14,colors[(i+1)%6],['JAM','HONEY','PEAR','PLUM','FIG'][i]);
  lantern(p,520,166,.85,changed(2)?'#c1d492':gold);
  shelf(p,237,22,536);
  for(let i=0;i<4;i++) {
    const x=44+i*128, y=271+(i%2)*11;
    p.path([[x,y],[x+107,y],[x+100,y+64],[x+8,y+64]],'#9b654e');
    for (let row=0;row<3;row++) for(let j=0;j<6;j++) {
      const fruitColor=i===2&&changed(3)?gold:[red,green,plum,gold][i];
      fruit(p,x+15+j*15+row%2*3,y+4+row*12,fruitColor,7);
    }
    p.rect(x+4,y+38,99,12,'#cb9266');
    p.rect(x+7,y+51,93,11,'#c6875c');
    grain(p,x+8,y+39,90,22,20);
    for(const dx of [13,94]) for(const dy of [43,56]) p.oval(x+dx,y+dy,1.5,1.1,'#6c4940',null);
    p.rect(x+23,y+42,62,18,cream,undefined,2);
    p.type(['PEACH  4','PEAR  3','PLUM  5','LEMON  2'][i],x+54,y+54,9);
  }
  const basketX=changed(4)?165:126;
  p.oval(basketX,392,24,24,null,'#5f423b');
  p.path([[basketX-28,390],[basketX+28,390],[basketX+20,418],[basketX-20,418]],'#b67d57');
  for(let i=0;i<4;i++) p.path([[basketX-20,396+i*5],[basketX+20,396+i*5]],null,cream);
  p.oval(424,405,61,14,'#78564966',null);
  for (let i=0;i<(changed(5)?4:3);i++) plant(p,382+i*31,402+i%2*9,.67,colors[i],cream);
  p.oval(276,432,47,7,'#52383b72',null);
  p.curve([247,395],[[249,412,249,423,261,430],[275,434,290,433,301,429],[308,418,309,407,310,395]],'#9a624b','#583d3d',2);
  p.oval(278,396,32,9,'#cb966a');
  for(const y of [408,421]) p.curve([252,y],[[268,y+6,293,y+6,305,y]],null,'#edb981',2);
  for(let i=0;i<5;i++) fruit(p,257+i*10,393+i%2*3,colors[i],5);
  plant(p,548,433,.65,plum,gold);
}

function sailboat(p,x,y,s,fill,bands=2) {
  p.c.save(); p.c.translate(x,y); p.c.scale(s,s);
  p.path([[-59,5],[65,5],[45,26],[-42,26]],'#8d514d');
  p.path([[-49,14],[55,14]],null,'#e7b17d',3);
  p.path([[0,8],[0,-86]],null,'#533e46',3);
  p.path([[-4,-76],[-4,-2],[-48,-2]],fill);
  p.path([[5,-59],[53,-2],[5,-2]],cream);
  for(let i=0;i<bands;i++) p.path([[-16-i*5,-27+i*8],[-4,-27+i*8]],null,'#8b584e',2);
  p.path([[0,-86],[23,-78],[0,-71]],red);
  p.c.restore();
}

function harbor(p,changed) {
  p.rect(0,0,580,450,p.gradient(0,245,'#6d6177','#eeaa88'),null);
  p.oval(372,100,44,44,'#f5c18d',null);
  lightPool(p,372,100,92,80,'#ffcf9360');
  for(let i=0;i<19;i++) {
    const x=(i*107+28)%570, y=18+(i*43)%109;
    p.oval(x,y,9+i%4*4,1.7,'#f8c49c88',null);
  }
  p.path([[0,183],[66,121],[106,142],[180,116],[228,148],[302,133],[375,171],[450,123],[580,166],[580,231],[0,231]],'#76717a');
  for(let i=0;i<45;i++) {
    const x=i*71%575, y=176+i*17%15;
    p.path([[x-5,y+3],[x,y],[x+6,y+3]],null,'#e8b79655',1);
  }
  p.rect(0,194,580,256,p.gradient(194,256,'#718c8b','#3b5960'),null);
  lightPool(p,372,251,81,77,'#ffbb826b');
  for(let i=0;i<83;i++) {
    const x=(i*137+11)%577, y=197+(i*31)%243;
    p.path([[x,y],[x+9+i%8*4,y]],null,i%3?'#aac4ae7c':'#f9ba9677',1.4);
  }
  for(let i=0;i<7;i++) {
    const x=12+i*40,y=149-i%3*14;
    p.rect(x,y,34,194-y,colors[(i+2)%6]);
    p.path([[x-4,y],[x+16,y-15],[x+38,y]],'#614653');
    for(let j=0;j<2;j++) p.rect(x+6+j*13,y+10,7,10,cream,undefined,1);
  }
  p.rect(318,110,22,83,cream);
  p.rect(315,127,28,15,changed(0)?teal:red);
  p.rect(313,100,32,18,gold,undefined,3);
  p.path([[309,101],[329,84],[349,101]],'#7b494b');
  if (!changed(1)) p.curve([460,96],[[467,88,472,93,477,98],[483,90,488,91,493,95]],null,'#51444d',2.5);
  sailboat(p,101,252,.67,teal,changed(2)?0:2);
  sailboat(p,281,284,1.06,changed(3)?plum:gold);
  sailboat(p,473,236,.76,red);
  p.path([[0,342],[166,322],[580,364],[580,450],[0,450]],'#ad765b');
  grain(p,0,367,580,83,145);
  for(let i=0;i<8;i++) {
    const y=350+i*14;
    p.path([[0,y],[170,y-18],[580,y+15]],null,'#755148',2);
  }
  for(let i=0;i<7;i++) {
    const x=32+i*84, y=341+Math.abs(i-2)*7;
    p.rect(x,y-32,13,45,'#8c594e',undefined,3);
    p.oval(x+6,y-31,7,4,cream);
    if(i<6) p.curve([x+5,y-18],[[x+28,y+6,x+60,y+8,x+89,y-15]],null,'#d8ab79',3);
  }
  lantern(p,57,396,changed(4)?.72:1.13);
  p.rect(123,373,85,54,'#c18a60',undefined,4);
  grain(p,126,375,78,48,22);
  for(let i=0;i<3;i++) p.path([[126,384+i*12],[205,384+i*12]],null,'#805647');
  const netX=changed(5)?341:306;
  for(let i=0;i<5;i++) p.oval(netX,404,28-i*4,12-i*1.7,null,'#e4bd8b');
  if(changed(6)) star(p,498,415,15,gold,5);
  jar(p,530,386,28,37,teal,'',cream);
  p.oval(410,431,39,7,'#50363d70',null);
  for(let i=0;i<5;i++) p.oval(410,422-i*2,34-i*4,7-i*.7,null,i%2?'#edc491':'#68473f');
  p.path([[416,413],[423,402],[437,405]],null,'#edc491',2);
}

function bookcase(p,x,w,changed,side) {
  p.rect(x-4,34,w+12,340,'#30253167',null,9);
  p.rect(x,30,w,334,'#583e45',undefined,6);
  p.rect(x+8,39,w-16,315,p.gradient(35,320,'#402d39','#705049'));
  for(let row=0;row<4;row++) {
    const base=108+row*80;
    for(let i=0;i<7;i++) {
      const bx=x+13+i*22;
      if (side===0&&row===0&&(i===2||i===3)) {
        if(i===2) {
          const gx=bx+19,gy=base-31;
          p.oval(gx,gy,17,17,'#768a8b');
          p.oval(gx,gy,7,17,null,'#d2b481');
          p.path([[gx-16,gy],[gx+16,gy]],null,'#d2b481');
          p.curve([gx+13,gy-16],[[gx+31,gy+4,gx+10,gy+26,gx-12,gy+15]],null,'#d4a36f',2);
          p.rect(gx-3,gy+18,6,11,'#b8825d');
          p.rect(gx-12,base-5,24,5,'#bc8c64',undefined,2);
        }
        continue;
      }
      if (side===1&&row===1&&(i===1||i===2)) {
        if(i===1) for(let roll=0;roll<3;roll++) {
          const sy=base-29+roll*8,sx=bx+roll*2;
          p.rect(sx,sy,36,9,roll%2?'#c69c76':cream,undefined,4);
          p.oval(sx+33,sy+4,3,3,'#96735f');
          p.rect(sx+10,sy,4,9,plum,null);
        }
        continue;
      }
      if (side===0&&row===3&&i===1) {
        p.path([[bx-2,base-8],[bx-4,base-27],[bx+5,base-36],[bx+13,base-24],[bx+18,base-31],[bx+24,base-20],[bx+20,base-8]],'#ad839d');
        p.path([[bx+5,base-35],[bx+7,base-11],[bx+13,base-24],[bx+15,base-11],[bx+18,base-30]],null,'#e2b3b3');
        p.oval(bx+9,base-5,14,4,'#c69a68');
        continue;
      }
      if (side===0&&row===2&&i===5) {
        if(!changed(3)) jar(p,bx,base-31,22,31,teal,'','#c49268');
        continue;
      }
      const changedBook=side===1&&row===2&&i===4&&changed(5);
      book(p,bx,base,15+i%3*2,28+(i*19+row*13+side*7)%29,changedBook?'#d7b575':colors[(i+row+side*2)%6],1+(i+row)%3);
    }
    shelf(p,base,x+5,w-10);
  }
  p.rect(x+3,34,6,323,'#b57e5a',undefined,2);
  p.rect(x+w-9,34,6,323,'#b57e5a',undefined,2);
  for(let i=0;i<5;i++) star(p,x+20+i*34,24,i%2?3:5,'#e7b47c');
}

function library(p,changed) {
  p.rect(0,0,580,450,p.gradient(0,420,'#916879','#68474f'),null);
  for(let row=0;row<12;row++) for(let col=0;col<6;col++) {
    p.rect(151+col*52-row%2*26,2+row*29,50,26,['#b984792d','#452e472b','#d2a08434'][(row*7+col)%3],'#533b5177',2);
  }
  p.rect(180,277,220,53,'#754e57','#ba8a74',3);
  grain(p,166,3,250,277,146);
  for(let x=188;x<390;x+=39) p.rect(x,282,34,42,null,'#9e7065',2);
  boards(p,342,450,'#aa765f','#69494a');
  lightPool(p,211,376,95,52,'#ffd19365');
  lightPool(p,389,373,119,66,'#ffba786b');
  bookcase(p,5,181,changed,0); bookcase(p,394,181,changed,1);
  arch(p,212,39,156,224,'#343b59','#8a737e');
  for(let i=0;i<36;i++) {
    const x=223+(i*47)%132, y=84+(i*31+i*i*7)%143;
    if(i%4===0) star(p,x,y,4,'#f2d49b'); else p.oval(x,y,1,1,'#ffe3ad',null);
  }
  lightPool(p,282,103,54,51,'#f9cc7d74');
  p.oval(282,103,24,24,'#f6ce83',null);
  if (!changed(0)) p.oval(293,94,21,21,'#45455f',null);
  p.path([[214,231],[245,198],[263,215],[297,181],[325,211],[345,195],[366,229],[366,261],[214,261]],'#56596b');
  for(let i=0;i<9;i++) {
    const x=218+i*16,y=229+i*7%14+i%3*4;
    p.path([[x,y],[x+8,y-9-i%4*3],[x+15,y],[x+15,260],[x,260]],'#343d53','#414557',1);
    p.rect(x+6,y+3,3,5,i%2?'#b47f6c':'#e1b47a',null,1);
  }
  p.path([[289,162],[289,262]],null,'#6d5058',4);
  p.path([[211,222],[370,222]],null,'#6d5058',4);
  shelf(p,263,202,177);
  lightPool(p,196,94,70,73,'#ffc16e65');
  lightPool(p,383,101,71,78,'#ffc16e76');
  p.path([[196,0],[196,76]],null,'#4d3741',2);
  p.path([[383,0],[383,83]],null,'#4d3741',2);
  lantern(p,196,94,1.02,gold,changed(1)?0:2);
  lantern(p,383,101,.92);
  p.oval(286,415,124,28,'#5a3945');
  for(const [rx,ry,fill] of [[119,26,'#af6d69'],[114,23,'#673f57'],[107,20,'#b98472'],[101,17,'#824a65']]) p.oval(286,414,rx,ry,fill,'#e3aa7b');
  for(let i=0;i<9;i++) {
    const x=198+i*22;
    p.path([[x-9,414],[x,405],[x+9,414],[x,423]],'#a96070','#e5a97a',1);
    star(p,x,414,4,cream);
  }
  for(let i=0;i<13;i++) p.path([[171+i,410+i%4],[161+i,410+i%4]],null,'#deac88',1);
  p.path([[222,348],[240,348],[230,416],[217,416]],'#8f5a52');
  p.path([[346,348],[361,348],[369,416],[354,416]],'#8f5a52');
  p.oval(291,339,99,23,'#c68865');
  p.path([[194,341],[388,341],[375,356],[206,356]],'#9c634f');
  p.oval(291,336,97,21,'#d3a078');
  grain(p,229,326,127,19,31);
  p.oval(361,344,17,4,'#70474770',null);
  p.oval(371,338,6,4,null,'#6e4943');
  p.curve([350,333],[[351,347,366,347,368,333]],'#cf876f');
  p.oval(359,333,9,3,'#744b43');
  lightPool(p,334,296,22,25,'#ffd58670');
  p.rect(330,300,8,13,'#e2b487','#9c705c',2);
  p.oval(334,294,2.4,4.2,'#ffdb8e',null);
  for(const x of [256,268]) p.oval(x,352,5,2.8,null,'#674647');
  p.path([[261,352],[263,352]],null,'#674647',1.2);
  p.path([[246,327],[267,321],[291,330],[313,321],[338,329],[334,346],[291,350],[251,344]],changed(4)?'#d6a56e':cream);
  p.path([[291,330],[291,349]],null,'#8d5f50');
  for(let i=0;i<3;i++) {
    p.path([[254,328+i*4],[281,334+i*4]],null,'#ad775e',1);
    p.path([[300,334+i*4],[328,328+i*4]],null,'#ad775e',1);
  }
  const vialX=changed(2)?241:215;
  jar(p,vialX,290,22,38,plum,'',gold);
  plant(p,365,332,.7,teal,cream);
  p.oval(465,405,54,8,'#53374788',null);
  p.curve([421,400],[[409,393,407,382,420,383],[430,383,420,396,440,393]],null,'#dc966a',8);
  p.oval(458,391,27,15,'#d5936c');
  p.oval(482,386,15,13,'#d5936c');
  p.path([[470,381],[473,366],[481,377],[490,368],[496,383]],'#d5936c');
  for(let i=0;i<(changed(6)?1:3);i++) p.path([[441+i*5,382],[443+i*5,389]],null,'#965e50',2);
  p.oval(487,386,2,1.5,'#533b40',null);
  p.curve([475,385],[[477,388,480,388,482,384]],null,'#67474a',1.5);
  for(let i=0;i<3;i++) p.path([[489+i*2,389],[496+i*2,391+i]],null,'#935e52',.8);
  p.oval(96,407,56,15,'#4b383e66',null);
  p.rect(58,372,76,38,'#8f6657',undefined,5);
  p.rect(63,376,66,10,'#b48a67');
  if(changed(7)) star(p,96,396,12,cream,5);
  for(let i=0;i<3;i++) {
    const x=145+i*3,y=429-i*7;
    p.rect(x,y,38,7,colors[i+2],undefined,2);
    p.path([[x+5,y+3],[x+31,y+3]],null,'#f6d3a2',1.5);
  }
  p.oval(531,427,29,8,'#50364277',null);
  p.oval(523,424,16,6,'#986a82'); p.oval(546,420,16,6,'#986a82');
  p.oval(518,423,7,3,'#d29e88'); p.oval(541,419,7,3,'#d29e88');
  p.rect(267,276,45,28,'#593d49','#daa174',4);
  p.oval(289,290,10,10,'#ddad82');
  p.path([[289,284],[289,290],[294,293]],null,'#755150',1.5);
}

function robot(p,x,y,s,fill,eyes=2) {
  p.c.save(); p.c.translate(x,y); p.c.scale(s,s);
  p.path([[-13,-31],[-23,-16],[-20,-8]],null,'#74514b',5);
  p.path([[13,-31],[23,-16],[20,-8]],null,'#74514b',5);
  p.rect(-14,-40,28,31,fill,undefined,4);
  p.rect(-17,-62,34,23,fill,undefined,5);
  p.path([[0,-63],[0,-73]],null,'#5e4246',2);
  p.oval(0,-73,4,4,gold);
  for(let eye=0;eye<eyes;eye++) p.oval(eyes===1?0:-7+eye*14,-51,3,3,cream);
  p.rect(-8,-32,16,7,cream,undefined,2);
  p.rect(-15,-9,12,8,'#704e51',undefined,2);
  p.rect(3,-9,12,8,'#704e51',undefined,2);
  p.c.restore();
}

function workshop(p,changed) {
  p.rect(0,0,580,450,p.gradient(0,420,'#dab28e','#9c7368'),null);
  for(let y=20;y<315;y+=22) for(let x=14;x<580;x+=22) p.oval(x,y,1.65,1.65,'#8e6760',null);
  grain(p,0,0,580,282,160);
  arch(p,225,34,130,155,'#718e8e','#edbb86');
  for(let i=0;i<7;i++) p.oval(239+i*15,111+i%2*16,8,4,'#f4d0a4',null);
  p.path([[226,175],[254,146],[271,159],[307,136],[354,172],[354,188],[226,188]],'#869082',null);
  for(let i=0;i<7;i++) {
    const x=229+i*18,y=173+i%2*6;
    p.path([[x,y],[x+7,y-9],[x+15,y],[x+15,188],[x,188]],i%2?'#c89172':'#9c766e','#735f61',1);
    p.rect(x+5,y+2,4,5,'#f3ce92',null);
  }
  p.path([[290,49],[290,190]],null,'#8c6256',4);
  shelf(p,190,214,151);
  for(const x of [27,401]) for(const y of [31,136]) {
    p.rect(x-12,y-4,172,82,'#986e6948','#845d56',5);
    p.rect(x-7,y+1,162,73,null,'#f2c39790',4);
  }
  for(let row=0;row<2;row++) {
    const y=116+row*105;
    shelf(p,y,17,173); shelf(p,y,390,173);
    for(let i=0;i<3;i++) {
      robot(p,48+i*53,y,.73+i%2*.11,row===0&&i===0&&changed(0)?teal:colors[(row+i)%6],row===1&&i===2&&changed(1)?1:2);
      const x=414+i*52;
      if (!(row===0&&i===2&&changed(2))) {
        const w=row===1&&i===1&&changed(3)?13:19;
        p.rect(x-w,y-30,w*2,27,colors[(i+row+2)%6],undefined,3);
        star(p,x,y-17,8,cream,i%2?5:4);
      }
    }
  }
  for(let i=0;i<8;i++) {
    const x=175+i*32,y=230+i%3*10;
    p.path([[x,213],[x,y+23]],null,'#77514c',4);
    p.oval(x,y+18,5,12,colors[i%6]);
  }
  boards(p,288,450,'#d9a277','#90635b');
  p.rect(0,292,580,11,'#a87155');
  p.oval(103,360,70,12,'#704d4c55',null);
  for(let i=0;i<4;i++) {
    const x=51+i*34;
    p.rect(x-14,328,29,20,i===1&&changed(4)?plum:colors[i],undefined,4);
    p.oval(x-7,350,5,5,'#62464c'); p.oval(x+8,350,5,5,'#62464c');
  }
  p.rect(146,314,19,18,green,undefined,3);
  p.oval(270,356,52,12,'#704d4c55',null);
  robot(p,changed(5)?290:257,347,1.15,teal);
  for(let i=0;i<4;i++) {
    p.oval(319+i*12,349+i%2*8,5,5,gold);
    p.path([[316+i*12,349+i%2*8],[322+i*12,349+i%2*8]],null,'#8c5951');
  }
  p.rect(390,312,141,49,'#b47c61',undefined,5);
  for(let i=0;i<(changed(6)?5:7);i++) p.rect(398+i*18,320,14,31,colors[i%6],undefined,3);
  p.oval(102,423,57,10,'#704d4c55',null);
  for(let i=0;i<5;i++) p.oval(101,415-i*7,28-i*4,8,colors[i]);
  p.rect(175,388,169,40,'#c89370',undefined,5);
  p.rect(180,393,159,30,'#805a55',undefined,3);
  p.type(changed(7)?'MOON TOYS':'STAR TOYS',260,415,15,cream);
  p.oval(460,413,37,21,cream);
  p.oval(481,396,16,14,gold);
  p.path([[493,396],[510,401],[493,405]],red);
  p.oval(485,394,2,2,'#583e45',null);
  if(changed(8)) star(p,451,412,12,teal,5);
  for(let i=0;i<3;i++) {
    const x=202+i*22,y=369+i%2*5;
    star(p,x,y,9,colors[i+1],8); p.oval(x,y,3,3,'#82584e');
  }
  p.rect(520,385,37,35,'#a57763',undefined,4);
  p.rect(523,391,31,8,'#e1bb8c',undefined,2);
  p.path([[530,386],[527,371],[545,371],[550,385]],null,'#674b4d',2);
  lightPool(p,366,401,48,48,'#fbd49859');
}

const scenes = [kitchen, market, harbor, library, workshop];
const difference = (x,y,kind,radius=35) => ({ x,y,kind,radius });
export const differences = [
  [difference(74,79,'color'),difference(504,111,'missing'),difference(214,288,'moved',43),difference(331,254,'color'),difference(475,297,'detail')],
  [difference(439,63,'color'),difference(182,202,'missing'),difference(520,165,'color'),difference(353,293,'color',47),difference(146,399,'moved',44),difference(460,389,'extra',40)],
  [difference(328,135,'color'),difference(476,95,'missing'),difference(88,238,'detail'),difference(254,251,'color'),difference(57,396,'resized'),difference(324,403,'moved',44),difference(498,415,'extra')],
  [difference(282,103,'detail'),difference(196,94,'detail'),difference(236,306,'moved',40),difference(139,250,'missing'),difference(291,336,'color',40),difference(505,245,'color'),difference(450,385,'detail'),difference(96,396,'extra')],
  [difference(48,79,'color'),difference(154,184,'detail'),difference(518,102,'missing'),difference(466,205,'resized'),difference(85,338,'color'),difference(274,303,'moved',43),difference(506,335,'missing'),difference(260,408,'detail'),difference(451,412,'extra')],
  ...collections.map(collectionDifferences),
  ...expeditions.map(scene=>scene.spots),
  ...atlas.map(scene=>scene.spots),
].map((items,level)=>items.map((item,index)=>({...item,id:`${level+1}-${index+1}`})));

export function paintScene(context, level, twin) {
  context.lineJoin = 'round';
  context.lineCap = 'round';
  const p=pen(context), changed=index => twin && index>=0;
  if(level<scenes.length) scenes[level](p,changed);
  else if(level<scenes.length+collections.length) paintCollection(p,collections[level-scenes.length],changed);
  else {
    const index=level-scenes.length-collections.length;
    if(index<expeditions.length) paintExpedition(p,expeditions[index],changed);
    else paintAtlas(p,atlas[index-expeditions.length],changed);
  }
}

export function paintSceneLife(p,level,phase) {
  if(level===3) {
    steam(p,359,330,phase);
    lightPool(p,383,101,19,18,`rgba(255,222,145,${.12+.07*Math.sin(phase*5)})`);
  }
  if(level===1) lightPool(p,520,166,14,12,`rgba(255,218,145,${.09+.04*Math.sin(phase*4)})`);
  if(level===2) for(let i=0;i<5;i++) {
    const x=361+(i*39)%63,y=213+i*17;
    p.oval(x+Math.sin(phase*1.8+i)*4,y,7+i,1,'#ffe0a477',null);
  }
}
