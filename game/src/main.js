// EMBERLIGHT — the game itself: state, the loop, and every action.
// Wren the letter-carrier, Maren the keeper who remembers, and one chain:
// letter → brass key → stairwell → oil can → oiled lamp → lit lamp.

import { FIELD, LAYOUT, WALK } from './config.js';
import { freshStoryFlags } from './systems/story-flags.js';
import { tryUseItem, effectReward, ITEMS } from './systems/puzzle-chain.js';
import { dockHotspots } from './scenes/dock.js';
import { cottageHotspots } from './scenes/cottage.js';
import { stairwellHotspots } from './scenes/stairwell.js';
import { lampRoomHotspots } from './scenes/lamp-room.js';
import { marenDialogueLines } from './entities/maren.js';
import { stepWrenWalk } from './entities/player.js';
import { renderFrame } from './render.js';
import { attachInput, hoveredHotspot, inventorySlotAt, inDialoguePanel } from './input.js';
import { hotspotAt } from './ui/hotspots.js';
import { stageShot } from './shots.js';
import { playClick, playPickup, playDialogue, playLampLit } from './audio/sounds.js';
import { loadSave, saveFinished } from './systems/save-state.js';

const ROOM_HOTSPOTS = {
  dock: dockHotspots,
  cottage: cottageHotspots,
  stairwell: stairwellHotspots,
  'lamp-room': lampRoomHotspots,
};

/** Where Wren appears when entering a room from another. */
const ROOM_ENTRIES = {
  dock: { from: 'cottage', x: 1180 },
  cottage: { from: 'dock', x: 90 },
  stairwell: { from: 'cottage', x: 1160 },
  'lamp-room': { from: 'stairwell', x: 1120 },
};

/** A fresh game state: dock, letter and matches in hand, tide turning. */
export function freshGameState() {
  return {
    room: 'dock',
    flags: freshStoryFlags(),
    inventory: ['letter', 'matches'],
    selectedItem: null,
    player: { x: 200, targetX: 200, facing: 1, walking: false, walkPhase: 0 },
    dialogue: null,
    feedback: null,
    hotspots: [],
    pendingAction: null,
    useAnimation: null,
    ending: false,
    endingTime: 0,
    camera: null,
    pointer: { x: 640, y: 360, inside: false },
    shotMode: null,
    shotBeamAngle: undefined,
    time: 0,
    muted: false,
  };
}

/** Refresh the hotspot list for the current room. */
function refreshHotspots(state) {
  state.hotspots = ROOM_HOTSPOTS[state.room](state);
}

/** Show a one-line narration from Wren as a single-line dialogue. */
function sayNarrator(state, text) {
  state.dialogue = { lines: [{ speaker: 'WREN', text }], index: 0 };
}

/** Show a floating feedback line for a few seconds. */
function sayFeedback(state, text, seconds = 4) {
  state.feedback = { text, until: state.time + seconds };
}

/** Start a dialogue (list of {speaker, text}); returns nothing. */
function startDialogue(state, lines) {
  state.dialogue = { lines, index: 0 };
  playDialogue();
}

/** Advance the dialogue, or close it on the last line. */
function advanceDialogue(state) {
  if (!state.dialogue) return false;
  if (state.dialogue.index < state.dialogue.lines.length - 1) {
    state.dialogue.index += 1;
    playDialogue();
  } else {
    state.dialogue = null;
    playClick();
  }
  return true;
}

/** Move Wren to another room, arriving at its entry point. */
function enterRoom(state, room) {
  state.room = room;
  state.selectedItem = null;
  state.pendingAction = null;
  state.dialogue = null;
  const entry = ROOM_ENTRIES[room];
  state.player.x = entry ? entry.x : 640;
  state.player.targetX = state.player.x;
  state.player.walking = false;
  refreshHotspots(state);
}

