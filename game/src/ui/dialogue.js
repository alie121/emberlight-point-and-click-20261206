// The dialogue panel: a wide parchment-dark bar at the bottom of the scene
// with the speaker's name in gold and the line in large bright text.
// Click, Space or Enter advances; the last line closes the panel.

import { FIELD, LAYOUT, PALETTE, TEXT, FONT, FONT_DISPLAY } from '../config.js';
import { outlinedText, roundRect } from '../scenes/paint-helpers.js';

/** Draw the dialogue panel for `line` ({speaker, text}) or the hint bar. */
export function drawDialoguePanel(ctx, line, progress) {
  const top = LAYOUT.dialogueTop;
  const height = LAYOUT.dialogueHeight;
  ctx.fillStyle = PALETTE.dialogueBg;
  ctx.fillRect(0, top, FIELD.width, height);
  ctx.fillStyle = PALETTE.dialogueEdge;
  ctx.fillRect(0, top, FIELD.width, 3);
  ctx.fillRect(0, top + height - 3, FIELD.width, 3);
  if (!line) {
    drawHintBar(ctx, top, height);
    return;
  }
  // Speaker name tag, gold on dark.
  ctx.fillStyle = '#2c1c10';
  roundRect(ctx, 28, top + 10, 150, 30, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  outlinedText(ctx, line.speaker, 103, top + 32, `bold ${TEXT.dialogueName}px ${FONT}`, '#ffd98a', 'center');
  // The line itself, wrapped to two lines at most, bright and large.
  const wrapped = wrapDialogue(ctx, line.text, FIELD.width - 220);
  wrapped.slice(0, 2).forEach((row, i) => {
    outlinedText(ctx, row, 200, top + 36 + i * 30, `${TEXT.dialogue}px ${FONT_DISPLAY}`, PALETTE.textBright);
  });
  // Advance hint + progress dots.
  outlinedText(ctx, 'click ▸', FIELD.width - 96, top + height - 14, `bold 16px ${FONT}`, PALETTE.textMuted, 'right');
  if (progress) {
    ctx.fillStyle = PALETTE.textMuted;
    for (let i = 0; i < progress.total; i += 1) {
      ctx.beginPath();
      ctx.arc(FIELD.width - 205 - i * 18, top + height - 20, i === progress.index ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = i === progress.index ? '#ffd98a' : PALETTE.textMuted;
      ctx.fill();
    }
  }
}

/** The quiet bar shown when nobody is speaking: a hint, never a modal. */
export function drawHintBar(ctx, top, height) {
  outlinedText(ctx, 'Click the ground to walk · click a glowing thing to look, talk or use · click an item, then a hotspot, to use it', 40, top + 42, `17px ${FONT}`, PALETTE.textMuted);
  outlinedText(ctx, 'no menus — just the island', FIELD.width - 40, top + 42, `italic 16px ${FONT_DISPLAY}`, PALETTE.textMuted, 'right');
}

/** Wrap dialogue text to the panel width, at most two lines. */
export function wrapDialogue(ctx, text, maxWidth) {
  ctx.font = `${TEXT.dialogue}px ${FONT_DISPLAY}`;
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
