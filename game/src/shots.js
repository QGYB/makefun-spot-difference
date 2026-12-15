// Sets fixed, immediately rendered states for the four official captures.
import { game, mark, selectMode, start } from './state.js';
import { differences } from './levels.js';

export function stageShot(name) {
  const shots={
    cover:{level:10,mode:0,time:117,finds:[0,5,7,10,3]},
    cove:{level:12,mode:1,time:54,finds:[0,2,8,9,5]},
    complete:{level:15,mode:2,time:92,finds:differences[15].map((_,i)=>i)},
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
