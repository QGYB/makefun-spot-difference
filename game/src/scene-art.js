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
    p.oval(dx, dy, 8, 4, dy < -25 ? bloom : '#758b62');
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
  p.rect(x+w*.28,base-12,w*.44,3,'#3e2c2b7a',null,1);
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
}
