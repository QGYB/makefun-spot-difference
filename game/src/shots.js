// Sets fixed, immediately rendered states for the four official captures.
import { game, mark, selectMode, start } from './state.js';
import { differences } from './levels.js';

export function stageShot(name) {
  const shots={
    cover:{level:7,mode:0,time:112,finds:[0,2,4,7,10]},
    observatory:{level:6,mode:1,time:49,finds:[1,3,5,6,9]},
    complete:{level:3,mode:2,time:79,finds:[0,1,2,3,4,5,6,7]},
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
