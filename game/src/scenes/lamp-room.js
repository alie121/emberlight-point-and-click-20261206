// The Lamp Room — the climax. A great brass lamp under a glass lens, a crank,
// and the whole night sea beyond the glass. When it lights, the beam sweeps.

import { FIELD, LAYOUT, PALETTE } from '../config.js';
import { makeSeededRandom } from '../random.js';
import { outlinedText, paintGlow, paintVignette, roundRect } from './paint-helpers.js';

/** Paint the lamp room. `state.flags.lampLit` changes the whole room. */
export function paintLampRoom(ctx, state, t) {
  const lit = state.flags.lampLit;
  const random = makeSeededRandom(51);
  // Night sky through the glass, all around.
  const sky = ctx.createLinearGradient(0, LAYOUT.sceneTop, 0, LAYOUT.sceneBottom);
  sky.addColorStop(0, lit ? '#3a2f5e' : '#12182e');
  sky.addColorStop(1, lit ? '#c96f3f' : '#232c4a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, LAYOUT.sceneBottom - LAYOUT.sceneTop);
  ctx.fillStyle = 'rgba(255, 244, 214, 0.9)';
  for (let i = 0; i < 30; i += 1) {
    const x = 20 + random() * 1240;
    const y = LAYOUT.sceneTop + 10 + random() * 140;
    ctx.beginPath();
    ctx.arc(x, y, 1 + random() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // The sea far below, catching the beam when lit.
  ctx.fillStyle = '#16283a';
  ctx.fillRect(0, 420, FIELD.width, LAYOUT.sceneBottom - 420);
  if (lit) {
    const path = ctx.createLinearGradient(0, 420, 0, LAYOUT.sceneBottom);
    path.addColorStop(0, 'rgba(255, 217, 138, 0.9)');
    path.addColorStop(1, 'rgba(255, 217, 138, 0.12)');
    ctx.fillStyle = path;
    ctx.beginPath();
    ctx.moveTo(540, 420);
    ctx.lineTo(740, 420);
    ctx.lineTo(940, LAYOUT.sceneBottom);
    ctx.lineTo(340, LAYOUT.sceneBottom);
    ctx.closePath();
    ctx.fill();
    // Sparkles where the beam meets the water.
    ctx.fillStyle = 'rgba(255, 243, 196, 0.9)';
    const sparkle = makeSeededRandom(77);
    for (let i = 0; i < 14; i += 1) {
      const sx = 430 + sparkle() * 420;
      const sy = 432 + sparkle() * 110;
      ctx.fillRect(sx, sy, 14 + sparkle() * 18, 3);
    }
  }
  // The great lens: concentric glass rings around the lamp.
  const lensX = 640;
  const lensY = 300;
  ctx.strokeStyle = 'rgba(200, 220, 240, 0.5)';
  ctx.lineWidth = 5;
  for (let r = 150; r >= 60; r -= 30) {
    ctx.beginPath();
    ctx.arc(lensX, lensY, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // The beam, only when the lamp burns. Angle is fixed in shot mode.
  // Two layers — a wide faint wash and a bright core — plus three ray
  // streaks inside it, so it reads as a lighthouse beam, not a smudge.
  if (lit) {
    const angle = state.shotBeamAngle !== undefined ? state.shotBeamAngle : -0.5 + Math.sin(t * 0.25) * 0.45;
    const beamLength = 560;
    const bx = lensX + Math.cos(angle) * beamLength;
    const by = lensY + Math.sin(angle) * beamLength * 0.55;
    const wash = ctx.createLinearGradient(lensX, lensY, bx, by);
    wash.addColorStop(0, 'rgba(255, 243, 196, 0.55)');
    wash.addColorStop(1, 'rgba(255, 243, 196, 0)');
    ctx.fillStyle = wash;
    ctx.beginPath();
    ctx.moveTo(lensX, lensY - 44);
    ctx.lineTo(bx, by - 150);
    ctx.lineTo(bx, by + 150);
    ctx.lineTo(lensX, lensY + 44);
    ctx.closePath();
    ctx.fill();
    const beam = ctx.createLinearGradient(lensX, lensY, bx, by);
    beam.addColorStop(0, 'rgba(255, 243, 196, 0.95)');
    beam.addColorStop(1, 'rgba(255, 243, 196, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(lensX, lensY - 26);
    ctx.lineTo(bx, by - 90);
    ctx.lineTo(bx, by + 90);
    ctx.lineTo(lensX, lensY + 26);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 243, 196, 0.75)';
    ctx.lineWidth = 5;
    for (const off of [-52, 0, 52]) {
      ctx.beginPath();
      ctx.moveTo(lensX + 10, lensY + off * 0.3);
      ctx.lineTo(bx - 40, by + off);
      ctx.stroke();
    }
    paintGlow(ctx, lensX, lensY, 300, 'rgba(255, 217, 138, 0.7)');
  }
  // The brass lamp itself, centre stage.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(616, 330, 48, 70);
  ctx.fillStyle = '#c9a35f';
  ctx.fillRect(600, 400, 80, 26);
  ctx.beginPath();
  ctx.moveTo(600, 426);
  ctx.lineTo(680, 426);
  ctx.lineTo(692, 470);
  ctx.lineTo(588, 470);
  ctx.closePath();
  ctx.fill();
  // The flame: a small pilot when oiled, a great tongue when lit.
  if (lit) {
    const flick = Math.sin(t * 7) * 6;
    paintGlow(ctx, lensX, lensY, 120, 'rgba(255, 217, 138, 0.8)');
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath();
    ctx.moveTo(612, 330);
    ctx.quadraticCurveTo(622, 268 + flick, 640, 258 + flick);
    ctx.quadraticCurveTo(658, 268 + flick, 668, 330);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.lampHot;
    ctx.beginPath();
    ctx.moveTo(626, 330);
    ctx.quadraticCurveTo(632, 292 + flick, 640, 286 + flick);
    ctx.quadraticCurveTo(648, 292 + flick, 654, 330);
    ctx.closePath();
    ctx.fill();
  } else if (state.flags.lampOiled) {
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath();
    ctx.ellipse(640, 322, 8, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#3a3a3a';
    ctx.beginPath();
    ctx.ellipse(640, 322, 7, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The crank, right of the lamp.
  ctx.fillStyle = '#6e7378';
  ctx.beginPath();
  ctx.arc(830, 400, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a8f96';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(830, 400);
  ctx.lineTo(872, 356);
  ctx.stroke();
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(866, 340, 14, 34);
  // Brass floor plates and the stair hatch, bottom left.
  ctx.fillStyle = '#4a3d2a';
  ctx.fillRect(0, 470, FIELD.width, LAYOUT.sceneBottom - 470);
  ctx.strokeStyle = 'rgba(201, 163, 95, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(200 + i * 180, 470);
    ctx.lineTo(200 + i * 180, LAYOUT.sceneBottom);
    ctx.stroke();
  }
  ctx.fillStyle = '#2c1c10';
  roundRect(ctx, 60, 470, 150, 86, 8);
  ctx.fill();
  paintVignette(ctx);
  // The DOWN pill is drawn AFTER the vignette: the vignette darkens the
  // corners by up to 0.45 and this pill sits in the bottom-left corner, so
  // drawing it before the vignette left it the dimmest element in the frame
  // (v2). Lighter bronze fill, thick gold border, brighter and larger text.
  ctx.fillStyle = '#6b4d1f';
  roundRect(ctx, 72, 496, 126, 36, 8);
  ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 3;
  ctx.stroke();
  outlinedText(ctx, 'DOWN ↓', 135, 521, 'bold 20px "Trebuchet MS", sans-serif', '#ffedb8', 'center');
}

/** Hotspots of the lamp room. The lamp is the chain's final link. */
export function lampRoomHotspots(state) {
  // Order matters: hotspotAt checks this list back to front, so the lamp —
  // the chain's final link — goes last and wins a click over the lens behind it.
  return [
    {
      id: 'lens', label: 'The Lens', verb: 'Look', x: 470, y: 130, w: 340, h: 340, standX: 480, standY: 512,
      look: 'A lens of a hundred glass rings. It takes one small flame and throws it twenty miles.',
    },
    {
      id: 'crank', label: 'The Crank', verb: 'Turn', x: 800, y: 330, w: 110, h: 100, standX: 860, standY: 512,
      look: 'The crank that turns the lens. It moves, stiffly, with a sound like an old door clearing its throat.',
    },
    {
      id: 'hatch-down', label: 'Hatch Down', verb: 'Go', x: 54, y: 464, w: 162, h: 92, standX: 140, standY: 512,
      look: 'The hatch back down the stairwell, to Maren and the fire.',
      exitTo: 'stairwell',
    },
    {
      id: 'lamp', label: state.flags.lampLit ? 'The Lamp — burning' : state.flags.lampOiled ? 'The Lamp — oiled' : 'The Great Lamp', verb: state.flags.lampLit ? 'Look' : 'Use', x: 560, y: 220, w: 160, h: 250, standX: 700, standY: 512,
      look: state.flags.lampLit
        ? 'The lamp burns gold. Its beam turns slow across the sea, the way it did when Tomas was alive.'
        : state.flags.lampOiled
          ? 'The lamp is oiled, its wick dark and waiting. One match, and the night ends.'
          : 'The great lamp, cold and dark. Its tank is dry; its wick has not burned in years.',
    },
  ];
}
