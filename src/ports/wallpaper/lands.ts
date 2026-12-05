// The land shapes of the Samaritan wallpaper's map. x, y, r: centre and radius as fractions of the picture
// (r of its height). phases, angle and step are the values Python's random.Random(7) hands out in this order,
// kept as a table so every run in every runtime draws the same map: four uniform(0, tau) phases for the waves
// of the outline, uniform(-35, 35) degrees for the street grid's angle, uniform(15, 24) for its spacing.
export interface Land { x: number; y: number; r: number; phases: [number, number, number, number]; angle: number; step: number }

export const LANDS: Land[] = [
  { x: 0.30, y: 0.34, r: 0.30, phases: [2.034701269983068, 0.9478133132026084, 4.089941916940695, 0.45513061209615324], angle: 2.511740301468244, step: 18.29120025221327 },
  { x: 0.66, y: 0.30, r: 0.26, phases: [0.3644179919766519, 3.188312743113666, 0.2355921702057036, 2.7246761881093495], angle: -30.110120349776675, step: 15.816417120094785 },
  { x: 0.58, y: 0.72, r: 0.30, phases: [2.6673327318360354, 5.195265120949573, 0.7778706632954712, 1.4026517824087774], angle: 8.920325568391249, step: 23.52938048211305 },
  { x: 0.16, y: 0.80, r: 0.20, phases: [3.6260447674834833, 2.492416929970806, 6.133991735520491, 0.2926876144265255], angle: 25.092792133407563, step: 17.606483576985084 },
  { x: 0.90, y: 0.62, r: 0.16, phases: [0.906381420237418, 0.7401104595938038, 1.9382484647292315, 5.127873148424952], angle: -22.349153405324376, step: 20.234401472962197 },
];
