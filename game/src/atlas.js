// Stops 21–30. The scenery is painted once per panel, before any targets.
import { grain, lightPool, star, fruit, lantern, jar } from './scene-art.js';
import { drawProp } from './expedition.js';

const ink='#282039', milk='#fff4cf', gold='#ffbf38', rose='#ff789d', red='#ee5950',
  jade='#34d6ab', blue='#51bafa', violet='#a271ff', leaf='#82bc4b';

function local(p,x,y,s,draw) {
  p.c.save(); p.c.translate(x,y); p.c.scale(s,s); draw(); p.c.restore();
}
function plaque(p,x,y,w,title,fill,trim=gold,size=19) {
  p.rect(x-w/2+2,y-15,w,38,'#190f2866',null,9);
  p.rect(x-w/2,y-19,w,38,fill,trim,9);
  p.rect(x-w/2+4,y-15,w-8,30,null,trim+'99',6);
  for(const d of [-1,1]) star(p,x+d*(w/2-15),y,7,trim);
  p.type(title,x,y+size*.34,size,milk);
}
function blossom(p,x,y,r,color) {
  for(let i=0;i<5;i++) p.oval(x+r*Math.sin(1.257*i),y+r*Math.cos(1.257*i),r*.83,r*.83,color,null);
  p.oval(x,y,r*.52,r*.52,gold,null);
}
function night(p,color) {
  for(let i=0;i<125;i++) {
    const x=(i*137+18)%580,y=(i*i*3+i*61)%275;
    if(i%8) p.oval(x,y,1+i%3*.4,1+i%3*.4,color,null);
    else star(p,x,y,5,color);
  }
}
function hills(p,y,colors) {
  colors.forEach((color,i)=>{
    const points=[[0,360]];
    for(let x=0;x<=600;x+=20) points.push([x,y+32*i+Math.sin(x/61+i*4)*25+Math.cos(x/33)*9]);
    p.path([...points,[600,360]],color,null);
  });
}
function water(p,y,top,bottom) {
  p.rect(0,y,580,450-y,p.gradient(y,450-y,top,bottom),null);
  for(let i=0;i<158;i++) {
    const x=i*73%580,yy=y+3+i*31%(446-y);
    p.path([[x,yy],[x+6+i%25,yy]],null,[milk+'88',ink+'44',gold+'aa'][i%3],1+i%3);
  }
}
function festoon(p,y,drop,colors,flags=false) {
  let last=[0,y];
  for(let i=1;i<=24;i++) {
    const x=i*580/24,h=y+drop*Math.abs(Math.sin(i*Math.PI/12)),color=colors[i%colors.length];
    p.path([last,[x,h]],null,ink,2);
    if(flags) p.path([last,[x,h],[x-12,h+21]],color);
    else {
      lightPool(p,x,h+7,17,17,color+'aa');
      p.rect(x-3,h,6,5,ink,null); p.oval(x,h+8,4,6,color); p.oval(x-1,h+6,1.5,2,milk,null);
    }
    last=[x,h];
  }
}
function toadstool(p,color,detail) {
  p.oval(0,16,18,4,'#12132966',null);
  p.path([[-6,-4],[-10,15],[10,15],[6,-4]],milk);
  p.curve([-20,0],[[-18,-24,18,-24,20,0],[13,6,-13,6,-20,0]],color);
  for(const x of detail?[0]:[-11,0,11]) p.oval(x,x?-5:-12,3.5,3,milk,null);
  for(const x of [-4,4]) p.oval(x,9,1.5,2,ink,null);
}
function butterfly(p,color,detail) {
  for(const d of [-1,1]) {
    p.path([[0,-4],[6*d,-17]],null,ink);
    p.oval(10*d,7,7,8,color);
    p.curve([0,2],[[24*d,10,26*d,-28,9*d,-13],[4*d,-10,2*d,-6,0,2]],color);
    p.oval(13*d,-7,4,4,detail?ink:milk,null);
    p.oval(10*d,8,2,2,gold,null);
  }
  p.oval(0,0,3,11,ink);
}
function drum(p,color,detail) {
  p.oval(0,12,18,6,color);
  p.rect(-18,-12,36,24,color);
  for(let x=-18;x<18;x+=12) p.path([[x,-10],[x+6,11],[x+12,-10]],null,detail?ink:milk,2.6);
  p.oval(0,-12,18,6,milk); p.oval(0,-12,13,3,gold,null);
}
function paperLamp(p,color,detail) {
  p.rect(-7,-20,14,39,ink);
  p.oval(0,-1,16,17,color);
  for(let y=-10;y<13;y+=5) p.rect(-13,y,26,1,'#77294977',null);
  p.oval(-8,-5,3,7,milk+'99',null);
  if(detail) star(p,1,0,10,ink,5);
}
function apple(p,color,detail) {
  fruit(p,0,3,color,16);
  p.path([[2,-11],[8,-20],[18,-18],[12,-12]],detail?gold:leaf);
  p.oval(-7,-2,3,5,milk+'aa',null);
}
function bottle(p,color,detail) {
  jar(p,-16,-20,32,39,color,'',gold);
  p.rect(-12,-5,24,17,milk,ink,2);
  if(detail) p.oval(0,3,6,6,'#175365');
  else star(p,0,3,8,'#ad252a',5);
}
function balloon(p,color,detail) {
  p.path([[-7,5],[-4,16],[4,16],[7,5]],null,ink);
  p.rect(-5,13,10,7,'#ce8047',ink,2);
  p.curve([-5,9],[[-27,-12,-9,-20,0,-20],[9,-20,27,-12,5,9]],color);
  p.curve([-2,9],[[-10,-7,-5,-19,0,-19],[5,-19,10,-7,2,9]],detail?ink:milk);
}
function planet(p,color,detail) {
  p.oval(0,0,14,14,color);
  p.oval(-4,-6,5,3,milk+'aa',null);
  p.c.rotate(detail?.45:-.45);
  p.curve([-13,-4],[[-44,6,43,7,13,-4]],null,milk,3);
}
function mask(p,color,detail) {
  p.curve([-21,-11],[[-7,-11,-4,-4,0,-5],[4,-4,7,-11,21,-11],[19,12,8,4,0,13],[-8,4,-19,12,-21,-11]],color);
  for(const d of [-1,1]) p.oval(10*d,-1,5,3,ink);
  star(p,0,-6,6,detail?red:milk);
}
function wheel(p,color,detail) {
  p.oval(0,0,20,20,color); p.oval(0,0,16,16,ink);
  for(let i=0;i<(detail?4:8);i++) {
    const a=i*Math.PI/(detail?4:8),x=Math.cos(a)*17,y=Math.sin(a)*17;
    p.path([[-x,-y],[x,y]],null,color,2);
  }
  p.oval(0,0,5,5,milk);
}
function reel(p,color,detail) {
  p.oval(0,0,20,20,color); p.oval(0,0,4,4,milk);
  const n=detail?3:5;
  for(let i=0;i<n;i++) p.oval(12*Math.cos(i*6.283/n),12*Math.sin(i*6.283/n),4,4,ink);
}
function scarab(p,color,detail) {
  p.oval(0,-11,7,7,gold);
  for(const d of [-1,1]) {
    for(let y=-10;y<15;y+=10) p.path([[0,0],[d*18,y],[d*20,y-6]],null,ink,2.5);
    p.oval(d*6,2,6,14,color);
  }
  p.oval(0,-5,10,6,detail?red:gold);
}

