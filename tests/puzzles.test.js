const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

// Run the actual classic scripts together, as the browser does. No copied
// puzzle rules or browser rendering are needed to exercise the story state.
function loadScripts(files, exports) {
  const context = vm.createContext({ console });
  for (const file of files) {
    vm.runInContext(readFileSync(join(__dirname, '..', 'game', 'js', file), 'utf8'), context, { filename: file });
  }
  return vm.runInContext(`({${exports.join(',')}})`, context);
}

const { createMemory, setFlag, checkFlag, Puzzles, Player, Dialogue, Inventory } = loadScripts(
  ['memory.js', 'puzzles.js', 'player.js', 'items.js', 'inventory.js', 'dialogue.js'],
  ['createMemory', 'setFlag', 'checkFlag', 'Puzzles', 'Player', 'Dialogue', 'Inventory']
);

function makeGame() {
  const owned = new Set(['wrench']);
  const additions = [];
  const game = {
    memory: createMemory(), lines: [], winCalls: 0, deskCalls: 0,
    inventory: {
      add(id) { additions.push(id); owned.add(id); },
      has(id) { return owned.has(id); },
      additions, justUsed: null
    },
    say(speaker, text) { this.lines.push({ speaker, text }); },
    openDesk() { this.deskCalls += 1; },
    changeScene(scene) { this.scene = scene; },
    readLogbook() { this.memory.readLogbook = true; },
    win() { this.winCalls += 1; },
    dialogue: { openConversation() {} }
  };
  game.puzzles = new Puzzles(game);
  return game;
}

test('each new visit has independent memory and unknown flags are refused', () => {
  const first = createMemory();
  const second = createMemory();
  assert.equal(first.wasKindInDialogue, null);
  assert.equal(checkFlag(first, 'wasKindInDialogue'), false);
  setFlag(first, 'readLogbook');
  assert.equal(checkFlag(first, 'readLogbook'), true);
  assert.equal(second.readLogbook, false);
  assert.throws(() => setFlag(first, 'misspelledMemory'), /Unknown memory/);
});

test('the jammed drawer needs the wrench and gives its logbook only once', () => {
  const g = makeGame();
  g.puzzles.inspect('hotspot_desk');
  assert.equal(g.inventory.has('logbook'), false);
  assert.match(g.lines.at(-1).text, /drawer|wrench/i);
  assert.equal(g.puzzles.use('wrench', 'hotspot_desk'), true);
  g.puzzles.use('wrench', 'hotspot_desk');
  assert.equal(g.puzzles.drawerOpen, true);
  assert.equal(g.inventory.has('logbook'), true);
  assert.equal(g.inventory.additions.filter(id => id === 'logbook').length, 1);
  assert.equal(g.memory.readLogbook, false, 'obtaining a book does not read it');
  g.puzzles.inspect('hotspot_desk');
  assert.equal(g.deskCalls, 1, 'the opened desk exposes the next action');
});

test('oil requires both Tobias’s written warning and Agatha’s warming advice', () => {
  const g = makeGame();
  assert.equal(g.puzzles.use('oil', 'hotspot_mainspring'), false);
  assert.match(g.lines.at(-1).text, /read|logbook/i);
  assert.equal(g.puzzles.oiled, false);
  g.readLogbook();
  assert.equal(g.puzzles.use('oil', 'hotspot_mainspring'), false);
  assert.match(g.lines.at(-1).text, /Agatha/);
  g.puzzles.warmTopic = true;
  assert.equal(g.puzzles.use('oil', 'hotspot_mainspring'), true);
  assert.equal(g.puzzles.oiled, true);
  assert.equal(g.puzzles.lampLit, false, 'warming is only one part of the repair');
  assert.equal(g.puzzles.use('oil', 'hotspot_mainspring'), false);
});

test('the bronze seal opens only after easing the cold spring', () => {
  const g = makeGame();
  assert.equal(g.puzzles.use('key', 'hotspot_mainspring'), false);
  assert.equal(g.puzzles.unsealed, false);
  g.puzzles.oiled = true;
  assert.equal(g.puzzles.use('key', 'hotspot_mainspring'), true);
  assert.equal(g.puzzles.unsealed, true);
  g.puzzles.inspect('hotspot_hatch');
  assert.equal(g.scene, 'loft');
  g.puzzles.inspect('hotspot_return');
  assert.equal(g.scene, 'lamp');
});

