// Draws inked shapes and reusable illustrated objects for the picture pairs.
const INK = '#392a2b';
export const colors = ['#d36e55', '#eabb6a', '#508778', '#8e667a', '#e6a17d', '#b8a06c'];

export function pen(c) {
  const paint = (fill, line, weight) => {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (line) { c.strokeStyle = line; c.lineWidth = weight; c.stroke(); }
  };
  return {
    c,
    rect(x, y, w, h, fill, line = INK, r = 0) {
      c.beginPath(); c.roundRect(x, y, w, h, r); paint(fill, line, 1.65);
    },
    oval(x, y, w, h, fill, line = INK) {
      c.beginPath(); c.ellipse(x, y, w, h, 0, 0, Math.PI * 2); paint(fill, line, 1.65);
    },
    path(points, fill, line = INK, weight = 1.65) {
      c.beginPath(); c.moveTo(...points[0]);
      for (const point of points.slice(1)) c.lineTo(...point);
      if (fill) c.closePath();
      paint(fill, line, weight);
    },
    curve(start, segments, fill, line = INK, weight = 1.65) {
      c.beginPath(); c.moveTo(...start);
      for (const segment of segments) c.bezierCurveTo(...segment);
      if (fill) c.closePath();
      paint(fill, line, weight);
    },
    gradient(y, height, top, bottom) {
      const fill = c.createLinearGradient(0, y, 0, y + height);
      fill.addColorStop(0, top); fill.addColorStop(1, bottom); return fill;
    },
    type(value, x, y, size, fill = INK) {
      c.font = `bold ${size}px Georgia`; c.fillStyle = fill;
      c.textAlign = 'center'; c.fillText(value, x, y);
    },
  };
}

export function star(p, x, y, size, fill = '#f9d580', tips = 4) {
  const points = Array.from({ length: tips * 2 }, (_, i) => {
    const a = i * Math.PI / tips - Math.PI / 2;
    const r = size * (i % 2 ? .34 : 1);
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });
  p.path(points, fill, '#8e593f', 1);
}

export function plant(p, x, y, scale = 1, pot = '#bf6b52', bloom = '#eed083') {
  p.c.save(); p.c.translate(x, y); p.c.scale(scale, scale);
  p.oval(0, 4, 24, 5, '#392a2b44', null);
  for (const [dx, dy] of [[-17,-28],[15,-37],[-6,-48],[23,-19],[2,-20]]) {
    p.path([[0,-7],[dx,dy]], null, '#405043', 2);
    p.curve([dx*.45,dy*.58],[[dx*.55-12,dy*.55-8,dx*.55-8,dy*.55-13,dx*.45,dy*.58]],'#91a16f','#53674e',1);
    p.oval(dx, dy, 8, 4, dy < -25 ? bloom : '#758b62');
    p.oval(dx-2,dy-1,2,1,'#fff0b6aa',null);
  }
  p.path([[-17,-15],[17,-15],[12,3],[-12,3]], pot);
  p.rect(-19,-17,38,6,pot,undefined,2);
  p.c.restore();
}

export function jar(p, x, y, w, h, fill, label, lid = '#764e47') {
  p.oval(x + w/2, y + h, w*.6, 4, '#392a2b44', null);
  p.rect(x, y+5, w, h-5, fill, undefined, 6);
  p.rect(x+2,y,w-4,8,lid,undefined,2);
  p.path([[x+5,y+13],[x+5,y+h-6]],null,'#fff2c897',2);
  if (label) {
    p.rect(x+5,y+h*.43,w-10,h*.36,'#f1cd96','#784b44',2);
    p.type(label,x+w/2,y+h*.69,Math.min(11,w*.24));
  }
}

export function book(p, x, base, w, h, fill, bands = 2) {
  p.rect(x,base-h,w,h,fill,undefined,2);
  p.path([[x+3,base-h+5],[x+3,base-4]],null,'#f4bc896a');
  for (let i = 0; i < bands; i++) p.rect(x+3,base-h+9+i*5,w-6,2,'#eac481',null);
  p.path([[x+4,base-5],[x+w-3,base-5]],null,'#f0c885',1);
  p.c.save(); p.c.translate(x+w*.59,base-8); p.c.rotate(-Math.PI/2);
  p.type(['LUNA','ATLAS','TALES','INK'][(x+base)%4],7,2,4.5,'#fff0b6');
  p.c.restore();
}