function stop(draw,sky,horizon,ground,trim,labels,targets) {
  const spots=targets.map(([x,y,art,kind,color=trim])=>({x,y,art,kind,color,radius:kind==='moved'?34:29}));
  return {draw,sky,horizon,ground,trim,labels:labels.split(' '),spots};
}

export function paintAtlas(p,t,changed) {
  p.rect(0,0,580,450,p.gradient(0,312,t.sky,t.horizon),null);
  p.rect(0,300,580,150,p.gradient(300,150,t.ground,t.sky),null);
  grain(p,0,0,580,450,450);
  lightPool(p,278,134,297,227,'#fff3bc66');
  t.draw(p);
  // Labelled inventory along the near edge of each scene.
  p.rect(0,421,580,29,ink,t.trim);
  t.labels.forEach((text,i)=>{
    const x=5+i*82;
    p.rect(x,425,78,21,t.ground,t.trim,4);
    p.rect(x+2,427,74,17,'#170f2aa8',null,3);
    p.oval(x+7,435,2,2,t.trim,null); p.oval(x+71,435,2,2,t.trim,null);
    p.type(text,x+39,440,12,milk);
  });
  t.spots.forEach((spot,i)=>drawProp(p,spot,changed(i)));
}

function circus(p) {
  for(let i=-6;i<6;i++) {
    const x=290+i*60;
    p.path([[290+i*12,-4],[290+(i+1)*12,-4],[x+60,148],[x,148]],i%2?'#e14549':'#ffddb0');
    p.oval(x+30,145,30,18,i%2?'#c02344':'#fcb46a');
  }
  for(let row=0;row<4;row++) for(let j=0;j<25;j++) {
    const x=j*24+row%2*12,y=200+row*23-22*Math.cos(x/93);
    p.oval(x,y,11,13,[blue,rose,gold,jade][(j+row*3)%4]);
    p.oval(x,y-9,8,8,['#9d5641','#efab71','#ffd8a0'][(row+j)%3]);
    for(const d of [-3,3]) p.oval(x+d,y-10,1,1,ink,null);
  }
  for(const d of [-1,1]) {
    const x=d<0?0:580;
    for(let i=0;i<5;i++) p.curve([x,0],[[x-d*(240-i*29),-20,x-d*92,160,x-d*52,193],[x-d*86,235,x-d*84,300,x,335]],i%2?'#9e123b':'#d52a46');
    p.rect(x-d*33-32,178,64,14,gold,ink,6);
    p.path([[290+d*88,61],[290+d*243,339],[290-d*63,339]],'#fffab344',null);
  }
  p.oval(290,334,325,78,'#bd2048',gold);
  p.oval(290,328,302,67,'#ffb451',milk);
  for(let i=0;i<42;i++) star(p,290+314*Math.cos(i*.15),332+72*Math.sin(i*.15),5,milk);
  festoon(p,4,63,[gold,milk,jade,rose],true);
  festoon(p,30,62,[milk,gold]);
  plaque(p,290,42,215,'BIG TOP','#9a1538',gold,24);
  local(p,290,337,3.4,()=>drum(p,'#268aaa'));
  // Performing lion with a scalloped mane and curled tail.
  p.curve([325,283],[[415,307,399,219,373,248]],null,ink,11);
  p.curve([325,283],[[415,307,399,219,373,248]],null,gold,7);
  p.oval(373,248,9,12,'#a93425');
  p.oval(290,255,49,50,'#f79924'); p.oval(290,267,28,35,'#ffdc8d');
  for(let i=0;i<16;i++) {
    const x=290+60*Math.cos(i*.393),y=188+57*Math.sin(i*.393);
    p.oval(x,y,22,24,i%2?'#b12e1e':'#da4625');
  }
  p.oval(290,188,64,62,'#d94622',null);
  for(const d of [-1,1]) {
    p.oval(290+d*45,151,15,16,gold); p.oval(290+d*45,151,10,10,rose);
    p.oval(290+d*35,295,22,12,gold);
    for(let k=-1;k<2;k++) p.rect(290+d*35+k*9,295,2,10,'#a95822',null);
  }
  p.oval(290,188,53,50,'#ffb635');
  for(const d of [-1,1]) {
    const x=290+d*22;
    p.oval(x,182,6,9,ink); p.oval(x-1,178,2,3,milk,null);
    p.oval(x+d*12,198,9,5,'#f77a48',null);
    p.oval(290+d*12,207,15,13,milk);
    for(let j=-1;j<2;j++) p.path([[x,206+j*4],[x+d*22,205+j*9]],null,ink,1);
    p.path([[290,250],[290+d*26,236],[290+d*26,264]],'#26c3c6');
  }
  p.oval(290,197,10,7,ink); p.oval(290,250,7,7,gold);
  p.path([[266,144],[290,76],[314,144]],'#318ad1');
  for(let j=0;j<3;j++) p.rect(283-j*5,99+j*16,14+j*10,6,milk,null);
  for(const x of [67,513]) local(p,x,361,2.25,()=>drum(p,'#e83a51'));
}

