/* Topics are doors opened by what Pell has actually learned. */
class Dialogue {
  constructor(game) {
    this.game = game; this.open = false; this.choice = false; this.lastPellLine = '';
    this.rows = []; this.panel = { x: 60, y: 115, w: 500, h: 0 };
  }
  openConversation() {
    this.open = true; this.choice = false; this.lastPellLine = '';
    if (this.game.memory.lampLit) {
      this.game.say('AGATHA', this.game.memory.wasKindInDialogue === true
        ? 'Listen. I had forgotten how the light sounds when it turns. Stay a moment, Pell. There is enough light for two.'
        : 'The ships will find their way now. I suppose I shall remain a little longer.');
    }
  }
  close() { this.open = false; this.choice = false; this.lastPellLine = ''; }
  getTopics() {
    const p = this.game.puzzles, m = this.game.memory;
    const topics = [
      { id: 'hello', label: 'Hello' },
      { id: 'light', label: 'What happened to the light?' }
    ];
    if (p.lightAsked) topics.push({ id: 'fix', label: 'Can I fix it?' });
    topics.push({ id: 'warm', label: 'Warm it first', locked: !m.readLogbook });
    if (p.oiled) topics.push({ id: 'why', label: 'Why did you seal the hatch?' });
    topics.push({ id: 'tobias', label: p.tobiasIntroduced ? 'Tell me about Tobias' : 'Tobias — the name on her chair' });
    return topics;
  }
  choose(id) {
    const g = this.game, p = g.puzzles, m = g.memory;
    this.lastPellLine = '';
    if (id === 'end') { this.close(); return; }
    if (id === 'hello') {
      this.lastPellLine = "…Hello? I didn't know anyone still lived up here.";
      p.tobiasIntroduced = true;
      g.say('AGATHA', "I don't live, dear. I remain. Tobias's word, not mine. He thought it sounded less sad.");
    } else if (id === 'light') {
      p.lightAsked = true;
      g.say('AGATHA', "It stopped turning three nights back. Cold snapped the spring's nerve, I expect. Mine too, some days.");
    } else if (id === 'fix') {
      p.canFix = true; p.tobiasIntroduced = true;
      g.say('AGATHA', "You can try. Mind the mainspring — it's not fond of cold hands. Read first. Tobias always wrote things down.");
    } else if (id === 'warm') {
      if (!m.readLogbook) {
        g.say('AGATHA', 'Ask him yourself. He wrote it all in the logbook on the desk.');
      } else {
        p.warmTopic = true;
        const memoryLine = p.heardLogbookPraise ? '' : 'You read his words. Good — he always wrote better than he spoke. ';
        p.heardLogbookPraise = true;
        g.say('AGATHA', memoryLine + "There's oil, somewhere drier than the drawer. He never trusted drawers. Trusted me, though. Look behind the desk.");
      }
    } else if (id === 'why') {
      if (!p.oiled) return;
      if (typeof m.wasKindInDialogue === 'boolean') {
        g.say('AGATHA', m.wasKindInDialogue
          ? "You said I didn't need a reason to stay. I am keeping those words, Pell. The key is yours."
          : 'The light needs to work. Yes. You have the key now, Pell. I remember what you said.');
        return;
      }
      m.askedWhySealed = true; this.choice = true;
      g.say('AGATHA', "Because if it's fixed, it doesn't need me anymore. It just needs the key. And I don't — [gears click] — I don't have anywhere else to remain.");
    } else if (id === 'kind' || id === 'blunt') {
      if (!this.choice || typeof m.wasKindInDialogue === 'boolean') return;
      m.wasKindInDialogue = id === 'kind'; m.askedWhySealed = true;
      g.inventory.add('key'); this.choice = false;
      g.say('AGATHA', id === 'kind'
        ? 'Tobias always said a lighthouse needs someone to want it lit. Not just a spring. Here. Take the brass key.'
        : "The job. Yes. That was his word, too. Here's the brass key. Mind the seal.");
      this.close();
    } else if (id === 'tobias') {
      m.mentionedTobiasByName = true;
      const early = !p.tobiasIntroduced && !p.tobiasBonusPlayed;
      const bonus = early ? "You asked about him before I even said his name. You're paying attention. Good. " : '';
      if (early) p.tobiasBonusPlayed = true;
      p.tobiasIntroduced = true;
      g.say('AGATHA', bonus + "He built lighthouses the way other men write letters they never send. This one, he finished. He just didn't finish staying.");
    }
  }
  render(ctx) {
    if (!this.open) return;
    const b = this.panel;
    if (this.choice) { this.renderChoice(ctx); return; }
    b.x = 60; b.y = 115; b.w = 500;
    b.h = 140 + this.getTopics().length * 36 + (this.lastPellLine ? 55 : 0);
    ctx.save(); ctx.shadowColor = '#000000aa'; ctx.shadowBlur = 28;
    ctx.fillStyle = '#171a24f5'; ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 3); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 1; ctx.strokeRect(b.x + 5.5, b.y + 5.5, b.w - 11, b.h - 11);
    ctx.fillStyle = PALETTE.brass; ctx.font = '11px Arial, sans-serif'; ctx.fillText('M R S .  A G A T H A  R E L L', b.x + 25, b.y + 30);
    ctx.font = 'italic 17px Georgia, serif'; ctx.fillStyle = PALETTE.paper;
    ctx.fillText(this.choice ? 'A place to remain' : 'A voice among the gears', b.x + 25, b.y + 58);
    ctx.strokeStyle = '#8b735550'; ctx.beginPath(); ctx.moveTo(b.x + 25, b.y + 73); ctx.lineTo(b.x + b.w - 25, b.y + 73); ctx.stroke();
    this.rows = [];
    {
      let y = b.y + 86;
      if (this.lastPellLine) {
        ctx.font = 'italic 16px Georgia, serif'; ctx.fillStyle = PALETTE.brass;
        wrapText(ctx, 'Pell: “' + this.lastPellLine + '”', b.x + 25, y + 13, b.w - 50, 21);
        y += 55;
      }
      for (const topic of this.getTopics()) {
        this.drawRow(ctx, topic.id, topic.label, y, topic.locked, false); y += 36;
      }
      this.drawRow(ctx, 'end', 'End conversation', y + 12, false, false);
    }
    ctx.restore();
  }
  renderChoice(ctx) {
    const b = this.panel;
    b.x = 35; b.y = 87; b.w = 520; b.h = 209;
    ctx.save(); ctx.shadowColor = '#000000aa'; ctx.shadowBlur = 24;
    ctx.fillStyle = '#171a24f5'; ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 3); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = PALETTE.brass; ctx.strokeRect(b.x + 4.5, b.y + 4.5, b.w - 9, b.h - 9);
    ctx.font = '11px Arial, sans-serif'; ctx.fillStyle = PALETTE.brass;
    ctx.fillText('A G A T H A  R E L L   ·   A PLACE TO REMAIN', b.x + 19, b.y + 24);
    ctx.font = '16px Georgia, serif'; ctx.fillStyle = PALETTE.paper;
    const lines = wrapText(ctx, "“Because if it's fixed, it doesn't need me anymore. It just needs the key. And I don't —” Her gears click. “I don't have anywhere else to remain.”", b.x + 19, b.y + 47, b.w - 38, 19);
    const y = b.y + 47 + (lines - 1) * 19 + 14;
    this.rows = [];
    this.drawRow(ctx, 'kind', "You don't need a reason to stay.", y, false, true, 32, 17);
    this.drawRow(ctx, 'blunt', "The light needs to work. That's the job.", y + 38, false, true, 32, 17);
    ctx.restore();
  }
  drawRow(ctx, id, label, y, locked, boxed, height, fontSize) {
    const b = this.panel, x = b.x + 20, h = height || (boxed ? 40 : 32);
    this.rows.push({ id, x, y, w: b.w - 40, h });
    const pointer = this.game.cursor;
    const hovered = pointer && pointer.x >= x && pointer.x <= x + b.w - 40 && pointer.y >= y && pointer.y <= y + h;
    if (hovered) { ctx.fillStyle = '#d98f4e24'; ctx.fillRect(x, y, b.w - 40, h); }
    if (boxed) {
      ctx.fillStyle = '#d98f4e12'; ctx.fillRect(x, y, b.w - 40, h);
      ctx.strokeStyle = '#8b735580'; ctx.strokeRect(x + 0.5, y + 0.5, b.w - 41, h - 1);
    }
    ctx.font = (id === 'end' ? 'italic 16' : String(fontSize || 18)) + 'px Georgia, serif';
    ctx.fillStyle = locked ? '#8b7355' : id === 'end' ? '#8b7355' : PALETTE.light;
    const baseline = y + (h <= 32 ? 22 : 24);
    ctx.fillText(locked ? '◇' : '›', x + 10, baseline);
    ctx.fillText(label, x + 31, baseline);
    if (locked) {
      ctx.font = '10px Arial, sans-serif'; ctx.fillText('READ FIRST', x + b.w - 142, y + 23);
    }
  }
  click(x, y) {
    if (!this.open) return false;
    const row = this.rows.find(r => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
    if (row) { this.choose(row.id); return true; }
    const b = this.panel;
    if (x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) this.close();
    return true;
  }
}
