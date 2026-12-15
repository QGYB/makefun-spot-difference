// Starts the game and connects animation, rendering and live status.
import { bindInput } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { game, tick } from './state.js';

const canvas=document.querySelector('#game');
const context=canvas.getContext('2d',{alpha:false});
const status=document.querySelector('#status');
stageShot(new URLSearchParams(location.search).get('shot'));
bindInput(canvas);
render(context,game);
let previous=performance.now();

function frame(now) {
  tick((now-previous)/1000);
  previous=now;
  render(context,game);
  if(status.textContent!==game.message) status.textContent=game.message;
  requestAnimationFrame(frame);
}

if(!game.staged) requestAnimationFrame(frame);
