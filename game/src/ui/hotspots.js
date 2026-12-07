// Hotspots: the clickable heart of a point-and-click game. Each hotspot has a
// soft golden pulse so it reads as usable, a hover label, and a cursor word
// that says what will answer back — Look, Talk, Take, Go, Use.

import { PALETTE, TEXT, FONT } from '../config.js';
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

/** Draw the soft highlight pulse on every hotspot in the room. */
export function drawHotspotHighlights(ctx, hotspots, hoveredId, t) {
  const pulse = 0.10 + Math.sin(t * 2.2) * 0.05;
  for (const spot of hotspots) {
    const hovered = spot.id === hoveredId;
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    const rx = spot.w / 2 + 14;
    const ry = spot.h / 2 + 10;
    ctx.fillStyle = hovered ? 'rgba(255, 217, 138, 0.30)' : `rgba(255, 217, 138, ${pulse})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hovered ? PALETTE.hotspotGlow : 'rgba(255, 217, 138, 0.45)';
    ctx.lineWidth = hovered ? 3 : 1.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small dot marks the hotspot's centre, so it reads even shrunk.
    ctx.fillStyle = hovered ? '#fff3c4' : 'rgba(255, 243, 196, 0.7)';
    ctx.beginPath();
    ctx.arc(cx, cy, hovered ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Draw the hover label above a hotspot: its name and its verb. */
export function drawHotspotLabel(ctx, spot, selectedItemName) {
  const word = cursorWordFor(spot, selectedItemName);
  const label = word === spot.verb ? `${spot.label} — ${word}` : `${spot.label} — ${word}`;
  const cx = Math.max(110, Math.min(1170, spot.x + spot.w / 2));
  const y = Math.max(64, spot.y - 14);
  ctx.font = `bold ${TEXT.hotspotLabel}px ${FONT}`;
  const width = ctx.measureText(label).width + 28;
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
