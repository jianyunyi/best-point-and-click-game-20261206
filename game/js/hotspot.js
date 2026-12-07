// Scene objects share hit testing, standing marks and an amber interaction cue.
class Hotspot {
  constructor(options) { Object.assign(this, { enabled: true, radius: 0 }, options); }
  contains(x, y) {
    return this.enabled && x >= this.x && x <= this.x + this.w && y >= this.y && y <= this.y + this.h;
  }
  draw(ctx, time, hovered, showLabel) {
    if (!this.enabled) return;
    const [x, y] = this.pin;
    const pulse = 0.08 + (Math.sin(time * 1.6) + 1) * 0.035;
    ctx.save();
    ctx.strokeStyle = PALETTE.amber;
    ctx.fillStyle = PALETTE.amber;
    ctx.globalAlpha = hovered ? 0.4 : pulse;
    ctx.lineWidth = hovered ? 2 : 1;
    if (hovered) {
      ctx.beginPath(); ctx.roundRect(this.x, this.y, this.w, this.h, 14); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.fillRect(-5, -5, 10, 10);
    ctx.strokeStyle = PALETTE.light; ctx.lineWidth = 1;
    ctx.strokeRect(-1.5, -1.5, 3, 3);
    ctx.restore();
    if (showLabel) this.drawLabel(ctx);
  }
  drawLabel(ctx) {
    const [x, y] = this.labelAt || this.pin;
    ctx.save();
    ctx.font = 'bold 15px Georgia, serif';
    const width = ctx.measureText(this.label).width + 28;
    ctx.fillStyle = 'rgba(23,26,36,.92)';
    ctx.strokeStyle = PALETTE.amber;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(x - width / 2, y - 15.5, width, 31, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTE.light;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(this.label, x, y);
    ctx.restore();
  }
}
