// The HUD: the top bar with the room's name and the current story objective,
// plus the floating feedback line that answers the player's last action.

import { FIELD, LAYOUT, PALETTE, TEXT, FONT, ROOM_TITLES } from '../config.js';
import { currentChainStep } from '../systems/puzzle-chain.js';
import { outlinedText } from '../scenes/paint-helpers.js';

/** Draw the top bar: room title left, objective right, title small centre. */
export function drawHud(ctx, room, flags) {
  ctx.fillStyle = '#100c1a';
  ctx.fillRect(0, 0, FIELD.width, LAYOUT.hudHeight);
  ctx.fillStyle = PALETTE.dialogueEdge;
  ctx.fillRect(0, LAYOUT.hudHeight - 3, FIELD.width, 3);
  outlinedText(ctx, ROOM_TITLES[room], 24, 30, `bold ${TEXT.hudRoom}px ${FONT}`, PALETTE.textBright);
  const step = currentChainStep(flags);
  outlinedText(ctx, `✦ ${step.text}`, FIELD.width - 24, 30, `${TEXT.hudObjective}px ${FONT}`, '#ffd98a', 'right');
  outlinedText(ctx, 'EMBERLIGHT', 640, 30, `bold 15px ${FONT}`, PALETTE.textMuted, 'center');
}

/** Draw the floating feedback line under the scene, when one is showing. */
export function drawFeedback(ctx, feedback) {
  if (!feedback || !feedback.text) return;
  const y = LAYOUT.sceneBottom - 18;
  outlinedText(ctx, feedback.text, 640, y, `${TEXT.feedback}px ${FONT}`, '#fff3c4', 'center');
}

/** Wrap text to `maxWidth` at `font`, for the ending card body. */
function wrapText(ctx, text, font, maxWidth) {
  ctx.font = font;
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current === '' ? word : `${current} ${word}`;
    if (ctx.measureText(test).width > maxWidth && current !== '') {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current !== '') lines.push(current);
  return lines;
}

/**
 * Draw the ending card over the lit lamp room. It sits low-left and narrow,
 * so the lamp, the beam and the lit sea path stay in full view — the ending
 * must read as a lit lighthouse, not a text box. The dim over the scene is
 * light, so the gold still glows through.
 */
export function drawEndingCard(ctx, t) {
  const alpha = Math.min(1, t * 0.5);
  ctx.fillStyle = `rgba(10, 6, 18, ${0.28 * alpha})`;
  ctx.fillRect(0, LAYOUT.sceneTop, FIELD.width, LAYOUT.sceneBottom - LAYOUT.sceneTop);
  const cardX = 40;
  const cardY = 118;
  const cardW = 440;
  const cardH = 272;
  ctx.fillStyle = `rgba(16, 12, 26, ${0.92 * alpha})`;
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.strokeStyle = PALETTE.dialogueEdge;
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX, cardY, cardW, cardH);
  const cx = cardX + cardW / 2;
  outlinedText(ctx, 'THE LAMP IS LIT', cx, cardY + 72, `bold ${TEXT.endingTitle}px Georgia, serif`, '#ffd98a', 'center');
  const body = wrapText(ctx, 'The beam turns across the sea. The supply boat sees it and turns for home. The letter is delivered — at last.', `${TEXT.endingBody}px Georgia, serif`, cardW - 48);
  body.forEach((row, i) => {
    outlinedText(ctx, row, cx, cardY + 122 + i * 32, `${TEXT.endingBody}px Georgia, serif`, PALETTE.textBright, 'center');
  });
  outlinedText(ctx, '— THE END · thanks for playing EMBERLIGHT —', cx, cardY + cardH - 24, `italic 17px Georgia, serif`, PALETTE.textMuted, 'center');
}