function mushroom(p) {
  night(p,'#fff291');
  hills(p,185,['#614b99','#384776','#146562']);
  for(const x of [12,91,498,568]) {
    p.curve([x-47,291],[[x+26,162,x-42,91,x-27,-8],[x-12,-9,x+5,-9,x+22,-8],[x+15,143,x+5,194,x+55,290]],'#302759');
    for(let j=0;j<5;j++) p.curve([x+j*6-20,0],[[x+j*6-33,109,x+21,183,x+j*9-24,277]],null,'#514072',3);
  }
  for(let i=0;i<55;i++) {
    const x=i*137%580,y=266+i*41%142;
    p.oval(x,y,32,21,['#105456','#117365','#369361'][i%3],ink);
    for(let j=0;j<6;j++) p.oval(x+j*7-19,y-8+j%3*4,3,2,'#94db7588',null);
  }
  p.path([[273,275],[312,275],[398,421],[152,421]],'#a36788',ink);
  for(let j=0;j<7;j++) p.oval(288+Math.sin(j*2)*20,293+j*20,22+j*5,7,'#edac96');
  function cottage(x,y,s,color,roof) {
    local(p,x,y,s,()=>{
      p.oval(0,0,96,15,'#1d153977',null);
      p.path([[-54,-143],[51,-143],[63,-21],[76,0],[-76,0],[-63,-26]],p.gradient(-142,142,'#ae6380','#ffe6a8'));
      for(let i=-4;i<=4;i++) p.rect(i*12,-114,2,109,'#9d425233',null);
      p.rect(-25,-77,50,77,'#74334c',ink,24); p.rect(-24,-49,48,48,'#74334c',null);
      for(let j=-2;j<=2;j++) p.rect(j*9,-56,2,54,'#bb6860',null);
      p.oval(13,-26,4,4,gold);
      for(const dx of [-46,46]) {
        lightPool(p,dx,-64,43,45,'#ffc240dd');
        p.oval(dx,-64,15,21,'#fff283','#863c52');
        p.path([[dx,-84],[dx,-44]],null,ink,3);
        p.path([[dx-15,-64],[dx+15,-64]],null,ink,3);
        p.rect(dx-17,-44,34,6,'#a64b50',ink,3);
      }
      p.oval(0,-119,106,24,'#ffc782');
      for(let j=-8;j<=8;j++) p.path([[j*12,-119],[j*7,-100]],null,'#bf6474',2);
      p.curve([-107,-118],[[-97,-179,-43,-230,0,-222],[54,-228,98,-176,107,-118],[74,-100,-73,-100,-107,-118]],p.gradient(-221,118,color,roof));
      p.curve([-96,-136],[[-64,-218,-12,-218,4,-214]],null,'#ffefbc99',6);
      for(const [a,b,r] of [[-65,-140,13],[-25,-183,15],[45,-168,11],[77,-132,8],[1,-126,9]]) p.oval(a,b,r,r*.75,milk,undefined);
      for(let k=-4;k<=4;k++) p.oval(k*22,-110+6*Math.cos(k*.4),3,4,gold,null);
    });
  }
  cottage(109,308,.79,'#ffb92e','#ed5031'); cottage(470,304,.85,'#5af5eb','#3570da');
  cottage(290,292,1.04,'#ff8f86','#ce174b');
  for(let i=0;i<68;i++) {
    const x=i*71%580,y=306+i*97%113;
    if(Math.abs(x-290)<y-260) continue;
    blossom(p,x,y,3+i%4,[milk,rose,gold,violet][i%4]);
  }
  festoon(p,0,71,[rose,gold,jade,milk]);
  plaque(p,290,32,221,'FIREFLY GLEN','#412653','#ffce59');
  for(const x of [42,174,409,540]) {
    p.rect(x-3,310,6,70,'#69405c'); lantern(p,x,313,1.05);
  }
}

