// The Dock — where Wren arrives. Low tide, a beached rowboat, gulls, and the
// cottage path climbing the rock. The sea is the room's focal point.

import { FIELD, LAYOUT, PALETTE } from '../config.js';
import { makeSeededRandom } from '../random.js';
import { paintDuskSky, paintStars, paintSea, paintRockGround, paintWood, paintGlow, paintVignette, paintGulls, roundRect } from './paint-helpers.js';

/** Paint the dock scene. `state` carries flags; `t` is frozen in shot mode. */
export function paintDock(ctx, state, t) {
  const random = makeSeededRandom(11);
  paintDuskSky(ctx, 330);
  paintStars(ctx, random, 26);
  // Low sun disc over the water.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(1010, 318, 26, 0, Math.PI * 2);
  ctx.fill();
  paintSea(ctx, 330, 440, state.flags.lampLit);
  paintGulls(ctx, t, [[300, 130, 14], [420, 100, 11], [180, 170, 9]]);
  paintRockGround(ctx, random, 440, LAYOUT.sceneBottom);
  // Wooden jetty planks leading to the water.
  paintWood(ctx, 90, 448, 260, 108, PALETTE.woodDark, '#2c1c10');
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(90, 448, 260, 6);
  // The beached rowboat, hull up on the stones.
  ctx.save();
  ctx.translate(430, 470);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.beginPath();
  ctx.moveTo(-110, 0);
  ctx.quadraticCurveTo(0, -34, 110, 0);
  ctx.quadraticCurveTo(0, 26, -110, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(-84, -8, 168, 10);
  ctx.fillRect(-30, -8, 12, 10);
  ctx.fillRect(24, -8, 12, 10);
  ctx.restore();
  // Tide pool, catching the last light.
  ctx.fillStyle = '#7fb2c9';
  ctx.beginPath();
  ctx.ellipse(760, 500, 92, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 240, 200, 0.5)';
  ctx.beginPath();
  ctx.ellipse(748, 496, 46, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Signpost pointing up the cottage path.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1050, 380, 14, 132);
  ctx.fillStyle = PALETTE.woodPale;
  roundRect(ctx, 1000, 372, 116, 30, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 17px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KEEPER ↑', 1058, 392);
  // Cottage path and its warm doorway, far right.
  ctx.fillStyle = '#5d4a33';
  ctx.beginPath();
  ctx.moveTo(1120, LAYOUT.sceneBottom);
  ctx.lineTo(1180, 470);
  ctx.lineTo(1280, 470);
  ctx.lineTo(1280, LAYOUT.sceneBottom);
  ctx.closePath();
  ctx.fill();
  paintGlow(ctx, 1236, 452, 60, 'rgba(255, 217, 138, 0.55)');
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(1212, 420, 48, 92);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(1220, 430, 32, 40);
  paintVignette(ctx);
}

/** Hotspots of the dock, with where Wren stands to use each one. */
export function dockHotspots(state) {
  return [
    {
      id: 'rowboat', label: 'Rowboat', verb: 'Look', x: 300, y: 430, w: 260, h: 70, standX: 430, standY: 500,
      look: state.flags.boatSeen
        ? 'The rowboat again. Its oars are shipped, its painter tied — nobody rows out after dark.'
        : 'A rowboat, beached by the low tide. Under its seat: nothing but a crab and old rope.',
    },
    {
      id: 'tide-pool', label: 'Tide Pool', verb: 'Look', x: 660, y: 478, w: 200, h: 44, standX: 760, standY: 512,
      look: 'A tide pool full of sky. A starfish holds still, as if it were listening too.',
    },
    {
      id: 'signpost', label: 'Signpost', verb: 'Read', x: 996, y: 366, w: 124, h: 146, standX: 1058, standY: 512,
      look: 'KEEPER, it says, with an arrow up the hill. Beneath, scratched small: M. — thirty years.',
    },
    {
      id: 'cottage-door', label: 'Cottage Path', verb: 'Go', x: 1116, y: 410, w: 164, h: 146, standX: 1180, standY: 512,
      look: 'The path climbs to the keeper’s cottage. A lamp burns in its window.',
      exitTo: 'cottage',
    },
  ];
}
