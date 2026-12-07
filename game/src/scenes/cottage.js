// The Keeper's Cottage — the game's heart. Maren by the fire, her brother's
// photograph on the wall, the locked stairwell door, and the letter's delivery.

import { FIELD, LAYOUT, PALETTE } from '../config.js';
import { makeSeededRandom } from '../random.js';
import { outlinedText, paintGlow, paintVignette, paintWood, roundRect } from './paint-helpers.js';

/** Paint the cottage interior. Maren herself is drawn by entities/maren.js. */
export function paintCottage(ctx, state, t) {
  const random = makeSeededRandom(23);
  // Plaster walls, warm in the firelight.
  const walls = ctx.createLinearGradient(0, LAYOUT.sceneTop, 0, LAYOUT.sceneBottom);
  walls.addColorStop(0, '#6b543a');
  walls.addColorStop(1, PALETTE.plaster);
  ctx.fillStyle = walls;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, LAYOUT.sceneBottom - LAYOUT.sceneTop);
  // Timber beams across the ceiling.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, 18);
  ctx.fillRect(320, LAYOUT.sceneTop, 22, 150);
  ctx.fillRect(880, LAYOUT.sceneTop, 22, 150);
  // Window on the night sea, left.
  ctx.fillStyle = '#1c2340';
  roundRect(ctx, 70, 130, 190, 150, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(165, 130);
  ctx.lineTo(165, 280);
  ctx.moveTo(70, 205);
  ctx.lineTo(260, 205);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(215, 168, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3d6a80';
  ctx.fillRect(78, 240, 174, 32);
  // The photograph of Maren's brother, centre wall.
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(566, 120, 148, 118);
  ctx.fillStyle = '#e8d9ac';
  ctx.fillRect(576, 130, 128, 98);
  ctx.fillStyle = '#4a6a80';
  ctx.fillRect(576, 130, 128, 52);
  ctx.fillStyle = '#d8c49a';
  ctx.beginPath();
  ctx.arc(640, 196, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(628, 168, 24, 10);
  ctx.fillStyle = '#3a2417';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Tomas, 1962', 640, 222);
  // A framed tide chart on the bare wall left of the photograph: the
  // island's coastline, a dotted sailing route, a compass rose. Maren
  // has watched this tide for thirty years.
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(350, 128, 170, 120);
  ctx.fillStyle = '#d8c49a';
  ctx.fillRect(358, 136, 154, 104);
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(366, 226);
  ctx.quadraticCurveTo(400, 190, 420, 200);
  ctx.quadraticCurveTo(440, 210, 470, 176);
  ctx.quadraticCurveTo(490, 156, 504, 168);
  ctx.stroke();
  ctx.fillStyle = '#3a6a80';
  ctx.beginPath();
  ctx.moveTo(366, 226);
  ctx.quadraticCurveTo(400, 190, 420, 200);
  ctx.quadraticCurveTo(440, 210, 470, 176);
  ctx.quadraticCurveTo(490, 156, 504, 168);
  ctx.lineTo(504, 232);
  ctx.lineTo(366, 232);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(392, 168, 4, 0, Math.PI * 2);
  ctx.arc(478, 196, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.moveTo(392, 168);
  ctx.quadraticCurveTo(430, 150, 478, 196);
  ctx.stroke();
  ctx.setLineDash([]);
  // Compass rose, top right of the chart.
  ctx.save();
  ctx.translate(492, 150);
  ctx.fillStyle = '#8a2e2e';
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(3, 0);
  ctx.lineTo(0, 12);
  ctx.lineTo(-3, 0);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  ctx.lineTo(0, 3);
  ctx.lineTo(12, 0);
  ctx.lineTo(0, -3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // A shelf right of the photograph: a ship in a bottle, and two jars
  // of lamp oil and dried herbs — the keeper's small stores.
  paintWood(ctx, 738, 208, 134, 12, PALETTE.woodLight, PALETTE.woodDark);
  ctx.fillStyle = '#5a6a72';
  ctx.beginPath();
  ctx.arc(762, 188, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(232, 217, 172, 0.85)';
  ctx.beginPath();
  ctx.arc(762, 188, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2417';
  ctx.beginPath();
  ctx.moveTo(752, 190);
  ctx.lineTo(772, 190);
  ctx.lineTo(768, 184);
  ctx.lineTo(756, 184);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(760, 176, 3, 10);
  ctx.fillStyle = '#7a6a4a';
  roundRect(ctx, 796, 176, 24, 32, 4);
  ctx.fill();
  ctx.fillStyle = '#4a6a3a';
  roundRect(ctx, 828, 182, 22, 26, 4);
  ctx.fill();
  // Maren's oilskin coat and sou'wester hat on pegs above the drawer
  // cabinet — the gear she wears to climb the tower in a gale.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(920, 158, 84, 8);
  ctx.fillStyle = '#c9a35f';
  ctx.beginPath();
  ctx.arc(940, 168, 4, 0, Math.PI * 2);
  ctx.arc(982, 168, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a4436';
  ctx.beginPath();
  ctx.ellipse(982, 186, 26, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(982, 180, 14, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#3a3a2e';
  ctx.beginPath();
  ctx.moveTo(922, 176);
  ctx.quadraticCurveTo(916, 240, 924, 300);
  ctx.lineTo(962, 300);
  ctx.quadraticCurveTo(968, 240, 960, 176);
  ctx.quadraticCurveTo(941, 166, 922, 176);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2c2820';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(930, 220);
  ctx.lineTo(954, 220);
  ctx.moveTo(930, 260);
  ctx.lineTo(956, 260);
  ctx.stroke();
  // Fireplace, right, with a living fire.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(1010, 300, 190, 120);
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(1040, 340, 130, 80);
  const flicker = 1 + Math.sin(t * 6) * 0.12;
  paintGlow(ctx, 1105, 380, 90 * flicker, 'rgba(255, 154, 60, 0.5)');
  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath();
  ctx.moveTo(1075, 420);
  ctx.quadraticCurveTo(1085, 360 * flicker, 1105, 352);
  ctx.quadraticCurveTo(1125, 360 * flicker, 1135, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.moveTo(1090, 420);
  ctx.quadraticCurveTo(1098, 380, 1105, 376);
  ctx.quadraticCurveTo(1112, 380, 1120, 420);
  ctx.closePath();
  ctx.fill();
  // Wooden floor.
  paintWood(ctx, 0, 470, FIELD.width, LAYOUT.sceneBottom - 470, '#6a4a28', '#3a2712');
  // Rug under Maren's chair.
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(640, 528, 190, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 528, 160, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Drawer cabinet, left of the fire.
  ctx.fillStyle = PALETTE.woodLight;
  roundRect(ctx, 900, 400, 90, 116, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(900, 438);
  ctx.lineTo(990, 438);
  ctx.moveTo(900, 476);
  ctx.lineTo(990, 476);
  ctx.stroke();
  ctx.fillStyle = '#c9a35f';
  ctx.beginPath();
  ctx.arc(945, 419, 5, 0, Math.PI * 2);
  ctx.arc(945, 457, 5, 0, Math.PI * 2);
  ctx.arc(945, 495, 5, 0, Math.PI * 2);
  ctx.fill();
  // Stairwell door, far right — locked until the brass key turns.
  ctx.fillStyle = state.flags.stairwellUnlocked ? '#3a2712' : PALETTE.woodDark;
  ctx.fillRect(1190, 180, 90, 336);
  ctx.strokeStyle = PALETTE.woodPale;
  ctx.lineWidth = 4;
  ctx.strokeRect(1190, 180, 90, 336);
  ctx.fillStyle = state.flags.stairwellUnlocked ? '#ffd98a' : '#c9a35f';
  ctx.beginPath();
  ctx.arc(state.flags.stairwellUnlocked ? 1272 : 1204, 350, 7, 0, Math.PI * 2);
  ctx.fill();
  if (!state.flags.stairwellUnlocked) {
    ctx.fillStyle = 'rgba(16, 12, 26, 0.9)';
    roundRect(ctx, 1192, 138, 86, 30, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.dialogueEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
    outlinedText(ctx, 'LOCKED', 1235, 160, 'bold 17px "Trebuchet MS", sans-serif', '#ffd98a', 'center');
  }
  // Door back to the dock, far left.
  ctx.fillStyle = '#3a2712';
  ctx.fillRect(0, 220, 46, 296);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(8, 240, 30, 60);
  paintVignette(ctx);
}

/** Hotspots of the cottage. Maren is the NPC; the door is the chain's lock. */
export function cottageHotspots(state) {
  const spots = [
    {
      id: 'maren', label: 'Maren, the Keeper', verb: 'Talk', x: 560, y: 300, w: 170, h: 212, standX: 700, standY: 512,
      look: 'Maren, the lighthouse keeper. Grey braid, oilskin shawl, eyes that have watched thirty years of tide.',
    },
    {
      id: 'photograph', label: 'Photograph', verb: 'Look', x: 560, y: 112, w: 160, h: 130, standX: 640, standY: 512,
      look: state.flags.photoSeen
        ? 'Tomas, 1962. Maren’s brother, lost at sea the year the lamp first went dark.'
        : 'A framed photograph: a young sailor, smiling. “Tomas, 1962,” it says beneath.',
    },
    {
      id: 'drawer', label: 'Drawer', verb: 'Open', x: 894, y: 394, w: 102, h: 128, standX: 940, standY: 512,
      look: 'The drawer holds Maren’s letters — every one answered, except the one Wren carries.',
    },
    {
      id: 'fireplace', label: 'Fireplace', verb: 'Look', x: 1004, y: 296, w: 202, h: 130, standX: 1080, standY: 512,
      look: 'A small fire, burning low. Maren keeps it for the kettle, not the cold.',
    },
    {
      id: 'stairwell-door', label: state.flags.stairwellUnlocked ? 'Stairwell Door — open' : 'Stairwell Door — locked', verb: state.flags.stairwellUnlocked ? 'Go' : 'Unlock', x: 1184, y: 160, w: 96, h: 356, standX: 1160, standY: 512,
      look: state.flags.stairwellUnlocked
        ? 'The stairwell door stands open. Eighty-seven steps climb to the lamp.'
        : 'The stairwell door, locked. The key hangs — no, it does not hang. Maren keeps it.',
      exitTo: state.flags.stairwellUnlocked ? 'stairwell' : null,
    },
    {
      id: 'dock-door', label: 'Door to the Dock', verb: 'Go', x: 0, y: 214, w: 52, h: 302, standX: 80, standY: 512,
      look: 'The door back out to the dock and the low tide.',
      exitTo: 'dock',
    },
  ];
  return spots;
}
