// The Stairwell — eighty-seven stone steps winding up inside the tower.
// The oil can waits on a shelf halfway up; the lamp room waits at the top.

import { FIELD, LAYOUT, PALETTE } from '../config.js';
import { makeSeededRandom } from '../random.js';
import { paintGlow, paintVignette, paintWood, roundRect } from './paint-helpers.js';

/** Paint the stairwell. The steps spiral: wide at the bottom, narrow at the top. */
export function paintStairwell(ctx, state, t) {
  const random = makeSeededRandom(37);
  // Stone tower walls, cold blue-grey.
  const walls = ctx.createLinearGradient(0, LAYOUT.sceneTop, 0, LAYOUT.sceneBottom);
  walls.addColorStop(0, '#2e3242');
  walls.addColorStop(1, '#4a4450');
  ctx.fillStyle = walls;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, LAYOUT.sceneBottom - LAYOUT.sceneTop);
  // Mortar lines between the stones.
  ctx.strokeStyle = 'rgba(20, 16, 28, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i += 1) {
    const y = LAYOUT.sceneTop + 40 + i * 52;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(FIELD.width, y);
    ctx.stroke();
  }
  // Small round window, high up, with the dusk in it.
  ctx.fillStyle = '#c96f3f';
  ctx.beginPath();
  ctx.arc(640, 150, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2340';
  ctx.beginPath();
  ctx.arc(640, 150, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(652, 138, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2b2a33';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(640, 106);
  ctx.lineTo(640, 194);
  ctx.moveTo(596, 150);
  ctx.lineTo(684, 150);
  ctx.stroke();
  paintGlow(ctx, 640, 150, 80, 'rgba(255, 196, 110, 0.25)');
  // The spiral steps: alternating treads climbing to the lamp-room door.
  ctx.fillStyle = PALETTE.rockLight;
  for (let i = 0; i < 7; i += 1) {
    const y = 500 - i * 52;
    const w = 900 - i * 100;
    const x = (FIELD.width - w) / 2;
    ctx.fillRect(x, y, w, 26);
    ctx.fillStyle = i % 2 === 0 ? '#3d3844' : PALETTE.rockLight;
    ctx.fillRect(x, y + 26, w, 6);
    ctx.fillStyle = PALETTE.rockLight;
  }
  // Rope handrail along the left wall.
  ctx.strokeStyle = '#a97e4f';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(180, 520);
  ctx.quadraticCurveTo(420, 380, 700, 210);
  ctx.stroke();
  // Shelf halfway up, holding the oil can.
  paintWood(ctx, 180, 330, 190, 16, PALETTE.woodLight, PALETTE.woodDark);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(196, 346, 12, 40);
  ctx.fillRect(342, 346, 12, 40);
  if (!state.flags.oilTaken) {
    // The oil can, catching the window light.
    ctx.fillStyle = '#8a8f96';
    roundRect(ctx, 238, 268, 74, 62, 8);
    ctx.fill();
    ctx.fillStyle = '#6e7378';
    ctx.fillRect(296, 252, 26, 20);
    ctx.fillRect(238, 276, 14, 10);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(275, 300, 10, 0, Math.PI * 2);
    ctx.fill();
    paintGlow(ctx, 275, 300, 46, 'rgba(255, 217, 138, 0.4)');
  }
  // Lamp-room door at the top of the steps.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1120, 130, 110, 190);
  ctx.strokeStyle = PALETTE.woodPale;
  ctx.lineWidth = 4;
  ctx.strokeRect(1120, 130, 110, 190);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(1132, 146, 86, 66);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAMP', 1175, 172);
  ctx.fillText('ROOM', 1175, 192);
  // Door back down to the cottage.
  ctx.fillStyle = '#241a10';
  ctx.fillRect(40, 380, 90, 136);
  ctx.strokeStyle = PALETTE.woodPale;
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 380, 90, 136);
  paintVignette(ctx);
}

/** Hotspots of the stairwell. The shelf is the chain's oil-can link. */
export function stairwellHotspots(state) {
  // Order matters: hotspotAt checks this list back to front, so the rope
  // rail (which spans the wall behind the shelf) goes first, the shelf last
  // among the overlapping pair — the oil can wins its own click.
  return [
    {
      id: 'rope-rail', label: 'Rope Rail', verb: 'Look', x: 170, y: 200, w: 560, h: 330, standX: 420, standY: 500,
      look: 'A rope rail, worn smooth by eighty-seven steps’ worth of keepers’ hands.',
    },
    {
      id: 'oil-shelf', label: state.flags.oilTaken ? 'Empty Shelf' : 'Oil Can', verb: state.flags.oilTaken ? 'Look' : 'Take', x: 176, y: 244, w: 198, h: 142, standX: 280, standY: 500,
      look: state.flags.oilTaken
        ? 'The shelf is empty now, except for a ring of dust where the oil can stood.'
        : 'An oil can on the shelf, half full. Maren keeps it here, halfway up, “so the lamp never waits.”',
      takeItem: state.flags.oilTaken ? null : 'oilCan',
    },
    {
      id: 'lamp-room-door', label: 'Lamp Room Door', verb: 'Go', x: 1114, y: 124, w: 122, h: 202, standX: 1120, standY: 500,
      look: 'The door to the lamp room. Beyond it, the great lamp waits in the dark.',
      exitTo: 'lamp-room',
    },
    {
      id: 'cottage-door-down', label: 'Steps Down', verb: 'Go', x: 34, y: 374, w: 102, h: 142, standX: 90, standY: 512,
      look: 'The steps back down to the cottage, and Maren, and the fire.',
      exitTo: 'cottage',
    },
  ];
}
