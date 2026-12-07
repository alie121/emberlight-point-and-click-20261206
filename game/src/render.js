// The renderer: one frame of EMBERLIGHT. It paints the room, the people in it,
// the hotspot highlights, the HUD, the dialogue, the inventory, and the custom
// cursor — in that order, so the interface always sits above the painting.

import { FIELD, LAYOUT } from './config.js';
import { paintDock } from './scenes/dock.js';
import { paintCottage } from './scenes/cottage.js';
import { paintStairwell } from './scenes/stairwell.js';
import { paintLampRoom } from './scenes/lamp-room.js';
import { drawWren } from './entities/player.js';
import { drawMaren } from './entities/maren.js';
import { drawHotspotHighlights, drawHotspotLabel, drawCursor, cursorWordFor } from './ui/hotspots.js';
import { drawDialoguePanel } from './ui/dialogue.js';
import { drawInventoryStrip } from './ui/inventory.js';
import { drawHud, drawFeedback, drawEndingCard } from './ui/hud.js';

const SCENE_PAINTERS = {
  dock: paintDock,
  cottage: paintCottage,
  stairwell: paintStairwell,
  'lamp-room': paintLampRoom,
};

/**
 * Paint one frame of `state` onto `ctx`. `t` is seconds since boot (frozen in
 * shot mode); `hovered` is the hotspot under the pointer, if any.
 */
export function renderFrame(ctx, state, t, hovered) {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = '#100c1a';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);

  // The painted room, with an optional close-up camera for dialogue shots.
  const camera = state.camera;
  ctx.save();
  if (camera) {
    ctx.translate(FIELD.width / 2, 300);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.cx, -camera.cy);
  }
  SCENE_PAINTERS[state.room](ctx, state, t);
  drawHotspotHighlights(ctx, state.hotspots, hovered ? hovered.id : null, t);
  // Who is speaking drives the life: the speaker gestures, the listener
  // looks up and nods; Maren softens once the letter is hers.
  const line = state.dialogue ? state.dialogue.lines[state.dialogue.index] : null;
  const speaker = line ? line.speaker : null;
  const marenOpts = {
    t,
    gesturing: speaker === 'MAREN' && !state.flags.letterGiven,
    softened: state.flags.letterGiven,
    holdingLetter: state.flags.letterGiven,
  };
  const wrenOpts = {
    t,
    smiling: state.flags.lampLit,
    hasLetter: !state.flags.letterGiven,
    tilt: speaker === 'MAREN' && !state.player.walking ? 0.06 : 0,
  };
  if (state.room === 'cottage') drawMaren(ctx, 640, LAYOUT.groundY, t, marenOpts);
  // At the ending Maren has climbed the tower too: she stands by the lamp,
  // looking up at the light she waited thirty years for.
  if (state.room === 'lamp-room' && state.ending) {
    drawMaren(ctx, 1090, LAYOUT.groundY, t, { t, softened: true, holdingLetter: false, standing: true, lookingUp: true });
  }
  const useItem = state.useAnimation;
  if (useItem && useItem.room === state.room) {
    drawUseAnimation(ctx, state, t);
  } else {
    drawWren(ctx, state.player.x, LAYOUT.groundY, state.player.facing, state.player.walkPhase, state.player.walking, wrenOpts);
  }
  ctx.restore();

  // The interface, always on top and never zoomed.
  drawHud(ctx, state.room, state.flags);
  drawFeedback(ctx, state.feedback);
  drawDialoguePanel(ctx, line, state.dialogue ? { index: state.dialogue.index, total: state.dialogue.lines.length } : null);
  drawInventoryStrip(ctx, state.inventory, state.selectedItem);
  if (state.ending) drawEndingCard(ctx, state.endingTime);
  if (hovered) drawHotspotLabel(ctx, hovered, selectedItemName(state));
  if (state.pointer.inside) {
    drawCursor(ctx, state.pointer.x, state.pointer.y, cursorWordFor(hovered, selectedItemName(state)));
  }
}

/** The selected item's display name, or null when nothing is selected. */
function selectedItemName(state) {
  if (!state.selectedItem) return null;
  const names = { letter: 'Letter', matches: 'Matches', brassKey: 'Brass Key', oilCan: 'Oil Can' };
  return names[state.selectedItem] || null;
}

/**
 * The mid-use animation: Wren kneeling at the lamp with the oil can tipped,
 * a golden arc of oil and a glowing ring on the hotspot.
 */
function drawUseAnimation(ctx, state, t) {
  const anim = state.useAnimation;
  const progress = Math.min(1, (t - anim.startedAt) / 1.4);
  const lampX = 640;
  const lampY = 330;
  // Wren, leaning into the lamp with the oil can tipped,
  // a golden arc of oil and a glowing ring on the hotspot.
  drawWren(ctx, lampX + 120, LAYOUT.groundY, -1, 0, false, { t, lean: 0.2, pouring: true, hasLetter: false });
  // The oil can, tipped toward the lamp, with a golden arc.
  const canX = lampX + 60 + (1 - progress) * 40;
  const canY = 400 - progress * 40;
  ctx.save();
  ctx.translate(canX, canY);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(-18, -12, 36, 24);
  ctx.fillStyle = '#6e7378';
  ctx.fillRect(14, -6, 14, 8);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255, 217, 138, 0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(canX + 20, canY + 4);
  ctx.quadraticCurveTo((canX + lampX) / 2, canY + 40, lampX + 10, lampY + 10);
  ctx.stroke();
  // A growing glow ring on the lamp, and a progress bar.
  ctx.strokeStyle = `rgba(255, 217, 138, ${0.4 + progress * 0.6})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(lampX, lampY, 90 + progress * 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(16, 12, 26, 0.9)';
  ctx.fillRect(480, 470, 320, 26);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(484, 474, 312 * progress, 18);
}
