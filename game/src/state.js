// Owns the hunt clock, score, transitions and hit detection.
import { LEVELS, MODES, timeLimit } from './config.js';
import { differences } from './levels.js';
import { sound, muteAudio } from './audio.js';

export function dailyRoute(date) {
  const day=date.toISOString().slice(0,10);
  let seed=Number(day.replaceAll('-',''));
  const order=LEVELS.map((_,index)=>index);
  for(let i=order.length-1;i>0;i--) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=Math.floor(seed/4294967296*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return {day,order};
}

const normalOrder=LEVELS.map((_,index)=>index);
export const game = { phase:'title', mode:0, order:normalOrder, day:null, cursor:0,
  level:0, time:0, points:0, streak:0, hints:3,bestStars:new Map(),
  found:new Map(), hint:null, wrong:null, bonus:0, misses:0, bestStreak:0, clearedAt:0, now:0, muted:false,
  reticle:{ x:290,y:225,panel:0,visible:false }, staged:false, message:'' };

export function announce(message) { game.message=message; }

export function selectMode(mode,date=new Date()) {
  if(game.phase!=='title'||!MODES[mode]) return;
  const {order,day}=mode===3?dailyRoute(date):{order:normalOrder,day:null};
  Object.assign(game,{mode,order,day,cursor:0});
  announce(`${MODES[mode].name}. Use arrows and Enter to choose a scene.`);
  sound('click');
}

export function start(level, carry=0) {
  Object.assign(game,{ phase:'play',level,time:timeLimit(level,game.mode),points:carry,
    carry,streak:0,hints:MODES[game.mode].hints,found:new Map(),hint:null,wrong:null,bonus:0,misses:0,bestStreak:0,clearedAt:0 });
  Object.assign(game.reticle,{ x:290,y:225,panel:0,visible:false });
  announce(`${LEVELS[level].name}. Find ${differences[level].length} differences.`);
  sound('click');
}

export function home() {
  game.phase='title'; game.reticle.visible=false;
  if(game.mode===3) selectMode(3);
  else announce('Choose a scene with arrows and Enter.');
  sound('click');
}

export function next() {
  if (game.phase==='clear') start(game.order[game.order.indexOf(game.level)+1],game.points);
}

export function restart() {
  if (game.phase!=='title') start(game.level,game.carry);
}

export function pause() {
  if (game.phase==='play') game.phase='pause';
  else if (game.phase==='pause') game.phase='play';
  else return;
  announce(game.phase==='pause'?'Paused.':'Resumed.');
  sound('click');
}

export function mute() {
  game.muted=!game.muted;
  muteAudio(game.muted);
  announce(game.muted?'Sound off.':'Sound on.');
  sound('click');
}

function endIfExpired() {
  if (game.time>0) return;
  game.time=0; game.streak=0; game.phase='over';
  announce(`Time expired. Score ${game.points}. Press R to retry.`);
}

export function tick(delta) {
  if (game.staged || game.phase==='pause') return;
  game.now+=delta;
  if (game.phase!=='play') return;
  const previous=Math.ceil(game.time);
  game.time=Math.max(0,game.time-delta);
  if (Math.ceil(game.time)<previous && game.time<15) sound('tick');
  endIfExpired();
}

export function mark(x,y,panel) {
  if (game.phase!=='play') return;
  const all=differences[game.level];
  const matches=all.map(({x:dx,y:dy,radius},index)=>({index,distance:Math.hypot(x-dx,y-dy),radius}))
    .filter(({distance,radius})=>distance<=radius).sort((a,b)=>a.distance-b.distance);
  const match=matches.find(({index})=>!game.found.has(index));
  if (!match) {
    if (matches.length) return;
    const {missPoints,missTime}=MODES[game.mode];
    game.points-=missPoints; game.time-=missTime; game.streak=0; game.misses++;
    game.wrong={x,y,panel,at:game.now};
    announce(`Miss. ${missTime} seconds and ${missPoints} points lost.`);
    sound('wrong'); endIfExpired();
    if(game.misses===MODES[game.mode].limit) {
      game.phase='over';
      announce('Three strikes. Press R to retry.');
    }
    return;
  }
  if (game.hint?.index===match.index) game.hint=null;
  game.streak++;
  game.bestStreak=Math.max(game.bestStreak,game.streak);
  const {multiplier}=MODES[game.mode];
  const points=(100+Math.min(game.streak-1,5)*20)*multiplier;
  game.points+=points;
  game.found.set(match.index,{at:game.now,points});
  const remaining=all.length-game.found.size;
  announce(`${game.found.size} found. ${remaining} remaining.`);
  if (remaining) { sound('find'); return; }
  game.bonus=Math.round(Math.ceil(game.time)*5*multiplier);
  game.points+=game.bonus;
  game.clearedAt=game.now;
  game.phase=game.level===game.order.at(-1)?'victory':'clear';
  const {stars,accuracy,time}=clearStats(game);
  if(!game.staged) {
    const key=`${game.mode}:${game.level}`;
    game.bestStars.set(key,Math.max(stars,game.bestStars.get(key)??0));
  }
  announce(`${game.phase==='victory'?'Victory':'Scene complete'}. ${stars} of 3 stars. ${accuracy}% accuracy. Best streak ${game.bestStreak}. ${time} seconds left. Score ${game.points}.`);
  sound('find'); sound('clear');
}

export function clearStats(state) {
  const timeRatio=state.time/timeLimit(state.level,state.mode);
  const stars=timeRatio>=.45&&state.misses===0?3:timeRatio>=.2&&state.misses<=2?2:1;
  const accuracy=Math.round(100*state.found.size/(state.found.size+state.misses));
  return {stars,accuracy,time:Math.ceil(state.time)};
}

export function hint() {
  if (game.phase!=='play'||!game.hints) return;
  if (game.hint && game.now-game.hint.at<1.6) return;
  const count=differences[game.level].length;
  const first=((game.hint?.index??-1)+1)%count;
  for(let offset=0;offset<count;offset++) {
    const index=(first+offset)%count;
    if(game.found.has(index)) continue;
    game.hint={ index,at:game.now };
    game.hints--; game.points-=50;
    announce(`Hint shown on the original. ${game.hints} hints left.`);
    sound('hint'); return;
  }
}