function kyoto(p) {
  p.oval(411,100,60,60,'#ff8279',null);
  p.path([[0,202],[184,48],[369,221]],'#8979a5',null);
  p.path([[123,98],[184,48],[254,113],[203,92],[196,115],[170,89],[153,107]],milk,null);
  hills(p,191,['#837a9d','#587979','#336464']);
  water(p,272,'#8ad4bb','#235772');
  p.rect(290,48,4,204,ink);
  for(let i=0;i<4;i++) {
    const w=59+i*14,y=88+i*48;
    p.rect(292-w*.68,y,w*1.36,53,'#b53734');
    for(let x=-w*.57;x<w*.6;x+=16) {
      p.rect(292+x,y+7,12,29,'#ffdf91');
      p.rect(297+x,y+7,2,29,ink,null);
    }
    p.path([[292-w,y-11],[292-w*.7,y-5],[292,y-34],[292+w*.7,y-5],[292+w,y-11],[292+w*.83,y+5],[292-w*.83,y+5]],'#244253');
    p.path([[292-w,y-11],[292-w*.85,y+1],[292+w*.85,y+1],[292+w,y-11]],null,gold,3);
    for(let j=-3;j<=3;j++) p.path([[292+j*w*.2,y-30+Math.abs(j)*7],[292+j*w*.24,y-3]],null,'#839195',1);
  }
  for(const d of [-1,1]) {
    const x=290+d*239;
    p.curve([x,284],[[x-d*37,148,x+d*70,99,x-d*98,53]],null,'#573441',18);
    for(let j=0;j<68;j++) {
      const xx=x+d*(j*73%202-126),y=5+j*37%126;
      blossom(p,xx,y,6+j%8,['#f699b7','#ffcad1','#fff1e4'][j%3]);
    }
    for(let j=0;j<6;j++) p.oval(x-d*j*15,283-j%2*9,22,14,'#687866');
  }
  for(const offset of [0,-34]) {
    const points=[];
    for(let i=-8;i<=8;i++) {
      const x=290+i*27,y=294+offset+i*i*.88;
      if(offset) p.rect(x-3,y-6,6,43,'#da3433');
      points.push([x,y]);
    }
    p.path(points,null,ink,offset?10:22); p.path(points,null,'#de4036',offset?6:16);
    p.path(points,null,'#ffb35c',2);
  }
  for(let i=0;i<18;i++) {
    const x=i*93%580,y=355+i*23%57;
    p.oval(x,y,18,6,'#62a977');
    if(i%3===0) blossom(p,x,y-5,4,milk);
  }
  plaque(p,135,36,192,'SAKURA','#782f49',milk,21);
}

function tomb(p) {
  for(let j=0;j<9;j++) for(let i=-1;i<10;i++) {
    const x=i*66+j%2*33,y=j*38;
    p.rect(x,y,66,38,['#c68339','#d69440','#e9ae55'][(i+4+j)%3],'#88502e');
    p.path([[x+4,y+31],[x+32,y+6],[x+62,y+31]],null,'#82442988',2);
    p.oval(x+32,y+21,6,6,'#a65f32',null);
  }
  grain(p,0,0,580,330,450);
  p.rect(166,0,248,333,'#124361',ink,7);
  night(p,gold);
  for(const x of [65,515]) {
    p.rect(x-34,0,68,332,'#e9ad50');
    for(let i=-3;i<=3;i++) p.rect(x+i*9,0,4,318,'#a8613699',null);
    for(const y of [9,72,257,305]) {
      p.rect(x-47,y,94,25,'#196779');
      for(let j=-3;j<=3;j++) p.path([[x+j*12-6,y+3],[x+j*12,y+21],[x+j*12+6,y+3]],gold);
    }
    lightPool(p,x,190,82,137,'#ffed5688');
  }
  p.oval(290,122,87,76,gold);
  p.path([[213,110],[367,110],[389,247],[191,247]],'#225887',gold,4);
  for(let j=0;j<10;j++) p.rect(213-j*2,118+j*13,154+j*4,6,gold,null);
  p.path([[234,117],[243,221],[276,246],[304,246],[337,221],[346,117]],p.gradient(119,129,'#ffe88e','#d78325'));
  p.rect(230,112,120,12,'#029d9a',ink,4);
  for(const d of [-1,1]) {
    const x=290+d*25;
    p.path([[x-17,158],[x,150],[x+17,158],[x,165]],milk,ink,3);
    p.oval(x,157,6,7,ink);
    p.path([[x-16,145],[x,139],[x+17,145]],null,ink,4);
  }
  p.path([[290,160],[282,185],[296,185]],null,'#ad5824',3);
  p.path([[270,203],[290,198],[310,203],[290,209]],'#a03824');
  for(let j=0;j<5;j++) p.rect(276+j,229+j*9,28-j*2,9,j%2?gold:'#136573');
  for(let j=0;j<4;j++) p.rect(155-j*25,277+j*19,270+j*50,19,j%2?'#b8743d':'#edb961');
  for(let j=0;j<44;j++) p.oval(j*83%567,366+j*37%51,12,5,gold);
  for(const x of [118,463]) local(p,x,353,2,()=>scarab(p,'#06adab'));
  plaque(p,290,30,208,'SUN VAULT','#123356');
}

