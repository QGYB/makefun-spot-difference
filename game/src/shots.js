// Sets fixed, immediately rendered states for the four official captures.
import { game, mark, selectMode, start } from './state.js';
import { differences } from './levels.js';

export function stageShot(name) {
  const shots={
    cover:{level:20,mode:0,time:119,finds:[0,3,6,11,8]},
    glen:{level:25,mode:1,time:53,finds:[1,4,9,13,7]},
    complete:{level:21,mode:2,time:96,finds:differences[21].map((_,i)=>i)},
  };
  if(name==='title') { game.staged=true; return; }
  if(!Object.hasOwn(shots,name)) return;
  const {level,mode,time,finds}=shots[name];
  selectMode(mode);
  start(level);
  game.staged=true;
  game.time=time;
  for(const [i,index] of finds.entries()) {
    game.now=i===finds.length-1&&name!=='complete'?8.13:6;
    const {x,y}=differences[level][index];
    mark(x,y,i%2);
  }
  game.now=8.43;
}
