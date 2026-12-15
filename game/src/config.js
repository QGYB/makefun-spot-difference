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
];
export const CONTROLS = {
  hint: [874, 715, 116, 43],
  pause: [1001, 715, 104, 43],
  mute: [1116, 715, 114, 43],
  primary: [510, 465, 260, 47],
  home: [534, 530, 212, 40],
  clearPrimary: [850, 715, 198, 43],
  clearHome: [1060, 715, 170, 43],
};
export const levelButton = index => [57 + index * 234, 696, 230, 55];