test('finding the watch before the socket hint leaves a different memory', () => {
  const curious = makeGame();
  curious.puzzles.inspect('hotspot_panel');
  curious.puzzles.inspect('hotspot_slot');
  curious.puzzles.inspect('hotspot_panel');
  assert.equal(curious.memory.foundWatchBeforeSlotHint, true);
  assert.equal(curious.inventory.additions.filter(id => id === 'watch').length, 1);

  const guided = makeGame();
  guided.puzzles.inspect('hotspot_slot');
  guided.puzzles.inspect('hotspot_panel');
  assert.equal(guided.memory.foundWatchBeforeSlotHint, false);
  assert.equal(guided.inventory.has('watch'), true);
});

test('trying the wrench in the socket also counts as hearing the watch hint', () => {
  const g = makeGame();
  assert.equal(g.puzzles.use('wrench', 'hotspot_slot'), false);
  assert.match(g.lines.at(-1).text, /round and brass.*watch/);
  g.puzzles.inspect('hotspot_panel');
  assert.equal(g.inventory.has('watch'), true);
  assert.equal(g.memory.foundWatchBeforeSlotHint, false);
});

test('the watch completes a repaired mechanism once and remains highlighted', () => {
  const g = makeGame();
  assert.equal(g.puzzles.use('watch', 'hotspot_slot'), false);
  assert.equal(g.winCalls, 0);
  g.puzzles.oiled = true;
  g.puzzles.unsealed = true;
  assert.equal(g.puzzles.use('watch', 'hotspot_slot'), true);
  assert.equal(g.memory.lampLit, true);
  assert.equal(g.puzzles.lampLit, true);
  assert.equal(g.inventory.justUsed, 'watch');
  assert.equal(g.puzzles.use('watch', 'hotspot_slot'), false);
  assert.equal(g.winCalls, 1);
});

test('invalid combinations answer in character without advancing a puzzle', () => {
  const g = makeGame();
  assert.equal(g.puzzles.use('wrench', 'hotspot_widow'), false);
  assert.match(g.lines.at(-1).text, /not a hinge/);
  assert.equal(g.puzzles.solvedCount, 0);
  g.puzzles.use('wrench', 'hotspot_slot');
  assert.match(g.lines.at(-1).text, /round and brass.*watch/);
});

test('an interaction clicked mid-walk replaces the old action and fires once on arrival', () => {
  const player = new Player(0, 0);
  let abandoned = 0;
  let completed = 0;
  player.walkTo(800, 0, () => abandoned++);
  player.update(0.1);
  assert.equal(player.walking, true);
  player.walkTo(200, 0, () => completed++);
  assert.equal(completed, 0);
  player.update(1);
  player.update(1);
  assert.equal(player.x, 200);
  assert.equal(player.walking, false);
  assert.equal(player.pendingAction, null);
  assert.equal(abandoned, 0);
  assert.equal(completed, 1);
});

test('clicking a nearby hotspot fires immediately; a floor walk cancels a queued interaction', () => {
  const player = new Player(20, 20);
  let calls = 0;
  player.walkTo(20, 20, () => calls++);
  assert.equal(calls, 1);
  player.walkTo(600, 20, () => calls++);
  player.update(0.1);
  player.walkTo(100, 20);
  player.update(1);
  assert.equal(calls, 1);
});

test('Agatha redirects an unread warming question, then remembers that Pell read Tobias’s words', () => {
  const g = makeGame();
  const dialogue = new Dialogue(g);
  assert.equal(dialogue.getTopics().find(topic => topic.id === 'warm').locked, true);
  dialogue.choose('warm');
  assert.equal(g.puzzles.warmTopic, false);
  assert.match(g.lines.at(-1).text, /logbook on the desk/);
  g.readLogbook();
  assert.equal(dialogue.getTopics().find(topic => topic.id === 'warm').locked, false);
  dialogue.choose('warm');
  assert.equal(g.puzzles.warmTopic, true);
  assert.match(g.lines.at(-1).text, /You read his words/);
  assert.match(g.lines.at(-1).text, /Look behind the desk/);
  dialogue.choose('warm');
  assert.doesNotMatch(g.lines.at(-1).text, /You read his words/, 'the personal acknowledgement is not repeated');
});

