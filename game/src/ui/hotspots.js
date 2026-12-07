// Hotspots: the clickable heart of a point-and-click game. Each hotspot has a
// soft golden pulse so it reads as usable, a hover label, and a cursor word
// that says what will answer back — Look, Talk, Take, Go, Use.

import { FIELD, PALETTE, TEXT, FONT } from '../config.js';
import { outlinedText, roundRect } from '../scenes/paint-helpers.js';

/** Find the hotspot under point (x, y), or null. */
export function hotspotAt(hotspots, x, y) {
  for (let i = hotspots.length - 1; i >= 0; i -= 1) {
    const spot = hotspots[i];
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}

/**
 * The cursor word for a hotspot: what the click will do. With an item
 * selected it becomes "Use <item>"; on an exit it is "Go".
 */
export function cursorWordFor(spot, selectedItemName) {
  if (!spot) return null;
  if (selectedItemName) return `Use ${selectedItemName}`;
  if (spot.exitTo) return 'Go';
  return spot.verb;
}

/** Draw the soft highlight glow on every hotspot in the room. */
export function drawHotspotHighlights(ctx, hotspots, hoveredId, t) {
  const pulse = 0.10 + Math.sin(t * 2.2) * 0.05;
  for (const spot of hotspots) {
    const hovered = spot.id === hoveredId;
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    // The glow is capped: a very wide or tall hotspot (the rope rail, the
    // lens) would otherwise wash half the scene in haze.
    const rx = Math.min(spot.w / 2 + 14, 170);
    const ry = Math.min(spot.h / 2 + 10, 120);
    // A soft glow, not an outline: three nested ellipses fading outward,
    // brightest at the centre — light on the painting, never a debug ring.
    // (The old dashed circle read as a debug overlay, so it is gone.)
    const layers = hovered
      ? [[1.18, 0.08], [1.0, 0.20], [0.78, 0.34]]
      : [[1.18, pulse * 0.4], [1.0, pulse], [0.78, pulse * 1.5]];
    for (const [scale, alpha] of layers) {
      ctx.fillStyle = `rgba(255, 217, 138, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * scale, ry * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // One solid hairline in gold, so the edge still reads when shrunk.
    ctx.strokeStyle = hovered ? 'rgba(255, 217, 138, 0.95)' : 'rgba(255, 217, 138, 0.55)';
    ctx.lineWidth = hovered ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

/** Draw the hover label above a hotspot: its name and its verb. */
export function drawHotspotLabel(ctx, spot, selectedItemName) {
  const word = cursorWordFor(spot, selectedItemName);
  const label = word === spot.verb ? `${spot.label} — ${word}` : `${spot.label} — ${word}`;
  ctx.font = `bold ${TEXT.hotspotLabel}px ${FONT}`;
  const width = ctx.measureText(label).width + 28;
  // Clamp by the measured width, so a label near the right edge (the
  // stairwell's lamp-room door) stays on screen instead of clipping.
  const cx = Math.max(width / 2 + 8, Math.min(FIELD.width - width / 2 - 8, spot.x + spot.w / 2));
  const y = Math.max(64, spot.y - 14);
  ctx.fillStyle = 'rgba(16, 12, 26, 0.92)';
  roundRect(ctx, cx - width / 2, y - 26, width, 32, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  outlinedText(ctx, label, cx, y - 3, `bold ${TEXT.hotspotLabel}px ${FONT}`, PALETTE.textBright, 'center');
}

/** Draw the custom cursor: an arrow plus its word, so screenshots show it. */
export function drawCursor(ctx, x, y, word) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#fff6dd';
  ctx.strokeStyle = '#14101c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 22);
  ctx.lineTo(6, 16);
  ctx.lineTo(10, 25);
  ctx.lineTo(14, 23);
  ctx.lineTo(10, 14);
  ctx.lineTo(18, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (word) {
    ctx.font = `bold 16px ${FONT}`;
    const width = ctx.measureText(word).width + 18;
    ctx.fillStyle = 'rgba(16, 12, 26, 0.92)';
    roundRect(ctx, 20, 2, width, 26, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.dialogueEdge;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    outlinedText(ctx, word, 29, 21, `bold 16px ${FONT}`, '#ffd98a');
  }
  ctx.restore();
}