function west(p) {
  hills(p,144,['#ba5a39','#d98244','#eea153']);
  for(let i=0;i<5;i++) {
    const x=i*117,y=[122,80,154,98,133][i],color=['#ab4c30','#387775','#aa703e','#773c37','#ba6336'][i];
    p.rect(x,y,114,303-y,color);
    for(let j=0;j<14;j++) p.rect(x+j*8,y,2,300-y,'#41283155',null);
    p.rect(x-3,y-6,119,10,'#f2b66a');
    p.rect(x+5,y+7,104,32,'#572e29',gold);
    p.type(['POST','SALOON','BANK','HOTEL','STORE'][i],x+57,y+29,17,milk);
    for(const dx of [12,67]) {
      p.rect(x+dx,y+48,35,43,'#2b3940',milk);
      p.rect(x+dx+16,y+48,3,43,'#bb965c',null);
      p.rect(x+dx,y+67,35,3,'#bb965c',null);
    }
    p.rect(x+37,234,40,69,'#432935');
    for(const dx of [5,104]) p.rect(x+dx,225,7,83,'#ad6636');
    p.path([[x,211],[x+113,211],[x+117,231],[x-4,231]],'#da8f49');
    for(let j=0;j<9;j++) p.rect(x+j*13,228,10,7,j%2?milk:color);
  }
  p.rect(0,303,580,14,'#834530');
  grain(p,0,317,580,103,270);
  for(const x of [34,525]) {
    p.rect(x-10,272,20,98,'#437846',ink,10);
    p.path([[x-24,296],[x-24,322],[x+23,322],[x+23,282]],null,'#467841',11);
    blossom(p,x,273,6,rose);
  }
  p.rect(154,322,253,43,'#984128');
  for(let i=0;i<4;i++) p.rect(151,321+i*12,260,5,'#db9046');
  p.rect(174,275,185,48,'#fce2ae',ink,20);
  for(let i=0;i<5;i++) p.rect(178+i*43,274,8,49,'#ad724c',ink,4);
  plaque(p,290,36,196,'DRY CREEK','#67302a',gold);
}

function festival(p) {
  for(let i=0;i<15;i++) {
    const x=i*137%580,y=i*73%215;
    for(let j=-2;j<=2;j++) p.oval(x+j*19,y,23,25-Math.abs(j)*7,'#fff8e7ac',null);
  }
  hills(p,234,['#6399ad','#59a895','#97c851','#578b3c']);
  for(let i=0;i<19;i++) {
    const x=i*31,y=266+i*43%39;
    p.rect(x,y,24,18,milk); p.path([[x-4,y],[x+12,y-13],[x+28,y]],red);
    p.rect(x+9,y+5,6,13,ink);
  }
  for(const [x,y,s,color] of [[29,98,2.1,rose],[536,136,3.1,jade],[185,126,2.5,gold],[407,89,1.9,violet],[287,162,5.1,'#ff4a36']]) {
    local(p,x,y,s,()=>balloon(p,color));
    for(let j=-2;j<=2;j++) p.oval(x+j*s*5,y-s*4-j*j*s,2*s,2*s,gold);
  }
  for(let i=0;i<8;i++) {
    const x=i*83;
    p.rect(x-3,328,7,92,'#794134');
    p.path([[x,319],[x+42,294],[x+83,319]],i%2?rose:gold);
    p.rect(x,319,83,15,i%2?blue:violet);
    for(let j=0;j<6;j++) p.oval(x+7+j*14,334,7,7,j%2?milk:red);
  }
  festoon(p,348,18,[gold,red,blue,milk],true);
  plaque(p,290,30,194,'SKY FAIR','#17568c',milk,22);
}

