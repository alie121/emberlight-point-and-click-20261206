// Maren, the lighthouse keeper: an old woman in a plum shawl with a grey braid
// and a lantern at her feet. Her dialogue changes with the story flags —
// she remembers what the player did, and says so out loud.

import { PALETTE } from '../config.js';
import { marenRemembersLine } from '../systems/story-flags.js';

/** Maren's height in pixels: taller than Wren, bent a little by the years. */
export const MAREN_HEIGHT = 168;

/**
 * Draw Maren at (x, groundY). `opts` carries the life:
 * t (seconds, for breathing/blink/braid sway), gesturing (one hand raised
 * while she speaks), softened (she has the letter — she smiles, her head
 * tilts, her hands hold the envelope), standing (on her feet for the
 * ending, no chair, no lantern), lookingUp (head tipped back at the lamp).
 */
export function drawMaren(ctx, x, groundY, t, opts = {}) {
  // Breathing: the shawl rises and falls; the braid sways with it.
  const breath = Math.sin(t * 1.1) * 1.6;
  const sway = Math.sin(t * 0.8) * 1.5;
  const braidSway = Math.sin(t * 0.9 + 1.0) * 3;
  // A blink every ~4.3 s, eyes shut for a tenth of a second.
  const blinking = (t % 4.3) < 0.12;
  const standing = !!opts.standing;
  ctx.save();
  ctx.translate(x, groundY + breath * 0.3);
  // Shadow.
  ctx.fillStyle = 'rgba(10, 6, 18, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 40, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!standing) {
    // Her chair, by the fire.
    ctx.fillStyle = '#4a3220';
    ctx.fillRect(-34, -72, 10, 72);
    ctx.fillRect(24, -72, 10, 72);
    ctx.fillRect(-34, -78, 68, 10);
  }
  // Shawl: the plum silhouette.
  ctx.fillStyle = PALETTE.marenShawl;
  ctx.beginPath();
  ctx.moveTo(-30, -2);
  ctx.quadraticCurveTo(-36 - sway, -80, -16, -112);
  ctx.lineTo(16, -112);
  ctx.quadraticCurveTo(36 + sway, -80, 30, -2);
  ctx.quadraticCurveTo(0, 6, -30, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.marenShawlDark;
  ctx.beginPath();
  ctx.moveTo(-30, -2);
  ctx.quadraticCurveTo(-32, -60, -16, -104);
  ctx.lineTo(-4, -104);
  ctx.quadraticCurveTo(-12, -50, -10, -2);
  ctx.closePath();
  ctx.fill();
  if (standing) {
    // Shoes under the shawl, on her feet at last.
    ctx.fillStyle = '#2c1c10';
    ctx.fillRect(-20, -6, 16, 8);
    ctx.fillRect(6, -6, 16, 8);
  }
  // Hands: raised in a gesture while she speaks, holding the letter once
  // it is hers, resting in her lap before that.
  ctx.fillStyle = PALETTE.marenSkin;
  if (opts.gesturing) {
    // Right hand raised toward Wren, palm open; left hand in her lap.
    ctx.save();
    ctx.translate(-16, -100);
    ctx.rotate(-0.42);
    ctx.fillRect(-5, -44, 10, 46);
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(-34, -140, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(10 - sway, -58, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (opts.holdingLetter) {
    // Both hands together around the envelope, held to her chest.
    ctx.fillStyle = '#fff6dd';
    ctx.fillRect(-14, -78, 30, 20);
    ctx.strokeStyle = '#8a6a3f';
    ctx.lineWidth = 2;
    ctx.strokeRect(-14, -78, 30, 20);
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(1, -66, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.marenSkin;
    ctx.beginPath();
    ctx.ellipse(-14, -66, 8, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(16, -66, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(-6 + sway, -58, 9, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(10 - sway, -58, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Head, grey braid over one shoulder — tilted when she softens,
  // tipped back when she looks up at the lit lamp.
  ctx.save();
  ctx.translate(0, -130);
  if (opts.lookingUp) ctx.rotate(-0.14);
  else if (opts.softened) ctx.rotate(0.08);
  else if (opts.gesturing) ctx.rotate(-0.05);
  ctx.fillStyle = PALETTE.marenSkin;
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8b0a8';
  ctx.beginPath();
  ctx.arc(-2, -10, 18, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(14, -2, 8, 44);
  ctx.beginPath();
  ctx.arc(18 + braidSway * 0.4, 44, 6, 0, Math.PI * 2);
  ctx.fill();
  // Eyes behind the spectacles: dots, or shut lines while blinking.
  ctx.fillStyle = '#241a10';
  if (blinking) {
    ctx.fillRect(-10, -1, 6, 2);
    ctx.fillRect(4, -1, 6, 2);
  } else {
    ctx.beginPath();
    ctx.arc(-7, 0, 2.4, 0, Math.PI * 2);
    ctx.arc(7, 0, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Spectacles, glinting in the firelight.
  ctx.strokeStyle = '#c9a35f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-7, 0, 6, 0, Math.PI * 2);
  ctx.arc(7, 0, 6, 0, Math.PI * 2);
  ctx.moveTo(-1, 0);
  ctx.lineTo(1, 0);
  ctx.stroke();
  // A softened smile once the letter is hers; a straight mouth before.
  ctx.strokeStyle = '#7a3a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (opts.softened) {
    ctx.arc(0, 6, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  } else {
    ctx.moveTo(-4, 10);
    ctx.lineTo(4, 10);
  }
  ctx.stroke();
  ctx.restore();
  if (!standing) {
    // Lantern at her feet, left in the cottage when she climbs the tower.
    ctx.fillStyle = '#2c1c10';
    ctx.fillRect(34, -26, 16, 26);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(37, -22, 10, 16);
  }
  ctx.restore();
}

/**
 * Maren's dialogue lines for the moment, chosen from the story flags.
 * Each entry is { speaker, text }. The first meeting, the letter, the
 * remembering, and the ending each have their own lines.
 */
export function marenDialogueLines(flags) {
  if (flags.lampLit) {
    return [
      { speaker: 'MAREN', text: 'You lit the light, Wren. After thirty dark years — you lit it.' },
      { speaker: 'MAREN', text: 'Tomas used to say a lamp is just a letter, written in light. Tonight it finally says his name.' },
      { speaker: 'WREN', text: 'Then the letter is delivered. All of it — paper and light.' },
    ];
  }
  if (flags.lampOiled) {
    return [
      { speaker: 'MAREN', text: 'The lamp is oiled? Then one match, child. One match, and the sea remembers us.' },
    ];
  }
  if (flags.oilTaken) {
    return [
      { speaker: 'MAREN', text: 'You carried my oil up the steps. Good. Pour it slow — the wick drinks, it does not gulp.' },
    ];
  }
  if (flags.stairwellUnlocked) {
    return [
      { speaker: 'MAREN', text: 'You opened the stairwell. The oil can is on the shelf, halfway up — I put it there myself.' },
      { speaker: 'MAREN', text: 'Eighty-seven steps. Count them if you like. I stopped counting in ’98.' },
    ];
  }
  if (flags.letterGiven) {
    return [
      { speaker: 'MAREN', text: 'You gave me the letter — thirty years late, and right on time. Tomas wrote it the night he sailed.' },
      { speaker: 'MAREN', text: 'I kept my promise, then: the brass key is yours. The stairwell is open. Light my lamp, Wren.' },
    ];
  }
  if (flags.metMaren) {
    return [
      { speaker: 'MAREN', text: marenRemembersLine(flags) },
      { speaker: 'MAREN', text: 'Well? A carrier does not stand in a doorway. What did the mainland send me?' },
    ];
  }
  return [
    { speaker: 'MAREN', text: 'Another carrier? The tide is turning, child. Whatever you carry, it had better be for me.' },
    { speaker: 'WREN', text: 'A letter, Keeper Maren. Sealed, thirty years ago — addressed to you, from Tomas.' },
    { speaker: 'MAREN', text: 'Tomas… Give it here. Give it here, and be gentle with it. It has waited longer than you have lived.' },
  ];
}

/** The one line Maren says when Wren simply walks up to her, by flags. */
export function marenGreeting(flags) {
  return marenDialogueLines(flags)[0];
}
