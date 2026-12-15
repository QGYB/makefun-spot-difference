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
  { name: 'Neon Arcade', time: 160, accent: '#72e8db' },
  { name: 'Desert Caravan', time: 160, accent: '#f4b273' },
  { name: 'Pirate Cove', time: 160, accent: '#86dfcf' },
  { name: 'Snowy Village Square', time: 160, accent: '#bed6ff' },
  { name: 'Jungle Temple Ruins', time: 160, accent: '#b3d986' },
  { name: 'Vintage Train Station', time: 160, accent: '#f5be88' },
  { name: 'Rooftop Garden Party', time: 160, accent: '#fbaad2' },
  { name: 'Deep-Sea Diving Bell', time: 160, accent: '#7bd2ed' },
  { name: 'Candy Workshop', time: 160, accent: '#ffa3bc' },
  { name: 'Medieval Castle Hall', time: 160, accent: '#efbf6f' },
  { name: 'Circus Big Top', time: 170, accent: '#ff9086' },
  { name: 'Kyoto Pagoda Garden', time: 170, accent: '#ffbccc' },
  { name: 'Egyptian Tomb Chamber', time: 170, accent: '#ffd169' },
  { name: 'Wild West Main Street', time: 170, accent: '#eab48e' },
  { name: 'Hot-Air Balloon Festival', time: 170, accent: '#94dfff' },
  { name: 'Mushroom Forest Village', time: 170, accent: '#bfb0ff' },
  { name: 'Spaceport Launch Pad', time: 170, accent: '#91ffee' },
  { name: 'Venetian Canal Carnival', time: 170, accent: '#f9a1cd' },
  { name: 'Cinema Palace Lobby', time: 170, accent: '#ffe29a' },
  { name: 'Autumn Cider Orchard', time: 170, accent: '#ffc282' },
];
export const MODES = [
  {name:'Classic Hunt',key:'C',blurb:'Full clock · 3 hints',clock:1,hints:3,multiplier:1,missTime:3,missPoints:25},
  {name:'Timed Blitz',key:'B',blurb:'Half time · 1 hint · 2×',clock:.5,hints:1,multiplier:2,missTime:3,missPoints:25},
  {name:'No-Hint Expert',key:'E',blurb:'1.5× points · lose 6s per miss',clock:1,hints:0,multiplier:1.5,missTime:6,missPoints:50},
  {name:'Daily Hunt',key:'D',blurb:'UTC daily order · 2 hints',clock:1,hints:2,multiplier:1,missTime:3,missPoints:25},
  {name:'Three Strikes',key:'T',blurb:'3 misses end play · 1 hint',clock:1,hints:1,multiplier:2,missTime:3,missPoints:25,limit:3},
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
export const modeButton = index => [52+index*238,130,224,62];
export const MAP_COLUMNS=6;
export const levelButton = index => [52+(index%MAP_COLUMNS)*198,238+Math.floor(index/MAP_COLUMNS)*106,186,96];
