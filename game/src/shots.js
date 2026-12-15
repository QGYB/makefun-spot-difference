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
  const found=name==='cover'?[0,3,6]:name==='market'?[1,3]:differences[level].map((_,i)=>i);
  for(const index of found) game.found.set(index,index===found.at(-1)?8.13:6);
  game.streak=found.length;
  game.hints=name==='cover'?2:3;
  game.points=name==='cover'?1410:name==='market'?220:2990;
  game.time=name==='cover'?68:name==='market'?79:54;
  if (name==='complete') {
    game.bonus=270;
    game.phase='clear';
  }
}