/** Run a hotspot action now that Wren has walked up to it. */
function runHotspotAction(state, action) {
  const spot = action.spot;
  if (action.kind === 'exit') {
    if (spot.exitTo) enterRoom(state, spot.exitTo);
    return;
  }
  if (action.kind === 'take') {
    const itemId = spot.takeItem;
    if (itemId && !state.inventory.includes(itemId)) {
      state.inventory.push(itemId);
      if (itemId === 'oilCan') state.flags.oilTaken = true;
      playPickup();
      sayFeedback(state, `Took the ${ITEMS[itemId].name}.`);
      refreshHotspots(state);
    }
    return;
  }
  if (action.kind === 'use') {
    const result = tryUseItem(action.itemId, spot.id, state.room, state.flags);
    state.selectedItem = null;
    if (!result.ok) {
      sayNarrator(state, result.line);
      return;
    }
    if (result.effect === 'lampOiled') {
      state.useAnimation = { room: state.room, startedAt: state.time };
      state.flags.lampOiled = true;
      sayFeedback(state, 'Pouring oil into the lamp…');
      refreshHotspots(state);
      return;
    }
    state.flags[result.effect] = true;
    if (result.effect === 'stairwellUnlocked') {
      // The key stays in the lock: a spent item is no longer carried.
      state.inventory = state.inventory.filter((id) => id !== action.itemId);
    }
    const reward = effectReward(result.effect);
    if (reward.giveItem && !state.inventory.includes(reward.giveItem)) {
      state.inventory = state.inventory.filter((id) => id !== action.itemId);
      state.inventory.push(reward.giveItem);
      if (reward.flag) state.flags[reward.flag] = true;
      playPickup();
    }
    if (result.effect === 'lampLit') {
      playLampLit();
      state.lampLitAt = state.time;
      sayFeedback(state, result.line, 6);
      refreshHotspots(state);
      return;
    }
    if (result.effect === 'letterGiven') {
      // The handover opens Maren's own lines: she answers the letter,
      // and remembers it from now on.
      startDialogue(state, marenDialogueLines(state.flags));
      refreshHotspots(state);
      return;
    }
    sayNarrator(state, result.line);
    refreshHotspots(state);
    return;
  }
  if (action.kind === 'talk') {
    if (spot.id === 'maren') {
      // Read her lines before marking the meeting: the first meeting has
      // its own lines, and only afterwards does she "remember" you.
      const lines = marenDialogueLines(state.flags);
      state.flags.metMaren = true;
      startDialogue(state, lines);
    }
    return;
  }
  // Default: look — the hotspot's own line, told by Wren.
  if (spot.id === 'rowboat') state.flags.boatSeen = true;
  if (spot.id === 'photograph') state.flags.photoSeen = true;
  sayNarrator(state, spot.look);
  playDialogue();
  // Flags changed: rebuild the hotspots, so a door that just unlocked
  // (or a lamp just oiled) shows its new label, verb and exit.
  refreshHotspots(state);
}

/** Decide what a click on a hotspot means, then walk there first. */
function clickHotspot(state, spot) {
  if (state.selectedItem) {
    state.pendingAction = { kind: 'use', spot, itemId: state.selectedItem };
  } else if (spot.takeItem && !state.flags.oilTaken) {
    state.pendingAction = { kind: 'take', spot };
  } else if (spot.id === 'maren') {
    state.pendingAction = { kind: 'talk', spot };
  } else if (spot.exitTo) {
    state.pendingAction = { kind: 'exit', spot };
  } else if (spot.id === 'stairwell-door' && !state.flags.stairwellUnlocked) {
    state.pendingAction = { kind: 'look', spot };
  } else {
    state.pendingAction = { kind: 'look', spot };
  }
  state.player.targetX = Math.max(60, Math.min(1220, spot.standX));
  // Already standing there: run the action at once, instead of waiting
  // for a walk that will never start.
  if (Math.abs(state.player.x - state.player.targetX) <= WALK.arriveDistance) {
    const action = state.pendingAction;
    state.pendingAction = null;
    runHotspotAction(state, action);
  }
}

