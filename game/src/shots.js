// The four staged screenshots: each one sets the real game state — room,
// flags, inventory, dialogue, pointer — then freezes time, so the frame is
// a real render of the game and the same every run. No hand-drawn images.

import { cottageHotspots } from './scenes/cottage.js';
import { stairwellHotspots } from './scenes/stairwell.js';
import { lampRoomHotspots } from './scenes/lamp-room.js';

const ROOM_HOTSPOTS = {
  cottage: cottageHotspots,
  stairwell: stairwellHotspots,
  'lamp-room': lampRoomHotspots,
};

/** Switch the staged room and rebuild its hotspot list. */
function setStagedRoom(state, room) {
  state.room = room;
  state.hotspots = ROOM_HOTSPOTS[room](state);
}

/** Put Wren somewhere, facing a direction, standing still — or mid-step. */
function placeWren(state, x, facing, walking = false, walkPhase = 0.6) {
  state.player.x = x;
  state.player.targetX = walking ? x + 120 : x;
  state.player.facing = facing;
  state.player.walking = walking;
  state.player.walkPhase = walkPhase;
}

/** Point the (drawn) cursor at a hotspot, so the shot shows the hover. */
function hoverSpot(state, spotId) {
  hoverSpotOffset(state, spotId, 0, 0);
}

/**
 * Point the cursor at a hotspot, offset from its centre. The centre of a
 * character hotspot is their face — the cursor arrow and its word pill
 * would sit on their cheek. Offsetting down-and-side keeps the pointer
 * inside the hotspot (hover still works) while the face stays clear.
 */
function hoverSpotOffset(state, spotId, dx, dy) {
  const spot = state.hotspots.find((item) => item.id === spotId);
  if (!spot) return;
  state.pointer.x = spot.x + spot.w / 2 + dx;
  state.pointer.y = spot.y + spot.h / 2 + dy;
  state.pointer.inside = true;
}

/**
 * Stage shot `name` ("1".."4") on `state`.
 * Shot 1 is the cover: cottage, Wren + Maren, hotspots glowing, a dialogue
 * line, and two objects in the inventory strip — all at once.
 */
export function stageShot(name, state) {
  const shots = { 1: stageCover, 2: stageMemory, 3: stagePourOil, 4: stageStairwellClimb };
  const stage = shots[name] || stageCover;
  stage(state);
  // Flags were set after the room's hotspots were built: rebuild them, so
  // labels and verbs (oiled lamp, open door) match the staged state.
  state.hotspots = ROOM_HOTSPOTS[state.room](state);
  state.time = 2.0;
}

/** Shot 1 — the cover. The cottage, mid-conversation, everything visible. */
function stageCover(state) {
  setStagedRoom(state, 'cottage');
  state.flags.metMaren = true;
  state.inventory = ['letter', 'matches'];
  state.selectedItem = null;
  state.dialogue = {
    lines: [
      { speaker: 'MAREN', text: 'A letter? After thirty years… give it here, child. Give it here.' },
      { speaker: 'WREN', text: 'Sealed, Keeper Maren. From Tomas — the night he sailed.' },
    ],
    index: 0,
  };
  state.feedback = { text: 'Maren is waiting. The letter is warm in your hand.', until: 99 };
  // Wren mid-step toward Maren, legs swinging; Maren's hand is raised
  // (she is the speaker) and Wren listens with a slight head tilt.
  placeWren(state, 400, 1, true, 1.2);
  state.camera = null;
  // Cursor offset down-left of Maren's centre: the centre is her face, and
  // the arrow + "Talk" pill used to sit on her cheek/chin.
  hoverSpotOffset(state, 'maren', -70, 70);
}

/** Shot 2 — the NPC remembers. Close-up on Maren, quoting the player's deed. */
function stageMemory(state) {
  setStagedRoom(state, 'cottage');
  state.flags.metMaren = true;
  state.flags.letterGiven = true;
  state.flags.keyGiven = true;
  state.inventory = ['matches', 'brassKey'];
  state.selectedItem = null;
  state.dialogue = {
    lines: [
      { speaker: 'MAREN', text: 'You gave me the letter — I kept my promise. The stairwell is open, Wren.' },
      { speaker: 'MAREN', text: 'Take the brass key. Eighty-seven steps, and my lamp waits at the top.' },
    ],
    index: 0,
  };
  state.feedback = { text: 'Maren remembers: you brought the letter.', until: 99 };
  placeWren(state, 480, 1);
  // A close-up camera on Maren, a different framing from the cover.
  // Zoom 1.3 around (640, 310) keeps the whole room height in frame.
  state.camera = { zoom: 1.3, cx: 640, cy: 310 };
  // Same offset as the cover: the "Talk" cursor used to sit on Maren's cheek.
  hoverSpotOffset(state, 'maren', -70, 70);
}

/** Shot 3 — the puzzle mid-action. Oil pouring into the lamp, progress showing. */
function stagePourOil(state) {
  setStagedRoom(state, 'lamp-room');
  state.flags.metMaren = true;
  state.flags.letterGiven = true;
  state.flags.keyGiven = true;
  state.flags.stairwellUnlocked = true;
  state.flags.oilTaken = true;
  state.flags.lampOiled = true;
  state.inventory = ['oilCan', 'matches'];
  state.selectedItem = 'oilCan';
  state.useAnimation = { room: 'lamp-room', startedAt: 1.15 };
  state.dialogue = {
    lines: [{ speaker: 'WREN', text: 'Slow… slow… the wick drinks it up. Now — one match.' }],
    index: 0,
  };
  state.feedback = { text: 'Pouring oil into the lamp…', until: 99 };
  hoverSpot(state, 'lamp');
}

/**
 * Shot 4 — active gameplay in the third room, the Stairwell, which no shot
 * showed before. Wren has just taken the oil can and is climbing toward the
 * lamp-room door: four glowing hotspots (rope rail, empty shelf, lamp-room
 * door, steps down), a contextual line, and two items in the inventory.
 * No ending card here — the ending still exists in live play, but a shot
 * must show gameplay, not a card.
 */
function stageStairwellClimb(state) {
  setStagedRoom(state, 'stairwell');
  state.flags.metMaren = true;
  state.flags.letterGiven = true;
  state.flags.keyGiven = true;
  state.flags.stairwellUnlocked = true;
  state.flags.oilTaken = true;
  // The brass key was spent in the stairwell lock: it no longer shows as
  // carried. The can is in hand; the matches wait for the lamp.
  state.inventory = ['matches', 'oilCan'];
  state.selectedItem = null;
  state.dialogue = {
    lines: [{ speaker: 'WREN', text: 'Halfway up, can in hand. Eighty-seven steps — and the lamp still waiting at the top.' }],
    index: 0,
  };
  state.feedback = { text: 'The oil can is yours. The lamp room waits at the top.', until: 99 };
  // Wren mid-step on the climb, legs swinging, heading for the door.
  placeWren(state, 720, 1, true, 1.2);
  state.camera = null;
  // Cursor on the lamp-room door: the next step is "Go".
  hoverSpot(state, 'lamp-room-door');
}