function launch(p) {
  night(p,'#97fbff');
  p.oval(471,121,81,81,p.gradient(44,150,'#83f1f8','#4148ab'),null);
  for(let j=0;j<7;j++) p.oval(442+j*47%82,74+j*53%97,9+j,5+j,'#3348a066',null);
  hills(p,251,['#34386e','#20244e']);
  for(let j=0;j<30;j++) {
    const x=j*20,y=207+j*47%85;
    p.rect(x,y,20,321-y,'#1a2953');
    for(let k=0;k<6;k++) p.rect(x+4,y+6+k*9,12,3,k%3?jade:gold,null);
  }
  for(const x of [140,392]) {
    p.rect(x,86,46,235,'#313567',blue);
    for(let j=0;j<5;j++) {
      const y=88+j*46;
      p.path([[x,y],[x+46,y+46],[x+46,y],[x,y+46]],null,'#6b98cc',4);
      p.rect(x-6,y,58,6,'#ff7855');
    }
    p.rect(x+19,42,6,45,'#889dcc');
    lightPool(p,x+22,42,26,26,'#ff523ddd'); p.oval(x+22,42,5,5,red);
  }
  for(const y of [155,240]) p.rect(183,y,213,11,'#7594bc');
  for(const d of [-1,1]) {
    const x=290+d*49;
    p.rect(x-17,164,34,131,milk,ink,17);
    p.path([[x,236],[x+d*36,291],[x,281]],'#ff6345');
    p.rect(x-14,283,28,17,ink,blue);
  }
  p.curve([253,276],[[243,185,251,116,290,64],[329,116,337,185,327,276]],'#eef9ff');
  p.path([[263,116],[290,64],[317,116]],'#ff533d');
  p.rect(252,239,76,17,'#fd6d35');
  p.oval(290,166,26,26,'#4e74a2'); p.oval(290,166,21,21,'#172451',jade);
  p.path([[266,276],[314,276],[321,302],[259,302]],ink,blue);
  for(let j=0;j<8;j++) p.rect(65+j*55,307,48,14,j%2?gold:ink);
  for(let j=0;j<6;j++) {
    const x=j*98;
    p.rect(x,342,92,69,'#344265',blue,7);
    for(let k=0;k<9;k++) p.rect(x+6+k*9,349,5,5,k%3?jade:red,null);
    p.rect(x+7,359,78,43,'#121c3d',jade,5);
  }
  plaque(p,290,31,184,'ORBITAL','#1e2149',jade);
}

function venice(p) {
  night(p,'#ffddba');
  p.oval(292,137,55,55,'#ffda91',null);
  for(let j=0;j<7;j++) {
    const x=j*88-15,y=[51,91,156,192,166,101,66][j];
    p.rect(x,y,88,298-y,['#b54867','#ffa674','#c5769a'][j%3]);
    p.path([[x-4,y],[x+44,y-22],[x+92,y]],'#7e3155');
    for(let k=0;k<3;k++) for(let h=y+13;h<252;h+=55) {
      const xx=x+6+k*27;
      p.rect(xx,h,21,41,'#4e3158',milk,10);
      p.rect(xx+4,h+5,13,30,(k+j)%3?gold:'#bc84a5',null,7);
      p.rect(xx+9,h,2,41,ink,null);
      p.rect(xx-3,h+34,27,6,'#ffc78c');
    }
  }
  water(p,282,'#32879c','#192258');
  p.curve([98,290],[[116,166,448,160,481,290],[455,289,426,290,408,290],[370,222,205,227,173,290]],'#f8b387');
  for(let j=-8;j<=8;j++) {
    const y=195+j*j*1.1;
    p.rect(287+j*22,y-17,7,33,milk);
    p.oval(290+j*22,y-19,6,6,gold);
  }
  for(const x of [36,116,455,539]) {
    p.rect(x-9,217,18,143,milk);
    for(let i=0;i<6;i++) p.path([[x-9,220+i*22],[x+9,231+i*22],[x+9,242+i*22],[x-9,231+i*22]],'#bb2154',null);
    p.oval(x,214,12,12,gold);
  }
  p.curve([123,280],[[201,338,431,323,476,270],[449,372,158,387,123,280]],ink,gold,3);
  p.rect(226,289,105,31,'#b92357',gold,9);
  p.path([[387,268],[480,376]],null,'#cc895e',6);
  festoon(p,4,66,[rose,milk,gold,blue]);
  plaque(p,290,40,218,'CARNEVALE','#692151',gold);
}

function cinema(p) {
  for(let j=0;j<29;j++) {
    p.rect(j*20,0,20,315,j%2?'#842040':'#601735',null);
    p.path([[j*20,0],[j*20+10,272],[j*20+20,0]],'#ff684525',null);
  }
  for(let j=-6;j<=6;j++) p.path([[290,289],[290+j*82,424]],null,gold,2);
  p.path([[213,289],[367,289],[473,421],[107,421]],'#cc2244',gold,5);
  for(const x of [101,479]) {
    p.rect(x-69,92,138,200,ink,gold,8);
    p.rect(x-60,103,120,175,x<200?'#31558c':'#c34835',milk);
    p.oval(x,188,48,48,x<200?'#99c6e5':'#ffb657');
    for(let j=-4;j<=4;j++) p.path([[x+j*13,251],[x+j*13,222-Math.cos(j)*36]],null,ink,12);
    p.type(x<200?'LUNA':'DUSK',x,132,24,milk);
    p.type('NOW SHOWING',x,268,12,milk);
    for(let j=0;j<12;j++) for(const dx of [-65,65]) p.oval(x+dx,101+j*16,3,3,milk,null);
  }
  p.rect(194,90,192,216,'#ad6a38',ink,13);
  p.rect(207,135,166,116,'#4e2637',gold,16);
  for(let i=0;i<6;i++) p.rect(217+i*27,139,3,104,gold,null);
  p.rect(184,239,212,18,ink,gold,4);
  p.type('TICKETS',290,123,23,milk);
  for(let i=0;i<10;i++) p.rect(204+i*18,261,9,39,'#7b3428',null,5);
  for(const x of [46,170,410,534]) {
    p.oval(x,396,26,7,ink); p.rect(x-5,319,10,77,gold);
    p.oval(x,315,15,15,gold); p.oval(x-4,310,5,4,milk,null);
    if(x===46||x===410) p.curve([x,331],[[x+20,366,x+104,366,x+124,331]],null,'#ff4161',9);
  }
  p.rect(16,9,548,72,'#26152d',gold,17);
  for(const y of [18,72]) for(let i=0;i<32;i++) {
    const x=39+i*16;
    lightPool(p,x,y,12,12,'#ffaf36cc'); p.oval(x,y,4,4,milk,null);
  }
  plaque(p,290,45,267,'CINEMA PALACE','#7c193e',gold,21);
}