/** Boot the game on `canvas`; returns the game object for input and tests. */
export function bootGame(canvas) {
  const ctx = canvas.getContext('2d');
  const state = freshGameState();
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  refreshHotspots(state);

  const game = {
    state,
    onPointerMove(point) {
      state.pointer.x = point.x;
      state.pointer.y = point.y;
      state.pointer.inside = true;
    },
    onPointerLeave() {
      state.pointer.inside = false;
    },
    onPointerDown(point) {
      state.pointer.x = point.x;
      state.pointer.y = point.y;
      state.pointer.inside = true;
      if (state.ending) return;
      if (state.dialogue && inDialoguePanel(point.x, point.y)) {
        advanceDialogue(state);
        return;
      }
      if (state.dialogue) {
        advanceDialogue(state);
        return;
      }
      const slot = inventorySlotAt(state.inventory, point.x, point.y);
      if (slot >= 0) {
        const itemId = state.inventory[slot];
        state.selectedItem = state.selectedItem === itemId ? null : itemId;
        playClick();
        return;
      }
      const spot = hotspotAt(state.hotspots, point.x, point.y);
      if (spot) {
        clickHotspot(state, spot);
        return;
      }
      // Bare ground: walk there.
      if (point.y >= LAYOUT.sceneTop && point.y < LAYOUT.sceneBottom) {
        state.pendingAction = null;
        state.player.targetX = Math.max(60, Math.min(1220, point.x));
        playClick();
      }
    },
    onAdvanceKey() {
      if (state.dialogue) advanceDialogue(state);
    },
    onEscapeKey() {
      state.selectedItem = null;
    },
    onInventoryKey(index) {
      if (index < state.inventory.length) {
        const itemId = state.inventory[index];
        state.selectedItem = state.selectedItem === itemId ? null : itemId;
        playClick();
      }
    },
  };

  attachInput(canvas, game);

  // Shot mode: a deterministic staged frame for screenshots, never a live game.
  if (shot) {
    state.shotMode = shot;
    stageShot(shot, state);
    state.time = 2.0;
    renderFrame(ctx, state, state.time, hoveredHotspot(state));
    window.__game = exposeGame(state);
    return game;
  }

  // The opening line, spoken once at the dock.
  startDialogue(state, [
    { speaker: 'WREN', text: 'One last letter. One dark lighthouse. The tide is already turning.' },
    { speaker: 'WREN', text: 'Deliver it to Maren, light the lamp — and the island lets me go home.' },
  ]);
  const saved = loadSave();
  if (saved) sayFeedback(state, 'You lit this lamp once before. The island remembers you too.', 5);

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    state.time += dt;
    // Walk, then run the waiting action on arrival.
    if (state.player.walking || state.player.x !== state.player.targetX) {
      const stillWalking = stepWrenWalk(state.player, dt, WALK.speed);
      if (!stillWalking && state.pendingAction) {
        const action = state.pendingAction;
        state.pendingAction = null;
        runHotspotAction(state, action);
      }
    }
    // The oil-pour animation finishes into the oiled state.
    if (state.useAnimation && state.time - state.useAnimation.startedAt > 1.4) {
      state.useAnimation = null;
      sayNarrator(state, 'Oil glugs into the tank. The wick drinks it up. Now — one match.');
    }
    // The lamp lights, then the ending card fades in.
    if (state.flags.lampLit && !state.ending && state.lampLitAt !== undefined && state.time - state.lampLitAt > 1.6) {
      state.ending = true;
      state.endingTime = 0;
      saveFinished();
    }
    if (state.ending) state.endingTime += dt;
    if (state.feedback && state.time > state.feedback.until) state.feedback = null;
    renderFrame(ctx, state, state.time, hoveredHotspot(state));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.__game = exposeGame(state);
  return game;
}

/** The small handle the playtest driver reads: room, flags, inventory, mode. */
function exposeGame(state) {
  return {
    get room() { return state.room; },
    get flags() { return { ...state.flags }; },
    get inventory() { return [...state.inventory]; },
    get selectedItem() { return state.selectedItem; },
    get dialogue() { return state.dialogue ? state.dialogue.lines[state.dialogue.index] : null; },
    get playerX() { return Math.round(state.player.x); },
    get walking() { return state.player.walking; },
    get ending() { return state.ending; },
    get pendingAction() { return state.pendingAction ? state.pendingAction.kind : null; },
    get shotMode() { return state.shotMode; },
    state,
  };
}

// Boot when the page loads.
const canvas = document.getElementById('game');
if (canvas) bootGame(canvas);
