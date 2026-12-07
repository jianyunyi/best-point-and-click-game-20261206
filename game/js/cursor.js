/* Every pointer tells you which kind of answer the room will give. */
class Cursor {
  constructor(game) { this.game = game; this.x = -100; this.y = -100; this.hover = null; }
  uiTarget() {
    const g = this.game, x = this.x, y = this.y;
    if (g.ended && x >= 1047 && y >= 94 && x <= 1235 && y <= 133) return 'Play again';
    if (x >= 1110 && y >= 43 && y <= 77) return g.showLabels ? 'Hide hotspot names' : 'Show hotspot names';
    if (y >= 668) {
      const index = g.inventory.items.findIndex((id, i) => {
        const s = g.inventory.slot(i); return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h;
      });
      if (index !== -1) {
        const id = g.inventory.items[index];
        return id === 'logbook' ? 'Read Logbook' : (g.inventory.selected === id ? 'Put away ' : 'Use ') + ITEMS[id].name;
      }
      return g.inventory.selected ? 'Put away item' : '';
    }
    if (g.bookOpen) return 'Close logbook';
    if (g.deskOpen) {
      if (x >= 846 && x <= 1224 && y >= 354 && y < 405) return 'Read Tobias’s logbook';
      if (x >= 846 && x <= 1224 && y >= 405 && y <= 454) return 'Look behind the desk';
      return 'Close desk';
    }
    if (g.dialogue.open) {
      const row = g.dialogue.rows.find(r => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
      if (row) return row.id === 'end' ? 'End conversation' : 'Reply';
      const b = g.dialogue.panel;
      if (x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) return 'End conversation';
      return '';
    }
    return null;
  }
  drawHand(ctx, x, y) {
    ctx.beginPath(); ctx.moveTo(x, y + 9); ctx.lineTo(x, y - 4); ctx.quadraticCurveTo(x + 2, y - 8, x + 4, y - 4);
    ctx.lineTo(x + 4, y + 1); ctx.lineTo(x + 8, y - 1); ctx.lineTo(x + 15, y + 3);
    ctx.lineTo(x + 14, y + 13); ctx.lineTo(x + 7, y + 17); ctx.lineTo(x + 1, y + 13);
    ctx.lineTo(x - 3, y + 7); ctx.closePath(); ctx.stroke();
  }
  render(ctx) {
    if (this.game.shotMode || this.x < 0 || this.y < 0) return;
    const x = this.x, y = this.y, item = ITEMS[this.game.inventory.selected];
    ctx.save(); ctx.lineWidth = 1.6; ctx.strokeStyle = PALETTE.light; ctx.fillStyle = PALETTE.brass;
    ctx.shadowColor = PALETTE.ink; ctx.shadowBlur = 4;
    let label = '';
    const ui = this.uiTarget();
    if (ui !== null) {
      this.drawHand(ctx, x, y); label = ui;
    } else if (item) {
      item.draw(ctx, x + 10, y + 8, 23);
      label = 'Use ' + item.name + (this.hover ? ' on ' + this.hover.label : '');
    } else if (this.hover) {
      this.drawHand(ctx, x, y);
      label = this.hover.label;
    } else if (this.game.scene.canWalk(x, y)) {
      ctx.beginPath(); ctx.ellipse(x + 2, y + 3, 3, 6, -0.45, 0, Math.PI * 2);
      ctx.ellipse(x + 11, y + 13, 3, 6, -0.45, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(x - 3, y - 3); ctx.lineTo(x + 3, y + 3);
      ctx.moveTo(x + 3, y - 3); ctx.lineTo(x - 3, y + 3); ctx.stroke();
    }
    if (label) {
      ctx.shadowBlur = 0; ctx.font = 'bold 15px Georgia, serif';
      const width = ctx.measureText(label).width + 28;
      const tx = Math.min(x + 23, 1260 - width), ty = Math.min(y + 5, 648);
      ctx.fillStyle = 'rgba(23,26,36,.92)'; ctx.strokeStyle = PALETTE.amber; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(tx, ty - 20, width, 31, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = PALETTE.light; ctx.textBaseline = 'middle'; ctx.fillText(label, tx + 14, ty - 4.5);
    }
    ctx.restore();
  }
}
