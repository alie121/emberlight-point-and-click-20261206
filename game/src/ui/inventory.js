// The inventory strip: the bottom bar of the screen, always visible, holding
// the objects Wren carries. Click an item to select it (gold frame), click it
// again to put it away, then click a hotspot to use the selected item there.

import { FIELD, LAYOUT, PALETTE, TEXT, FONT } from '../config.js';
import { outlinedText, roundRect } from '../scenes/paint-helpers.js';
import { ITEMS } from '../systems/puzzle-chain.js';

/** Draw one inventory item's little painted icon inside a slot. */
export function drawItemIcon(ctx, itemId, cx, cy, size) {
  const half = size / 2;
  if (itemId === 'letter') {
    ctx.fillStyle = '#fff6dd';
    ctx.fillRect(cx - half, cy - half * 0.7, size, size * 0.7);
    ctx.strokeStyle = '#8a6a3f';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - half, cy - half * 0.7, size, size * 0.7);
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(cx, cy + half * 0.2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4a3220';
    ctx.beginPath();
    ctx.moveTo(cx - half + 6, cy - half * 0.7 + 8);
    ctx.lineTo(cx + half - 6, cy - half * 0.7 + 8);
    ctx.moveTo(cx - half + 6, cy - half * 0.7 + 15);
    ctx.lineTo(cx + half - 14, cy - half * 0.7 + 15);
    ctx.stroke();
  } else if (itemId === 'matches') {
    ctx.fillStyle = '#7a2e2e';
    ctx.fillRect(cx - half, cy - half * 0.6, size, size * 0.6);
    ctx.fillStyle = '#c9a35f';
    ctx.fillRect(cx - half, cy - half * 0.6, size, 6);
    ctx.fillStyle = '#ffd98a';
    for (let i = 0; i < 3; i += 1) {
      ctx.fillRect(cx - half + 8 + i * 12, cy - half * 0.6 + 12, 6, 14);
      ctx.fillStyle = '#ff9a3c';
      ctx.fillRect(cx - half + 8 + i * 12, cy - half * 0.6 + 8, 6, 5);
      ctx.fillStyle = '#ffd98a';
    }
  } else if (itemId === 'brassKey') {
    ctx.strokeStyle = '#c9a35f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx - 8, cy, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 2, cy);
    ctx.lineTo(cx + half, cy);
    ctx.moveTo(cx + half - 8, cy);
    ctx.lineTo(cx + half - 8, cy + 9);
    ctx.moveTo(cx + half - 2, cy);
    ctx.lineTo(cx + half - 2, cy + 9);
    ctx.stroke();
  } else if (itemId === 'oilCan') {
    ctx.fillStyle = '#8a8f96';
    roundRect(ctx, cx - half, cy - half * 0.6, size * 0.85, size * 0.6, 6);
    ctx.fill();
    ctx.fillStyle = '#6e7378';
    ctx.fillRect(cx + half * 0.5, cy - half, 14, 12);
    ctx.fillRect(cx - half, cy - half * 0.2, 10, 7);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Slot rectangles for `count` items: wide pills, so the longest name
 * ("Box of Matches") fits inside its own box with the icon clear of it.
 * The inventory never holds more than two items at once (the letter is
 * swapped for the key, the key is spent in the lock), so two slots suffice.
 */
export function inventorySlots(count) {
  const slots = [];
  for (let i = 0; i < count; i += 1) {
    slots.push({ x: 130 + i * 320, y: LAYOUT.inventoryTop + 8, w: 300, h: 56 });
  }
  return slots;
}

/** Draw the whole inventory strip: label, slots, items, selection frame. */
export function drawInventoryStrip(ctx, inventory, selectedId) {
  const top = LAYOUT.inventoryTop;
  ctx.fillStyle = '#100c1a';
  ctx.fillRect(0, top, FIELD.width, LAYOUT.inventoryHeight);
  ctx.fillStyle = PALETTE.dialogueEdge;
  ctx.fillRect(0, top, FIELD.width, 3);
  outlinedText(ctx, 'CARRYING', 24, top + 22, `bold 15px ${FONT}`, PALETTE.textMuted);
  const slots = inventorySlots(Math.max(inventory.length, 2));
  inventory.forEach((itemId, i) => {
    const slot = slots[i];
    const selected = itemId === selectedId;
    ctx.fillStyle = selected ? '#3a2a12' : '#241d33';
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd98a' : '#5a4a33';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    // Icon on the left of the slot, name and blurb clear to its right.
    drawItemIcon(ctx, itemId, slot.x + 32, slot.y + slot.h / 2, 30);
    outlinedText(ctx, ITEMS[itemId].name, slot.x + 62, slot.y + 26, `bold ${TEXT.inventoryName}px ${FONT}`, PALETTE.textBright);
    outlinedText(ctx, ITEMS[itemId].blurb, slot.x + 62, slot.y + 46, `15px ${FONT}`, PALETTE.textMuted);
  });
  if (inventory.length === 0) {
    outlinedText(ctx, 'nothing yet — the island provides', 150, top + 42, `17px ${FONT}`, PALETTE.textMuted);
  }
  if (selectedId) {
    // Short on purpose: the full "— click a hotspot" suffix ran past the
    // right edge at bold 17 px, so the hint lives only in the hint bar.
    outlinedText(ctx, `Using: ${ITEMS[selectedId].name}`, FIELD.width - 24, top + 42, `bold 17px ${FONT}`, '#ffd98a', 'right');
  }
}
