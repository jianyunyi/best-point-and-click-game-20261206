// The room, story and interface meet here; simulation time never comes from wall-clock time.
class Game {
  constructor(canvas, seed = 1) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d'); this.seed = seed;
    this.background = new BackgroundRenderer(seed);
    this.scenes = { lamp: new LampRoom(), loft: new GearLoft() };
    this.npc = new NPC();
    this.cursor = new Cursor(this);
    this.textbox = new Textbox();
    this.time = 0; this.shotMode = false;
    this.reset();
    this.input = new Input(this, canvas);
  }
  reset() {
    this.memory = createMemory();
    this.puzzles = new Puzzles(this);
    this.endingShot = false; this.puzzles.endingShot = false;
    this.player = new Player(520, 520);
    this.inventory = new Inventory(this);
    this.inventory.add('wrench');
    this.dialogue = new Dialogue(this);
    this.scene = this.scenes.lamp;
    this.bookOpen = false; this.deskOpen = false;
    this.showLabels = false; this.ended = false; this.winTime = 0;
    this.cursor.hover = null;
    this.say('PELL', 'The storm will reach Brindlemere by nightfall. The lamp is dark. Someone is still sitting beside it.');
    this.scene.update(this);
  }
  say(speaker, text) { this.textbox.set(speaker, text); }
  closeOverlays() { this.dialogue.close(); this.bookOpen = false; this.deskOpen = false; }
  readLogbook() {
    this.memory.readLogbook = true;
    this.bookOpen = true; this.deskOpen = false; this.dialogue.close();
    this.say('PELL', 'Cold metal snaps. Warm it first. Tobias left his instructions in the margins. Agatha would know what he meant.');
  }
  openDesk() { this.deskOpen = true; this.bookOpen = false; this.dialogue.close(); }
  changeScene(id) {
    this.closeOverlays(); this.scene = this.scenes[id];
    this.player = id === 'loft' ? new Player(370, 539) : new Player(520, 520);
    this.cursor.hover = null;
    this.say(id === 'loft' ? 'PELL' : 'AGATHA', id === 'loft'
      ? 'The Gear Loft. The shaft runs straight to the lamp above. There’s something loose beneath the dust.'
      : this.memory.lampLit ? 'I had forgotten how the shadows move when it turns. Stay a moment, Pell.' : 'Still here, dear. Take your time.');
  }
  win() {
    this.ended = true; this.winTime = this.time;
    this.inventory.selected = null;
    let line = this.memory.wasKindInDialogue === true
      ? 'Go on, then. Tell him the light’s still burning. He’ll want to know.'
      : '…Good. That’s done, then.';
    if (this.memory.foundWatchBeforeSlotHint) line += ' You found what he hid before you knew you needed it.';
    this.say('AGATHA', line);
  }
  handleClick(x, y) {
    // Shot staging is a reproducible frame; debug states outside ?shot remain playable.
    if (this.shotMode) return;
    if (this.ended && this.replayButtonContains(x, y)) { this.reset(); return; }
    if (x >= 1110 && y >= 33 && y <= 55) { this.showLabels = !this.showLabels; return; }
    if (this.inventory.click(x, y)) return;
    if (this.bookOpen) { this.bookOpen = false; return; }
    if (this.deskOpen) {
      if (x >= 846 && x <= 1224 && y >= 296 && y <= 475) {
        if (y >= 354 && y < 405) { this.readLogbook(); return; }
        if (y >= 405 && y <= 454) {
          this.deskOpen = false;
          if (!this.inventory.has('oil')) {
            this.inventory.add('oil');
            this.say('PELL', this.puzzles.warmTopic ? 'A flask of lamp oil, tucked against a warm copper pipe. Just as Agatha said.' : 'A lamp-oil flask. Still warm, tucked against the copper pipe behind the desk.');
          } else this.say('PELL', 'Only dust and a warm pipe behind the desk now.');
          return;
        }
      }
      this.deskOpen = false;
      return;
    }
    if (this.dialogue.open) { this.dialogue.click(x, y); return; }
    if (y >= 580 || y < 80) return;
    const hotspot = this.scene.hotspotAt(x, y);
    if (hotspot) {
      const item = this.inventory.selected;
      const target = hotspot.id;
      const sceneId = this.scene.id;
      const action = () => {
        if (this.scene.id !== sceneId) return;
        if (item) {
          this.puzzles.use(item, target);
          this.inventory.selected = null;
        } else this.puzzles.inspect(target);
        this.scene.update(this);
      };
      this.player.walkTo(hotspot.mark[0], hotspot.mark[1], action);
      return;
    }
    if (this.scene.canWalk(x, y)) {
      this.closeOverlays(); this.player.walkTo(x, Math.min(565, Math.max(510, y)));
    } else if (this.inventory.selected) {
      this.inventory.selected = null;
      this.say('PELL', 'Put away for now. There’s time to look.');
    }
  }
  update(dt) {
    if (this.shotMode) return;
    this.time += dt;
    this.player.update(dt);
    this.scene.update(this);
  }
  objective() {
    if (this.memory.lampLit) return 'The light turns again';
    if (this.scene.id === 'loft') return 'Find what Tobias carried';
    if (this.puzzles.unsealed) return 'Follow the winding shaft below';
    if (this.inventory.has('key')) return 'Open the bronze seal';
    if (this.puzzles.oiled) return 'Ask why Agatha sealed the hatch';
    if (this.puzzles.warmTopic) return this.inventory.has('oil') ? 'Warm the binding mainspring' : 'Look behind the keeper’s desk';
    if (this.memory.readLogbook) return 'Ask Agatha how to warm the spring';
    if (this.puzzles.drawerOpen) return 'Read Tobias’s last words';
    return 'Look closer. The room remembers.';
  }
  renderHeader(ctx) {
    ctx.save();
    ctx.fillStyle = PALETTE.ink; ctx.fillRect(0, 0, 1280, 56);
    ctx.strokeStyle = 'rgba(139,115,85,.5)'; ctx.beginPath(); ctx.moveTo(28, 55); ctx.lineTo(1252, 55); ctx.stroke();
    ctx.translate(39, 25); ctx.strokeStyle = PALETTE.amber;
    ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-7, 10); ctx.lineTo(-4, -7); ctx.lineTo(4, -7); ctx.lineTo(7, 10); ctx.moveTo(-8, -7); ctx.lineTo(8, -7); ctx.moveTo(0, -18); ctx.lineTo(0, -13); ctx.stroke();
    ctx.translate(-39, -25);
    ctx.fillStyle = PALETTE.paper; ctx.font = '26px Georgia, serif';
    ctx.letterSpacing = '3px'; ctx.fillText('THE CLOCKWORK WIDOW', 73, 29); ctx.letterSpacing = '0px';
    ctx.fillStyle = PALETTE.brass; ctx.font = '10px sans-serif'; ctx.letterSpacing = '2px';
    ctx.fillText('BRINDLEMERE POINT  /  A LIGHTHOUSE STORY', 76, 47); ctx.letterSpacing = '0px';
    ctx.textAlign = 'right'; ctx.fillStyle = PALETTE.light; ctx.font = '16px Georgia, serif'; ctx.fillText(this.objective(), 1235, 25);
    ctx.font = '10px sans-serif'; ctx.fillStyle = PALETTE.brass;
    ctx.letterSpacing = '1.3px';
    ctx.fillText(this.scene.title + (this.shotMode ? '' : '   ·   CLICK TO EXPLORE'), this.shotMode ? 1235 : 1082, 46);
    ctx.letterSpacing = '0px';
    if (!this.shotMode) {
      ctx.fillStyle = this.showLabels ? PALETTE.light : PALETTE.steel; ctx.fillText(this.showLabels ? '◈  HIDE NAMES' : '◈  SHOW NAMES', 1233, 46);
    }
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i < this.puzzles.solvedCount ? PALETTE.amber : PALETTE.cloud; ctx.fillRect(816 + i * 19, 49, 11, 3); }
    ctx.restore();
  }
  renderBook(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(23,26,36,.48)'; ctx.fillRect(0, 80, 1280, 495);
    ctx.shadowColor = PALETTE.ink; ctx.shadowBlur = 35;
    ctx.fillStyle = PALETTE.paper; ctx.beginPath(); ctx.roundRect(359, 127, 746, 399, 5); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = PALETTE.brass; ctx.strokeRect(372, 140, 720, 372);
    ctx.fillStyle = PALETTE.brass; ctx.font = '11px sans-serif'; ctx.letterSpacing = '2px'; ctx.fillText('THE KEEPER’S LOG  ·  TOBIAS RELL', 401, 173); ctx.letterSpacing = '0px';
    ctx.fillStyle = PALETTE.ink; ctx.font = '28px Georgia, serif'; ctx.fillText('The last unfinished page', 401, 216);
    ctx.font = '20px Georgia, serif';
    wrapText(ctx, '“Spring’s binding again. Agatha won’t let me near it till it’s hot — she says cold metal snaps.”', 401, 261, 647, 29);
    ctx.fillStyle = PALETTE.brass; ctx.font = '16px Georgia, serif'; ctx.fillText('— T.', 1000, 328);
    ctx.strokeStyle = 'rgba(139,115,85,.4)'; ctx.beginPath(); ctx.moveTo(401, 348); ctx.lineTo(1060, 348); ctx.stroke();
    ctx.fillStyle = PALETTE.ink; ctx.font = '19px Georgia, serif';
    wrapText(ctx, 'In Agatha’s careful hand: “Stopped at 11:47. If the light ever turns again, wind it with this.”', 401, 381, 642, 29);
    ctx.fillStyle = PALETTE.brass; ctx.font = '12px sans-serif'; ctx.fillText('A faint circle is pressed into the paper. A watch once rested here.', 401, 460);
    ctx.textAlign = 'right'; ctx.fillText('CLICK ANYWHERE TO CLOSE  ×', 1060, 491); ctx.restore();
  }
  renderDesk(ctx) {
    ctx.save(); ctx.shadowColor = PALETTE.ink; ctx.shadowBlur = 24;
    ctx.fillStyle = PALETTE.ink; ctx.strokeStyle = PALETTE.brass;
    ctx.beginPath(); ctx.roundRect(846, 296, 378, 177, 5); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = PALETTE.brass; ctx.font = '12px sans-serif'; ctx.fillText('THE KEEPER’S DESK', 870, 327);
    ctx.font = '19px Georgia, serif'; ctx.fillStyle = PALETTE.paper;
    ctx.fillText('Read Tobias’s logbook', 873, 380);
    ctx.fillText('Look behind the desk', 873, 431);
    ctx.strokeStyle = 'rgba(139,115,85,.35)'; ctx.beginPath(); ctx.moveTo(868, 398); ctx.lineTo(1202, 398); ctx.stroke(); ctx.restore();
  }
  renderEnding(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(23,26,36,.92)'; ctx.strokeStyle = PALETTE.amber; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(330, 96, 620, 100, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTE.light; ctx.font = '44px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('The light turns again.', 640, 143);
    ctx.fillStyle = PALETTE.paper; ctx.font = '18px Georgia, serif';
    ctx.fillText(this.memory.wasKindInDialogue ? 'And someone still wants it lit.' : 'A promise kept, if not quite understood.', 640, 176);
    const button = this.replayButtonBounds();
    ctx.fillStyle = PALETTE.amber;
    ctx.beginPath(); ctx.roundRect(button.x, button.y, button.w, button.h, 3); ctx.fill();
    ctx.fillStyle = PALETTE.ink; ctx.font = 'bold 16px Georgia, serif'; ctx.textBaseline = 'middle';
    ctx.fillText('Play again  ↻', button.x + button.w / 2, button.y + button.h / 2);
    ctx.restore();
  }
  replayButtonBounds() {
    // A 19px line box with 10px vertical and 18px horizontal padding.
    this.ctx.save(); this.ctx.font = 'bold 16px Georgia, serif';
    const w = Math.ceil(this.ctx.measureText('Play again  ↻').width) + 36;
    this.ctx.restore();
    return { x: 1235 - w, y: 96, w, h: 39 };
  }
  replayButtonContains(x, y) {
    const b = this.replayButtonBounds();
    return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  }
  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 1280, 720);
    this.scene.render(ctx, this);
    this.renderHeader(ctx);
    if (this.ended) this.renderEnding(ctx);
    if (this.bookOpen) this.renderBook(ctx);
    if (this.deskOpen) this.renderDesk(ctx);
    if (this.dialogue.open) this.dialogue.render(ctx, this.time);
    this.textbox.render(ctx, this.dialogue.choice);
    this.inventory.render(ctx, this.time);
    this.cursor.render(ctx, this.time);
  }
}
