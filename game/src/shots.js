// Sets fixed, immediately rendered states for the four official captures.
import { game, start } from './state.js';
import { differences } from './levels.js';

export function stageShot(name) {
  if (!['cover','market','complete','title'].includes(name)) return;
  const level={cover:3,market:1,complete:2,title:0}[name];
  start(level);
  game.staged=true;
  game.now=8.43;
  if (name==='title') { game.phase='title'; return; }
  const found=name==='cover'?[0,3,4,6]:name==='market'?[1,2,3]:differences[level].map((_,i)=>i);
  found.forEach((index,i)=>game.found.set(index,{at:index===found.at(-1)&&name!=='complete'?8.13:6,points:100+Math.min(i,5)*20}));
  game.streak=game.bestStreak=found.length;
  game.hints=name==='cover'?2:3;
  game.points=name==='cover'?1410:name==='market'?360:2990;
  game.time=name==='cover'?68:name==='market'?79:62;
  if (name==='complete') {
    game.bonus=Math.ceil(game.time)*5;
    game.clearedAt=8.13;
    game.phase='clear';
  }
}