test('asking about Tobias before his introduction earns the bonus once', () => {
  const early = makeGame();
  const earlyDialogue = new Dialogue(early);
  earlyDialogue.choose('tobias');
  assert.equal(early.memory.mentionedTobiasByName, true);
  assert.match(early.lines.at(-1).text, /before I even said his name/);
  earlyDialogue.choose('tobias');
  assert.doesNotMatch(early.lines.at(-1).text, /before I even said his name/);

  const late = makeGame();
  const lateDialogue = new Dialogue(late);
  lateDialogue.choose('hello');
  lateDialogue.choose('tobias');
  assert.doesNotMatch(late.lines.at(-1).text, /before I even said his name/);
});

test('both permission choices give the same key while preserving different personal memories', () => {
  for (const [choice, kind] of [['kind', true], ['blunt', false]]) {
    const g = makeGame();
    const dialogue = new Dialogue(g);
    dialogue.choose(choice);
    assert.equal(g.inventory.has('key'), false, 'a choice cannot be selected before the question');
    assert.equal(g.memory.wasKindInDialogue, null);
    assert.equal(dialogue.getTopics().some(topic => topic.id === 'why'), false);
    dialogue.choose('why');
    assert.equal(dialogue.choice, false);
    g.puzzles.oiled = true;
    assert.equal(dialogue.getTopics().some(topic => topic.id === 'why'), true);
    dialogue.choose('why');
    assert.equal(dialogue.choice, true);
    assert.equal(g.memory.askedWhySealed, true);
    dialogue.choose(choice);
    assert.equal(g.inventory.has('key'), true);
    assert.equal(g.memory.wasKindInDialogue, kind);
    assert.equal(dialogue.choice, false);
    assert.equal(dialogue.open, false);
    assert.match(g.lines.at(-1).text, kind ? /someone to want it lit/ : /The job/);
  }
});

test('Agatha keeps Pell’s first answer when the permission question is revisited', () => {
  for (const [first, opposite, kind] of [['kind', 'blunt', true], ['blunt', 'kind', false]]) {
    const g = makeGame();
    const dialogue = new Dialogue(g);
    g.puzzles.oiled = true;
    dialogue.openConversation();
    dialogue.choose('why');
    dialogue.choose(first);
    assert.equal(g.memory.wasKindInDialogue, kind);
    dialogue.openConversation();
    dialogue.choose('why');
    assert.equal(dialogue.choice, false, 'revisiting recalls the answer instead of offering a rewrite');
    assert.match(g.lines.at(-1).text, kind ? /keeping those words/ : /remember what you said/);
    dialogue.choose(opposite);
    assert.equal(g.memory.wasKindInDialogue, kind);
    assert.equal(g.inventory.additions.filter(id => id === 'key').length, 1);
  }
});

test('revisiting Agatha after the light returns adds a response shaped by kindness', () => {
  const kind = makeGame();
  const dialogue = new Dialogue(kind);
  dialogue.openConversation();
  assert.equal(kind.lines.length, 0);
  kind.memory.lampLit = true;
  kind.memory.wasKindInDialogue = true;
  dialogue.openConversation();
  assert.match(kind.lines.at(-1).text, /enough light for two/);
  const blunt = makeGame();
  blunt.memory.lampLit = true;
  blunt.memory.wasKindInDialogue = false;
  new Dialogue(blunt).openConversation();
  assert.match(blunt.lines.at(-1).text, /remain a little longer/);
});

test('inventory keeps unique known objects and reading the book records knowledge', () => {
  const g = makeGame();
  const inventory = new Inventory(g);
  inventory.add('wrench');
  inventory.add('logbook');
  inventory.add('logbook');
  inventory.add('inventedItem');
  assert.equal(inventory.items.length, 2);
  assert.equal(g.memory.readLogbook, false);
  inventory.select('logbook');
  assert.equal(g.memory.readLogbook, true);
  assert.equal(inventory.selected, null, 'reading never arms the book as a use-item action');
  inventory.select('logbook');
  assert.equal(inventory.selected, null);
  assert.equal(inventory.has('logbook'), true, 'reading retains the physical book');
});
