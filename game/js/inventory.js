/* Items stay with Pell: their provenance matters as much as their use. */
class Inventory {
  constructor(game) {
    this.game = game; this.items = []; this.selected = null; this.justUsed = null;
  }
  add(id) { if (ITEMS[id] && !this.has(id)) this.items.push(id); }
  has(id) { return this.items.includes(id); }
  select(id) {
    if (!this.has(id)) return;
    if (id === 'logbook') { this.selected = null; this.game.readLogbook(); return; }
    this.selected = this.selected === id ? null : id;
  }
  slot(index) { return { x: 154 + index * 190, y: 674, w: 180, h: 38 }; }
  click(x, y) {
    if (y < 668) return false;
    for (let i = 0; i < this.items.length; i++) {
      const slot = this.slot(i);
      if (x >= slot.x && x <= slot.x + slot.w && y <= slot.y + slot.h) {
        this.select(this.items[i]); return true;
      }
    }
    this.selected = null; return true;
  }
  render(ctx, time) {
    ctx.save();
    ctx.fillStyle = PALETTE.ink; ctx.fillRect(0, 668, 1280, 52);
    ctx.strokeStyle = '#8b735560'; ctx.beginPath(); ctx.moveTo(30, 668.5); ctx.lineTo(1250, 668.5); ctx.stroke();
    ctx.fillStyle = PALETTE.brass; ctx.font = '12px Arial, sans-serif'; ctx.letterSpacing = '1.5px';
    ctx.fillText('PELL’S', 42, 687); ctx.fillText('POCKETS', 42, 703); ctx.letterSpacing = '0px';
    this.items.forEach((id, i) => {
      const item = ITEMS[id], slot = this.slot(i);
      const used = this.justUsed === id || this.game.justUsed === id;
      const active = this.selected === id || used;
      ctx.fillStyle = '#232838'; ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
      ctx.save();
      ctx.strokeStyle = active ? PALETTE.amber : PALETTE.brass; ctx.lineWidth = used ? 2 : 1;
      if (used) { ctx.shadowColor = 'rgba(217,143,78,.35)'; ctx.shadowBlur = 6; }
      const inset = used ? 1 : 0.5;
      ctx.strokeRect(slot.x + inset, slot.y + inset, slot.w - inset * 2, slot.h - inset * 2);
      ctx.restore();
      ctx.strokeStyle = active ? PALETTE.light : PALETTE.brass; ctx.fillStyle = PALETTE.brass; ctx.lineWidth = 1.5;
      item.draw(ctx, slot.x + 24, slot.y + 19, 32);
      ctx.fillStyle = PALETTE.paper; ctx.font = '15px Georgia, serif';
      ctx.fillText(item.name, slot.x + 46, slot.y + 24);
      if (id === 'logbook') {
        ctx.fillStyle = PALETTE.brass; ctx.font = '8px Arial, sans-serif'; ctx.fillText('READ', slot.x + 143, slot.y + 23);
      }
      if (used) {
        ctx.fillStyle = PALETTE.amber; ctx.fillRect(slot.x + 1, slot.y + 34, slot.w - 2, 3);
      }
    });
    if (!this.items.length) { ctx.fillStyle = PALETTE.paper; ctx.fillText('Nothing but the salt in his pockets.', 162, 697); }
    ctx.restore();
  }
}
