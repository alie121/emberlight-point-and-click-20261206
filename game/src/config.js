// EMBERLIGHT — every tuning number, colour and layout constant in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales the canvas
// to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** Layout bands, top to bottom: HUD bar, painted scene, dialogue, inventory. */
export const LAYOUT = {
  hudHeight: 46,
  sceneTop: 46,
  sceneBottom: 556,
  dialogueTop: 556,
  dialogueHeight: 92,
  inventoryTop: 648,
  inventoryHeight: 72,
  groundY: 512,
};

export const WALK = { speed: 300, arriveDistance: 6, bobHeight: 4 };

export const PALETTE = {
  duskSkyTop: '#1c2340',
  duskSkyMid: '#4a3a63',
  duskSkyLow: '#c96f3f',
  seaDeep: '#1d3247',
  seaLight: '#3d6a80',
  rockDark: '#2b2a33',
  rockLight: '#4a4450',
  woodDark: '#4a3220',
  woodLight: '#7a5230',
  woodPale: '#a97e4f',
  plaster: '#d8c49a',
  plasterShadow: '#9a7f56',
  lampGlow: '#ffd98a',
  lampHot: '#fff3c4',
  ember: '#ff9a3c',
  ink: '#14101c',
  paper: '#fff6dd',
  paperDim: '#e8d9ac',
  dialogueBg: 'rgba(16, 12, 26, 0.92)',
  dialogueEdge: '#c9a35f',
  hotspotGlow: 'rgba(255, 217, 138, 0.85)',
  textBright: '#fff6dd',
  textMuted: '#cbbd97',
  wrenCloak: '#2e7f7a',
  wrenCloakDark: '#1e5753',
  wrenHair: '#3a2417',
  wrenSkin: '#e8b98d',
  marenShawl: '#6e5a8a',
  marenShawlDark: '#4a3d61',
  marenSkin: '#d9a87e',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';

/** Minimum readable sizes: dialogue 22, labels 18, inventory 17, HUD 20. */
export const TEXT = {
  dialogue: 22,
  dialogueName: 19,
  hotspotLabel: 18,
  inventoryName: 17,
  hudRoom: 21,
  hudObjective: 17,
  feedback: 20,
  endingTitle: 40,
  endingBody: 22,
};

export const ROOMS = ['dock', 'cottage', 'stairwell', 'lamp-room'];

export const ROOM_TITLES = {
  dock: 'THE DOCK — low tide',
  cottage: "THE KEEPER'S COTTAGE",
  stairwell: 'THE STAIRWELL — 87 steps up',
  'lamp-room': 'THE LAMP ROOM',
};

/** Where the best (finished) state is kept between visits, this browser only. */
export const SAVE_KEY = 'emberlight.save.v1';