function orchard(p) {
  hills(p,163,['#c99263','#b77433','#928833']);
  p.rect(204,145,172,139,'#af3b27');
  for(let i=0;i<14;i++) p.rect(207+i*12,150,4,129,'#7a3025',null);
  p.path([[184,156],[220,96],[289,63],[360,96],[396,156]],'#523032',milk,5);
  p.rect(240,186,100,97,'#83301f',milk);
  for(const x of [240,290]) p.path([[x,186],[x+50,283],[x+50,186],[x,283]],null,milk,4);
  p.rect(0,284,580,137,p.gradient(284,136,'#e8ae3e','#954325'),null);
  for(let i=0;i<85;i++) p.oval(i*73%580,287+i*47%133,8,3,[gold,'#793523','#f2862c'][i%3],null);
  for(const x of [82,492]) {
    p.path([[x-34,315],[x-7,164],[x-62,109],[x,146],[x+57,89],[x+16,173],[x+27,315]],'#65301f');
    for(let j=0;j<93;j++) {
      const a=j*2.4,r=Math.sqrt(j)*10;
      const xx=x+Math.cos(a)*r,yy=95+Math.sin(a)*r;
      p.oval(xx,yy,22,18,['#a63e19','#e56820','#fab132','#cb521d'][j%4],'#853a2155');
      p.oval(xx-5,yy-8,8,3,'#fff58e66',null);
    }
    for(let j=0;j<23;j++) fruit(p,x+Math.cos(j*2.4)*Math.sqrt(j)*19,101+Math.sin(j*2.4)*Math.sqrt(j)*17,j%3?'#d52129':'#a3bb39',9);
  }
  for(let i=0;i<18;i++) p.rect(9+i*33,254,16,69,'#f9cd89',ink,7);
  for(const y of [268,296]) p.rect(0,y,580,10,'#ca8c54');
  for(const x of [82,290,498]) {
    for(let j=0;j<17;j++) fruit(p,x+j*31%113-56,330+j*17%27,j%4?red:leaf,12);
    for(let j=0;j<4;j++) p.rect(x-69,349+j*16,138,16,'#c78238');
    for(const dx of [-59,59]) {
      p.rect(x+dx-7,348,14,67,'#e6a14c');
      for(const y of [354,404]) p.oval(x+dx,y,2,2,ink,null);
    }
  }
  plaque(p,290,36,196,'CIDER MILL','#752b1b',gold);
}

