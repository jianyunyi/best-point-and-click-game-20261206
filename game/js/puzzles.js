// Four causal puzzles: a remembered instruction, a kindness, a key hidden in plain sight.
class Puzzles {
  constructor(game) {
    this.game = game;
    this.drawerOpen = false;
    this.oiled = false;
    this.unsealed = false;
    this.lampLit = false;
    this.warmTopic = false;
    this.lightAsked = false;
    this.canFix = false;
    this.tobiasIntroduced = false;
    this.tobiasBonusPlayed = false;
    this.slotHint = false;
    this.inspectedCold = false;
    this.heardLogbookPraise = false;
  }
  inspect(id) {
    const g = this.game;
    if (id === 'hotspot_widow') { g.dialogue.openConversation(); return; }
    if (id === 'hotspot_desk') {
      if (!this.drawerOpen) g.say('PELL', 'A cold cup. An unfinished letter. And a drawer swollen shut with sea air. My wrench could persuade it.');
      else g.openDesk();
    }
    if (id === 'hotspot_mainspring') {
      this.inspectedCold = true;
      if (this.lampLit) g.say('PELL', 'Turning. After all these years, it sounds almost like breathing.');
      else if (this.unsealed) g.say('PELL', 'The bronze seal is open. The winding shaft runs down through that hatch.');
      else if (this.oiled) g.say('PELL', 'Warm now. The spring wants to turn, but a bronze seal locks the winding shaft. Agatha must know why.');
      else g.say('PELL', 'Ice-cold. The spring is binding against its housing. Forcing it would snap the metal.');
    }
    if (id === 'hotspot_hatch') g.changeScene('loft');
    if (id === 'hotspot_return') g.changeScene('lamp');
    if (id === 'hotspot_slot') {
      this.slotHint = true;
      g.say('PELL', this.lampLit ? 'The little watch is turning with the lighthouse. Both keeping time again.' : 'No square socket. A round brass recess, like a watch. Someone made this to fit something they carried.');
    }
    if (id === 'hotspot_panel') {
      if (!g.inventory.has('watch')) {
        g.inventory.add('watch');
        g.memory.foundWatchBeforeSlotHint = !this.slotHint;
        g.say('PELL', 'Tobias’s pocket watch. Stopped at 11:47. The logbook said: “If the light ever turns again, wind it with this.”');
      } else g.say('PELL', 'Only dust beneath the panel now. He hid his last instruction where the mechanism could keep it.');
    }
  }
  use(item, target) {
    const g = this.game;
    if (item === 'wrench' && target === 'hotspot_desk') {
      if (!this.drawerOpen) {
        this.drawerOpen = true;
        g.inventory.add('logbook');
        g.say('PELL', 'There. The drawer gives. Tobias’s logbook — the last page is folded at the corner. Click it in the inventory to read.');
      } else g.say('PELL', 'The drawer is already open. Better to read what he left.');
      return true;
    }
    if (item === 'oil' && target === 'hotspot_mainspring') {
      if (!g.memory.readLogbook) { g.say('PELL', 'Cold metal snaps. Tobias wrote that. Warm it first. I should read his logbook properly.'); return false; }
      if (!this.warmTopic) { g.say('PELL', 'Oil on cold metal would do no good. Agatha might know how Tobias warmed it.'); return false; }
      if (this.oiled) { g.say('PELL', 'The warm lamp oil has done its work. It needs winding now.'); return false; }
      this.oiled = true;
      g.say('PELL', 'Warm lamp oil seeps between the coils. A small shiver… but the winding shaft is bronze-sealed. I should ask Agatha.');
      return true;
    }
    if (item === 'key' && target === 'hotspot_mainspring') {
      if (!this.oiled) { g.say('PELL', 'I ought to ease the spring before I open its seal.'); return false; }
      if (!this.unsealed) {
        this.unsealed = true;
        g.say('AGATHA', 'The hatch is open. Down in the Gear Loft, dear. Tobias kept the things that mattered close to the heart.');
      } else g.say('PELL', 'The seal is already open. The hatch leads to the winding gear below.');
      return true;
    }
    if (item === 'watch' && target === 'hotspot_slot') {
      if (this.lampLit) { g.say('PELL', 'The watch belongs here now. Its hands have started moving.'); return false; }
      if (!this.unsealed || !this.oiled) { g.say('PELL', 'The shaft is locked above. I need to free the heart first.'); return false; }
      g.inventory.justUsed = 'watch';
      this.lampLit = true; g.memory.lampLit = true; g.win();
      return true;
    }
    if (item === 'logbook' && target === 'hotspot_widow') { g.readLogbook(); return true; }
    if (target === 'hotspot_slot') this.slotHint = true;
    g.say('PELL', this.invalidLine(item, target));
    return false;
  }
  invalidLine(item, target) {
    if (item === 'wrench' && target === 'hotspot_widow') return 'She’s not a hinge, Pell.';
    if (target === 'hotspot_slot') return item === 'wrench' ? 'No purchase. It needs something round and brass, like a watch.' : 'The recess is round, and precisely cut. This was made for something personal.';
    if (target === 'hotspot_widow') return item === 'watch' ? 'I should let the light tell her what I found.' : 'She has waited forty years. I can at least use words.';
    if (target === 'hotspot_desk') return item === 'oil' ? 'The drawer needs leverage. The cold tea is beyond saving.' : 'The desk has kept its secrets long enough. This won’t open another.';
    if (target === 'hotspot_panel') return 'The edge is already loose. My hands should be enough.';
    if (target === 'hotspot_mainspring') return item === 'wrench' ? 'Too much force, too little warmth. There must be a gentler way.' : 'The heart asks for warmth, permission, and winding. This answers none of them.';
    return 'That has its place. I haven’t found it here.';
  }
  get solvedCount() { return Number(this.drawerOpen) + Number(this.oiled) + Number(this.unsealed) + Number(this.lampLit); }
}