export function shelf(p, y, x = 0, w = 580) {
  p.rect(x,y+8,w,9,'#33252b55',null);
  p.rect(x,y,w,9,'#bd815d');
  p.path([[x+1,y+3],[x+w-1,y+3]],null,'#f0bc83',1);
}

export function boards(p, y, bottom, light = '#bc8465', dark = '#80584f') {
  p.rect(0,y,580,bottom-y,p.gradient(y,bottom-y,light,dark),null);
  for (let i = 0; i < 7; i++) {
    const yy = y + i*i*(bottom-y)/44;
    p.path([[0,yy],[580,yy]],null,'#543b3b88');
    const xx = 45 + (i*107)%470;
    p.path([[xx,yy],[xx-12,yy+(2*i+1)*(bottom-y)/44]],null,'#543b3b88');
  }
  grain(p,0,y,580,bottom-y,125);
}

export function grain(p,x,y,w,h,count) {
  for(let i=0;i<count;i++) {
    const gx=x+(i*83+17)%(w-20), gy=y+3+(i*29+13)%(h-6);
    const length=5+i*11%15;
    p.curve([gx,gy],[[gx+length*.3,gy-1.8,gx+length*.7,gy+1.6,gx+length,gy]],null,i%3?'#482d342d':'#ffde9c54',.75);
    if(i%17===0) p.oval(gx+7,gy,5,1.6,null,'#663e3d50');
  }
}

export function lightPool(p,x,y,w,h,color) {
  const c=p.c;
  c.save(); c.translate(x,y); c.scale(w,h);
  const fade=c.createRadialGradient(0,0,0,0,0,1);
  fade.addColorStop(0,color); fade.addColorStop(1,'#00000000');
  p.oval(0,0,1,1,fade,null);
  c.restore();
}

export function steam(p,x,y,phase,ink='#fff0b7a0') {
  const sway=Math.sin(phase*2)*2;
  p.curve([x,y],[[x-7,y-6,x+9+sway,y-11,x+1+sway,y-17],[x-5,y-22,x+4,y-25,x+5,y-28]],null,ink,1.45);
}

export function lantern(p, x, y, scale, glass = '#f5bd6a', bars = 2) {
  p.c.save(); p.c.translate(x,y); p.c.scale(scale,scale);
  const glow = p.c.createRadialGradient(0,0,4,0,0,47);
  glow.addColorStop(0,'#ffc16e90'); glow.addColorStop(1,'#ffc16e00');
  p.oval(0,0,47,47,glow,null);
  p.oval(0,-22,5,6,null,'#774d3c');
  p.path([[-15,-12],[15,-12],[11,15],[-11,15]],glass);
  p.rect(-17,-16,34,5,'#926244',undefined,2);
  p.rect(-13,13,26,5,'#926244',undefined,2);
  for (let i=1;i<=bars;i++) {
    const dx = -14+i*28/(bars+1);
    p.path([[dx,-11],[dx*.8,13]],null,'#9d6649');
  }
  p.c.restore();
}

export function tile(p, x, y, w, h, fill, detail = '#b9795e') {
  p.rect(x,y,w,h,fill,'#8c6355',2);
  p.path([[x+w/2,y+4],[x+w-4,y+h/2],[x+w/2,y+h-4],[x+4,y+h/2]],null,detail,1);
  p.oval(x+w/2,y+h/2,2,2,detail,null);
}

export function fruit(p, x, y, fill, radius = 7) {
  p.oval(x,y,radius,radius*.87,fill);
  p.oval(x-2,y-2,1.6,1.2,'#ffdf9d',null);
  p.path([[x,y-radius+2],[x+3,y-radius-3],[x+7,y-radius-2]],null,'#4e6c47');
  p.curve([x+1,y-radius+1],[[x+2,y-radius-4,x+6,y-radius-4,x+8,y-radius-3],[x+6,y-radius,x+3,y-radius+1,x+1,y-radius+1]],'#80985a',null);
}
