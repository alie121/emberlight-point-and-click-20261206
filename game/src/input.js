// Input: the pointer and the keyboard, abstracted into game actions.
// Click the ground to walk, click a hotspot to look / talk / take / go,
// click an inventory item then a hotspot to use it. Space or Enter advances
// dialogue; Escape puts the selected item away; 1-4 pick inventory items.

import { FIELD, LAYOUT } from './config.js';
import { hotspotAt } from './ui/hotspots.js';
import { inventorySlots } from './ui/inventory.js';
import { ensureAudio } from './audio/sounds.js';

/** Convert a pointer event to logical 1280x720 coordinates. */
export function eventPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = FIELD.width / rect.width;
  const scaleY = FIELD.height / rect.height;
  return { x: (event.clientX - rect.left) * scaleX, y: (event.clientY - rect.top) * scaleY };
}

/** Which inventory slot, if any, holds point (x, y). */
export function inventorySlotAt(inventory, x, y) {
  const slots = inventorySlots(Math.max(inventory.length, 2));
  for (let i = 0; i < inventory.length; i += 1) {
    const slot = slots[i];
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return i;
  }
  return -1;
}

/** Is point (x, y) inside the dialogue panel? */
export function inDialoguePanel(x, y) {
  return y >= LAYOUT.dialogueTop && y < LAYOUT.dialogueTop + LAYOUT.dialogueHeight;
}

/**
 * Wire the canvas and the keyboard to `game` (the object main.js exposes:
 * onPointerMove, onPointerDown, onKey). Returns a detach function.
 */
export function attachInput(canvas, game) {
  const onMove = (event) => {
    game.onPointerMove(eventPoint(canvas, event));
  };
  const onDown = (event) => {
    ensureAudio();
    game.onPointerDown(eventPoint(canvas, event));
  };
  const onLeave = () => game.onPointerLeave();
  const onKey = (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      game.onAdvanceKey();
    } else if (event.key === 'Escape') {
      game.onEscapeKey();
    } else if (event.key >= '1' && event.key <= '4') {
      game.onInventoryKey(Number(event.key) - 1);
    }
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerleave', onLeave);
  window.addEventListener('keydown', onKey);
  return () => {
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('keydown', onKey);
  };
}

/** The hotspot currently under the pointer, for hover glow and cursor. */
export function hoveredHotspot(state) {
  if (!state.pointer.inside) return null;
  if (state.pointer.y >= LAYOUT.dialogueTop) return null;
  return hotspotAt(state.hotspots, state.pointer.x, state.pointer.y);
}
