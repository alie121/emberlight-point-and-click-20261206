// Shared painting helpers for the four rooms: dusk skies, seas, wood, glows and
// legible outlined text. Every scene is drawn with these, so the art voice stays
// one voice across the island.

import { FIELD, LAYOUT, PALETTE } from '../config.js';

/** Fill the sky band with the dusk gradient and a low sun-glow. */
export function paintDuskSky(ctx, horizonY) {
  const sky = ctx.createLinearGradient(0, LAYOUT.sceneTop, 0, horizonY);
  sky.addColorStop(0, PALETTE.duskSkyTop);
  sky.addColorStop(0.55, PALETTE.duskSkyMid);
  sky.addColorStop(1, PALETTE.duskSkyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, horizonY - LAYOUT.sceneTop);
  const glow = ctx.createRadialGradient(1010, horizonY - 30, 8, 1010, horizonY - 30, 260);
  glow.addColorStop(0, 'rgba(255, 196, 110, 0.85)');
  glow.addColorStop(1, 'rgba(255, 196, 110, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(700, horizonY - 300, 580, 340);
}

/** A scatter of early stars, fixed by the seeded generator. */
export function paintStars(ctx, random, count) {
  ctx.fillStyle = 'rgba(255, 244, 214, 0.9)';
  for (let i = 0; i < count; i += 1) {
    const x = 30 + random() * 1180;
    const y = LAYOUT.sceneTop + 8 + random() * 120;
    const r = 0.8 + random() * 1.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The sea: dark water, a lit path under the sun, slow wave strokes. */
export function paintSea(ctx, topY, bottomY, lit) {
  const sea = ctx.createLinearGradient(0, topY, 0, bottomY);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, topY, FIELD.width, bottomY - topY);
  if (lit) {
    const path = ctx.createLinearGradient(0, topY, 0, bottomY);
    path.addColorStop(0, 'rgba(255, 217, 138, 0.75)');
    path.addColorStop(1, 'rgba(255, 217, 138, 0.08)');
    ctx.fillStyle = path;
    ctx.beginPath();
    ctx.moveTo(930, topY);
    ctx.lineTo(1090, topY);
    ctx.lineTo(1240, bottomY);
    ctx.lineTo(780, bottomY);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255, 240, 200, 0.22)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const y = topY + 14 + i * 16;
    ctx.beginPath();
    ctx.moveTo(60 + i * 40, y);
    ctx.quadraticCurveTo(300 + i * 60, y - 6, 560 + i * 50, y);
    ctx.stroke();
  }
}

/** Rocky ground band with a few pale stones. */
export function paintRockGround(ctx, random, topY, bottomY) {
  const ground = ctx.createLinearGradient(0, topY, 0, bottomY);
  ground.addColorStop(0, PALETTE.rockLight);
  ground.addColorStop(1, PALETTE.rockDark);
  ctx.fillStyle = ground;
  ctx.fillRect(0, topY, FIELD.width, bottomY - topY);
  ctx.fillStyle = 'rgba(216, 196, 154, 0.35)';
  for (let i = 0; i < 14; i += 1) {
    const x = 20 + random() * 1240;
    const y = topY + 12 + random() * (bottomY - topY - 30);
    ctx.beginPath();
    ctx.ellipse(x, y, 4 + random() * 10, 3 + random() * 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** A wooden plank wall or floor, with grain lines. */
export function paintWood(ctx, x, y, w, h, base, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  const planks = Math.max(2, Math.floor(h / 34));
  for (let i = 1; i < planks; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x, y + (h / planks) * i);
    ctx.lineTo(x + w, y + (h / planks) * i);
    ctx.stroke();
  }
}

/** Soft radial glow, for lamps, windows and hotspot highlights. */
export function paintGlow(ctx, x, y, radius, colour) {
  const glow = ctx.createRadialGradient(x, y, 4, x, y, radius);
  glow.addColorStop(0, colour);
  glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

/** A dark vignette so the scene edges read as painted, not flat. */
export function paintVignette(ctx) {
  const v = ctx.createRadialGradient(640, 330, 260, 640, 330, 760);
  v.addColorStop(0, 'rgba(0, 0, 0, 0)');
  v.addColorStop(1, 'rgba(10, 6, 18, 0.45)');
  ctx.fillStyle = v;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, LAYOUT.sceneBottom - LAYOUT.sceneTop);
}

/** Bright text with a dark outline, readable when the shot is shrunk. */
export function outlinedText(ctx, text, x, y, font, fill, align = 'left') {
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(12, 8, 20, 0.9)';
  ctx.lineJoin = 'round';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

/** A rounded rectangle path, for panels, signs and windows. */
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Three gulls, fixed in the sky, with a slow wing bob from time `t`. */
export function paintGulls(ctx, t, spots) {
  ctx.strokeStyle = 'rgba(20, 16, 28, 0.85)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [gx, gy, size] of spots) {
    const flap = Math.sin(t * 1.4 + gx) * 4;
    ctx.beginPath();
    ctx.moveTo(gx - size, gy + flap);
    ctx.quadraticCurveTo(gx, gy - 6, gx, gy);
    ctx.quadraticCurveTo(gx, gy - 6, gx + size, gy + flap);
    ctx.stroke();
  }
}
