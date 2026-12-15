// Defines the logical canvas, picture frames and scene order.
export const WIDTH = 1280;
export const HEIGHT = 800;
export const PICTURE = { width: 580, height: 450, y: 238, x: [50, 650] };
export const LEVELS = [
  { name: 'Saffron Kitchen', time: 100, accent: '#e6a36b' },
  { name: 'Sunday Market', time: 110, accent: '#edaa86' },
  { name: 'Apricot Harbor', time: 120, accent: '#f2a97c' },
  { name: 'Lantern Library', time: 130, accent: '#e6bc79' },
  { name: 'Clockwork Toys', time: 140, accent: '#d9b3aa' },
  { name: 'Botanical Glasshouse', time: 150, accent: '#b7d59c' },
  { name: 'Night Observatory', time: 150, accent: '#bac6f1' },
  { name: 'Coral Aquarium', time: 150, accent: '#8ddfd2' },
  { name: 'Wizard Apothecary', time: 150, accent: '#deaddd' },
  { name: 'Alpine Bakery', time: 150, accent: '#f3c099' },
];
export const MODES = [
  {name:'Classic Hunt',key:'C',blurb:'Full clock · 3 hints',clock:1,hints:3,multiplier:1,missTime:3,missPoints:25},
  {name:'Timed Blitz',key:'B',blurb:'Half clock · 1 hint · 2× rewards',clock:.5,hints:1,multiplier:2,missTime:3,missPoints:25},
  {name:'No-Hint Expert',key:'E',blurb:'0 hints · 1.5× rewards · −6s misses',clock:1,hints:0,multiplier:1.5,missTime:6,missPoints:50},
  {name:'Daily Hunt',key:'D',blurb:'UTC daily order · 2 hints',clock:1,hints:2,multiplier:1,missTime:3,missPoints:25},
];
export const timeLimit=(level,mode)=>Math.ceil(LEVELS[level].time*MODES[mode].clock);
export const CONTROLS = {
  hint: [874, 715, 116, 43],
  pause: [1001, 715, 104, 43],
  mute: [1116, 715, 114, 43],
  primary: [510, 465, 260, 47],
  home: [534, 530, 212, 40],
  clearPrimary: [850, 715, 198, 43],
  clearHome: [1060, 715, 170, 43],
};
export const modeButton = index => [52+index*297,169,285,68];
export const levelButton = index => [52+(index%5)*238,290+Math.floor(index/5)*226,224,211];
