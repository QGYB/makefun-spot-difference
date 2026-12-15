// Maps pointer and keyboard actions into logical canvas coordinates.
import { CONTROLS, HEIGHT, LEVELS, MAP_COLUMNS, MODES, PICTURE, WIDTH, levelButton, modeButton } from './config.js';
import { unlockAudio } from './audio.js';
import { game, hint, home, mark, mute, next, pause, restart, selectMode, start } from './state.js';

const inside=(x,y,[left,top,w,h])=>x>=left&&x<=left+w&&y>=top&&y<=top+h;

function primary() {
  if(game.phase==='clear') next();
  else if(game.phase==='pause') pause();
  else if(game.phase==='victory') start(game.order[0]);
  else if(game.phase==='over') restart();
}

function pointer(x,y) {
  if(game.phase==='title') {
    const mode=MODES.findIndex((_,i)=>inside(x,y,modeButton(i)));
    if(mode>=0) { selectMode(mode); return; }
    const stop=game.order.findIndex((_,i)=>inside(x,y,levelButton(i)));
    if(stop>=0) { game.cursor=stop; start(game.order[stop]); }
    return;
  }
  if(game.phase==='clear'||game.phase==='victory') {
    if(inside(x,y,CONTROLS.clearPrimary)) primary();
    else if(inside(x,y,CONTROLS.clearHome)) home();
    return;
  }
  if(inside(x,y,CONTROLS.mute)) { mute(); return; }
  if(game.phase!=='play') {
    if(inside(x,y,CONTROLS.primary)) primary();
    else if(inside(x,y,CONTROLS.home)) home();
    return;
  }
  if(inside(x,y,CONTROLS.hint)) { hint(); return; }
  if(inside(x,y,CONTROLS.pause)) { pause(); return; }
  const panel=PICTURE.x.findIndex(left=>inside(x,y,[left,PICTURE.y,PICTURE.width,PICTURE.height]));
  if(panel>=0) {
    game.reticle.visible=false;
    mark(x-PICTURE.x[panel],y-PICTURE.y,panel);
  }
}

function moveReticle(key, fine) {
  const reticle=game.reticle, step=fine?5:18;
  reticle.visible=true;
  if(key==='Tab') { reticle.panel=1-reticle.panel; return; }
  reticle.x+=(Number(key==='ArrowRight')-Number(key==='ArrowLeft'))*step;
  reticle.y+=(Number(key==='ArrowDown')-Number(key==='ArrowUp'))*step;
  if(reticle.x>PICTURE.width-7 && reticle.panel===0) { reticle.panel=1; reticle.x=8; }
  else if(reticle.x<7 && reticle.panel===1) { reticle.panel=0; reticle.x=PICTURE.width-8; }
  reticle.x=Math.max(7,Math.min(PICTURE.width-7,reticle.x));
  reticle.y=Math.max(7,Math.min(PICTURE.height-7,reticle.y));
}

export function bindInput(canvas) {
  canvas.addEventListener('pointerdown',event=>{
    if(game.staged||event.button!==0) return;
    unlockAudio();
    const bounds=canvas.getBoundingClientRect();
    pointer((event.clientX-bounds.left)*WIDTH/bounds.width,(event.clientY-bounds.top)*HEIGHT/bounds.height);
  });
  window.addEventListener('keydown',event=>{
    if(game.staged||event.ctrlKey||event.metaKey||event.altKey) return;
    const key=event.key.length===1?event.key.toLowerCase():event.key;
    if (!/^(?:[cbedthrpmn ]|Enter|Escape|Tab|Arrow(?:Up|Down|Left|Right))$/.test(key)) return;
    event.preventDefault();
    unlockAudio();
    if(event.repeat&&!key.startsWith('Arrow')) return;
    if(key==='m') { mute(); return; }
    if(key==='Escape') { home(); return; }
    if(game.phase==='title') {
      const mode=MODES.findIndex(item=>item.key.toLowerCase()===key);
      if(mode>=0) selectMode(mode);
      else if(key.startsWith('Arrow')) {
        const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-MAP_COLUMNS,ArrowDown:MAP_COLUMNS}[key];
        game.cursor=(game.cursor+delta+game.order.length)%game.order.length;
        game.message=LEVELS[game.order[game.cursor]].name;
      } else if(key==='Enter'||key===' ') start(game.order[game.cursor]);
      return;
    }
    if(key==='r') restart();
    else if(key==='p') pause();
    else if(key==='Enter'||key==='n') primary();
    else if(game.phase==='play') {
      if(key==='h') hint();
      else if(key==='Tab'||key.startsWith('Arrow')) moveReticle(key,event.shiftKey);
      else if(key===' ') {
        const {x,y,panel}=game.reticle;
        game.reticle.visible=true;
        mark(x,y,panel);
      }
    }
  });
}
