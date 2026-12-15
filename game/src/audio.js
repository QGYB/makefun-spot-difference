// Synthesizes game cues and gates playback behind a user gesture.
let context;
let muted = false;
const cues = {
  find: [[523,.0,.16],[659,.055,.18],[880,.11,.25]],
  wrong: [[141,0,.17,'triangle'],[108,.055,.18,'sawtooth']],
  hint: [[784,0,.2],[1047,.08,.25],[1319,.16,.28]],
  clear: [[523,0,.2],[659,.10,.2],[784,.20,.2],[1047,.32,.46]],
  tick: [[360,0,.055,'triangle']],
  click: [[438,0,.07,'triangle']],
};

export function unlockAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  context ??= new Audio();
  if (context.state === 'suspended') context.resume().catch(() => {});
}

export function muteAudio(value) { muted = value; }

export function sound(name) {
  if (!context || muted || context.state !== 'running') return;
  for (const [pitch, delay, duration, wave = 'sine'] of cues[name]) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + delay;
    oscillator.type = wave;
    oscillator.frequency.value = pitch;
    gain.gain.setValueAtTime(.001,start);
    gain.gain.exponentialRampToValueAtTime(name==='tick'?.027:.12,start+.012);
    gain.gain.exponentialRampToValueAtTime(.001,start+duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start+duration+.02);
  }
}
