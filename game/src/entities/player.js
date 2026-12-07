// Wren, the letter-carrier: a young figure in a teal cloak with a satchel,
// drawn to read by silhouette — cloak, bun, satchel strap, boots.

import { PALETTE } from '../config.js';

/** Wren's height in pixels, head to boots: big enough to read at a glance. */
export const WREN_HEIGHT = 150;

/**
 * Draw Wren standing at (x, groundY), facing `facing` (1 right, -1 left).
 * `walkPhase` bobs the cloak and swings the legs while walking.
 * `opts` carries the life: t (seconds, for breathing/blink/sway),
 * smiling, lean (radians toward the facing direction), pouring (arm
 * reaching out), tilt (head tilt, radians — a listening nod).
 */
export function drawWren(ctx, x, groundY, facing, walkPhase, walking, opts = {}) {
  const t = opts.t ?? 0;
  // Breathing: a slow rise and fall of the whole figure, plus a cloak sway.
  const breath = Math.sin(t * 1.6) * 1.2;
  const sway = Math.sin(t * 1.1 + 0.6) * 2;
  const bob = walking ? Math.sin(walkPhase) * 3 : breath;
  const legSwing = walking ? Math.sin(walkPhase) * 7 : 0;
  // A blink every ~3.7 s, eyes shut for a tenth of a second. Wren's cycle
  // is offset from Maren's so they never blink in unison.
  const blinkPhase = (t + 1.3) % 3.7;
  const blinking = blinkPhase < 0.12;
  const lean = opts.lean || 0;
  ctx.save();
  ctx.translate(x, groundY + bob * 0.3);
  ctx.scale(facing, 1);
  if (lean) ctx.rotate(lean);
  // Shadow.
  ctx.fillStyle = 'rgba(10, 6, 18, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Boots and legs.
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(-14 + legSwing, -26, 12, 26);
  ctx.fillRect(4 - legSwing, -26, 12, 26);
  // Cloak: the teal silhouette, hem swaying with the breath.
  ctx.fillStyle = PALETTE.wrenCloak;
  ctx.beginPath();
  ctx.moveTo(-26 + sway * 0.4, -4);
  ctx.quadraticCurveTo(-30 + sway, -84, -14, -108);
  ctx.lineTo(14, -108);
  ctx.quadraticCurveTo(30 - sway, -84, 26 - sway * 0.4, -4);
  ctx.quadraticCurveTo(0, 4, -26 + sway * 0.4, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.wrenCloakDark;
  ctx.beginPath();
  ctx.moveTo(-26, -4);
  ctx.quadraticCurveTo(-28, -60, -16, -100);
  ctx.lineTo(-6, -100);
  ctx.quadraticCurveTo(-14, -50, -12, -2);
  ctx.closePath();
  ctx.fill();
  // Satchel strap and satchel, swaying a touch with the walk.
  ctx.strokeStyle = '#6a4a28';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-12, -102);
  ctx.lineTo(16 + sway * 0.5, -62);
  ctx.stroke();
  ctx.fillStyle = '#8a6a3f';
  ctx.fillRect(8 + sway * 0.5, -68, 26, 22);
  ctx.fillStyle = '#c9a35f';
  ctx.fillRect(8 + sway * 0.5, -68, 26, 6);
  // Arms: swinging with the walk, or reaching out while pouring.
  ctx.fillStyle = PALETTE.wrenCloak;
  if (opts.pouring) {
    // Front arm stretched toward the lamp; back arm braced low.
    ctx.save();
    ctx.translate(20, -96);
    ctx.rotate(1.15);
    ctx.fillRect(0, -5, 40, 10);
    ctx.restore();
    ctx.fillRect(-30, -96, 10, 44);
  } else {
    const armSwing = walking ? Math.sin(walkPhase) * 6 : Math.sin(t * 1.6) * 1.5;
    ctx.fillRect(-30 - armSwing * 0.4, -96, 10, 44);
    ctx.fillRect(20 + armSwing * 0.4, -96, 10, 44);
  }
  // Head, hair bun, face — with eyes that blink and a smile for the ending.
  ctx.save();
  ctx.translate(0, -124);
  if (opts.tilt) ctx.rotate(opts.tilt);
  ctx.fillStyle = PALETTE.wrenSkin;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.wrenHair;
  ctx.beginPath();
  ctx.arc(-2, -8, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-8, -18, 8, 0, Math.PI * 2);
  ctx.fill();
  // Eyes: dark dots, or short shut lines while blinking.
  ctx.fillStyle = '#241a10';
  if (blinking) {
    ctx.fillRect(-9, -2, 6, 2);
    ctx.fillRect(3, -2, 6, 2);
  } else {
    ctx.beginPath();
    ctx.arc(-6, -2, 2.6, 0, Math.PI * 2);
    ctx.arc(6, -2, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // A small smile once the lamp is lit; a flat mouth before that.
  ctx.strokeStyle = '#7a3a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (opts.smiling) {
    ctx.arc(0, 4, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  } else {
    ctx.moveTo(-4, 8);
    ctx.lineTo(4, 8);
  }
  ctx.stroke();
  ctx.restore();
  // The letter, tucked at the cloak — a pale corner always visible
  // while Wren still carries it, gone once it is given to Maren.
  if (opts.hasLetter !== false) {
    ctx.fillStyle = '#fff6dd';
    ctx.fillRect(14, -52, 12, 16);
  }
  ctx.restore();
}

/** Step Wren toward `targetX`; returns true while still walking. */
export function stepWrenWalk(player, dt, speed) {
  const dx = player.targetX - player.x;
  if (Math.abs(dx) <= 6) {
    player.x = player.targetX;
    player.walking = false;
    return false;
  }
  const step = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
  player.x += step;
  player.facing = Math.sign(dx);
  player.walking = true;
  player.walkPhase += dt * 11;
  return true;
}