export const atlas=[
  stop(circus,'#511e57','#76306a','#a92d46',gold,'ADMIT RING MAGIC ROAR SHOW TRICK EXIT',[
    [54,53,'star','color'],[164,113,'star','missing',milk],[290,82,'star','resized'],[461,102,'star','extra',jade],
    [522,178,'A1/B2','lettering',milk],[126,184,balloon,'moved',rose],[290,250,'gem','color',red],[437,200,balloon,'color',blue],
    [65,280,'flag','missing',blue],[179,301,drum,'detail',red],[385,317,'cup','extra'],[515,361,'star','detail',milk],
    [238,381,'gift','moved',jade],[365,385,'gift','resized',rose]
  ]),
  stop(kyoto,'#ef9ba6','#ffe2c3','#237064',rose,'PLUM PINE MOSS KOI IRIS TEA LOTUS',[
    [45,107,paperLamp,'color',red],[225,94,butterfly,'extra',jade],[411,92,'star','resized',milk],[535,76,'flower','missing',milk],
    [130,162,butterfly,'moved',gold],[292,155,'II/IV','lettering',milk],[469,170,paperLamp,'detail',red],
    [64,230,paperLamp,'resized',gold],[224,247,'flower','color'],[399,256,butterfly,'missing',blue],
    [93,379,'fish','moved',gold],[232,351,'fish','detail',red],[370,385,'flower','extra'],[516,357,'fish','color',milk]
  ]),
  stop(tomb,'#714427','#ffd97c','#954c29',gold,'RA NILE SUN MOON LOTUS IBIS CAT',[
    [64,52,scarab,'color',jade],[144,113,'gem','missing',blue],[290,90,scarab,'detail',jade],[434,59,'star','extra'],[514,158,scarab,'resized',jade],
    [64,182,'cup','moved'],[183,214,'gem','color',red],[397,196,'III/VI','lettering',milk],
    [243,293,bottle,'detail',jade],[354,308,'cup','missing'],[520,279,'gem','extra',rose],
    [42,384,'jar','resized',blue],[224,384,scarab,'moved',jade],[389,376,'jar','color',violet]
  ]),
  stop(west,'#60b6c5','#ffdb94','#e7a053',gold,'MAIL INN RANCH GOLD RAIL BANK HAY',[
    [65,55,'sun','resized'],[172,51,'flag','missing',red],[397,64,'flag','color',blue],[522,81,'star','extra'],
    [54,192,'star','detail'],[171,153,'clock','detail',red],[287,122,'flag','moved',jade],[522,201,'01/10','lettering',milk],
    [104,273,'jar','color',jade],[398,268,'star','missing'],[196,371,wheel,'detail'],[354,371,wheel,'resized'],
    [72,389,'jar','extra',red],[480,375,wheel,'moved',milk]
  ]),
  stop(festival,'#269add','#fff6c4','#83ad38',gold,'NORTH DAWN LIFT WIND SKY EAST WEST',[
    [100,46,balloon,'missing',red],[186,108,'star','color',blue],[397,81,'star','extra'],[520,53,balloon,'resized',violet],
    [85,157,balloon,'moved',jade],[288,151,'star','detail',gold],[458,175,balloon,'color',rose],
    [167,221,balloon,'extra',blue],[287,248,'07/17','lettering',milk],[523,255,balloon,'missing',red],
    [62,378,'gift','color',blue],[197,384,'cup','resized'],[368,389,'gift','moved',rose],[491,379,drum,'detail',red]
  ]),
  stop(mushroom,'#211451','#8c57ac','#125257','#ffde71','DEW FERN GLOW CAP MOSS SPORE WISP',[
    [49,59,butterfly,'color',gold],[154,92,'star','missing',milk],[291,110,butterfly,'detail',jade],[424,67,'star','extra'],[535,106,butterfly,'moved',rose],
    [106,169,'flower','resized',milk],[211,201,butterfly,'extra',gold],[291,235,'01/02','lettering',milk],[468,157,'flower','color',rose],
    [91,279,toadstool,'missing',red],[507,272,butterfly,'resized',gold],[124,373,toadstool,'detail',red],
    [279,368,toadstool,'moved',violet],[460,381,toadstool,'color',jade]
  ]),
  stop(launch,'#070e33','#3046a4','#162447',jade,'FUEL CORE LINK OX BAY COMMS GO',[
    [52,51,planet,'detail',violet],[176,104,'star','extra',gold],[387,59,planet,'missing',rose],[520,75,'star','color',gold],
    [76,173,'alien','moved'],[290,166,'alien','resized'],[462,154,planet,'color',violet],
    [153,245,'flag','missing',red],[291,214,'X1/X2','lettering',milk],[520,253,'flag','resized',gold],
    [46,380,'alien','color',blue],[242,380,planet,'detail',rose],[339,380,'alien','extra'],[535,380,'star','moved',gold]
  ]),
  stop(venice,'#63216d','#ff9e86','#215388',gold,'MASK SILK GOLD LACE BOAT BALL PIER',[
    [49,49,mask,'color'],[160,104,paperLamp,'missing',rose],[293,132,'star','detail',milk],[421,90,paperLamp,'extra',jade],[521,49,mask,'resized',rose],
    [83,174,paperLamp,'detail',red],[212,172,'flag','moved',blue],[475,180,'IV/VI','lettering',milk],
    [160,256,mask,'missing'],[280,302,mask,'color',jade],[421,257,paperLamp,'resized',red],
    [73,373,'fish','extra',rose],[239,385,'fish','moved'],[503,373,'fish','detail',blue]
  ]),
  stop(cinema,'#3e1728','#9c2346','#592033',gold,'BOX ROW SEAT FILM REEL SHOW END',[
    [81,45,reel,'detail'],[206,93,'star','missing'],[378,92,'star','extra'],[499,45,reel,'color',milk],
    [102,181,planet,'moved',violet],[289,185,'1A/3B','lettering',milk],[479,182,'sun','resized'],
    [171,257,'star','color',jade],[323,272,reel,'resized'],[411,255,'star','missing'],
    [99,379,'cup','extra'],[220,371,reel,'moved',milk],[342,383,'cup','color'],[483,378,reel,'detail',blue]
  ]),
  stop(orchard,'#f7bd68','#fff3b6','#974323',gold,'GALA PIPPIN FUJI HONEY PEAR GOLD RUSSET',[
    [59,56,apple,'color',red],[179,87,butterfly,'missing',blue],[290,118,'clock','detail'],[405,48,butterfly,'extra',jade],[522,111,apple,'resized',leaf],
    [110,162,apple,'moved',red],[291,165,'A1/A2','lettering',milk],[459,198,butterfly,'color',violet],
    [54,238,butterfly,'resized',milk],[211,286,'jar','missing',red],[368,267,apple,'extra',leaf],
    [81,379,apple,'color',leaf],[289,378,bottle,'detail',gold],[496,378,apple,'moved',red]
  ])
];
