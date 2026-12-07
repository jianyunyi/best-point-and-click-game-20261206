// Pell walks toward the most recent intention; its callback belongs to that click.
class Player {
  constructor(x = 520, y = 520) {
    this.x = x; this.y = y; this.facing = 1; this.walking = false;
    this.pendingAction = null; this.target = {x, y}; this.step = 0;
  }
  walkTo(x, y, action = null) {
    this.target = {x, y}; this.pendingAction = action;
    if (Math.abs(x - this.x) > 1) this.facing = x > this.x ? 1 : -1;
    this.walking = Math.hypot(x - this.x, y - this.y) > 1;
    if (!this.walking) this.arrive();
  }
  arrive() {
    this.x = this.target.x; this.y = this.target.y; this.walking = false;
    const intention = this.pendingAction; this.pendingAction = null;
    if (intention) intention();
  }
  update(dt) {
    if (!this.walking) return;
    const dx = this.target.x - this.x, dy = this.target.y - this.y;
    const distance = Math.hypot(dx, dy), travel = 410 * dt;
    this.step += dt * 12;
    if (distance <= travel) this.arrive();
    else { this.x += dx / distance * travel; this.y += dy / distance * travel; }
  }
  draw(ctx, time) {
    const sway = this.walking ? Math.sin(this.step) : 0;
    ctx.save(); ctx.translate(this.x, this.y);
    ctx.fillStyle = 'rgba(23,26,36,.40)'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 8, 0, 0, 7); ctx.fill();
    ctx.scale(this.facing, 1);
    ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-10, -33); ctx.lineTo(-13 + sway * 9, -5); ctx.lineTo(-6 + sway * 12, -3);
    ctx.moveTo(9, -33); ctx.lineTo(14 - sway * 9, -5); ctx.lineTo(23 - sway * 12, -3); ctx.stroke();
    ctx.translate(0, -Math.abs(sway) * 2);
    ctx.fillStyle = PALETTE.ink; ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.moveTo(-14,-101); ctx.quadraticCurveTo(-24,-90,-22,-65);
    ctx.lineTo(-31,-30); ctx.quadraticCurveTo(-6,-22,24,-29); ctx.lineTo(13,-80); ctx.lineTo(12,-98); ctx.closePath(); ctx.fill();
    // A broken rim of light separates the dark coat from the dark machinery.
    ctx.strokeStyle='rgba(244,217,160,.58)'; ctx.lineWidth=1.3; ctx.beginPath();
    ctx.moveTo(-14,-101); ctx.quadraticCurveTo(-24,-90,-22,-65); ctx.lineTo(-31,-30); ctx.quadraticCurveTo(-14,-25,0,-26); ctx.stroke();
    ctx.strokeStyle=PALETTE.brass;
    ctx.beginPath(); ctx.moveTo(-14,-100); ctx.lineTo(-5,-81); ctx.lineTo(-17,-66); ctx.moveTo(12,-98); ctx.lineTo(8,-87); ctx.lineTo(17,-50); ctx.stroke();
    ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(-14,-88); ctx.lineTo(-26,-59); ctx.lineTo(-17,-47); ctx.moveTo(12,-88); ctx.lineTo(21,-64); ctx.lineTo(25,-52); ctx.stroke();
    // The lamp-facing coat edge keeps its warm rim even while the lamp is cold.
    ctx.strokeStyle = PALETTE.amber; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(12,-98); ctx.lineTo(13,-80); ctx.lineTo(24,-29); ctx.stroke();
    ctx.fillStyle = PALETTE.ink; ctx.beginPath(); ctx.ellipse(0,-112,12,17,-.1,0,7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6,-116); ctx.lineTo(18,-109); ctx.lineTo(10,-106); ctx.fill();
    ctx.strokeStyle='rgba(139,115,85,.6)'; ctx.lineWidth=1; ctx.beginPath();ctx.moveTo(18,-109);ctx.lineTo(10,-106);ctx.lineTo(10,-101);ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-1,-125,16,7,-.09,Math.PI,Math.PI*2); ctx.lineTo(21,-124); ctx.lineTo(11,-119); ctx.lineTo(-17,-120); ctx.closePath(); ctx.fill();
    ctx.strokeStyle=PALETTE.brass; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(-15,-123); ctx.lineTo(19,-124); ctx.stroke();
    ctx.strokeStyle=PALETTE.amber; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(0,-123.5); ctx.lineTo(21,-124); ctx.lineTo(11,-119); ctx.stroke();
    ctx.strokeStyle=PALETTE.steel; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(12,-58); ctx.lineTo(17,-38); ctx.moveTo(12,-58); ctx.lineTo(6,-63); ctx.lineTo(7,-69); ctx.moveTo(12,-58); ctx.lineTo(16,-65); ctx.lineTo(13,-71); ctx.stroke();
    ctx.strokeStyle=PALETTE.light; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(13,-55); ctx.lineTo(17,-39); ctx.moveTo(16,-65); ctx.lineTo(13,-71); ctx.stroke();
    ctx.restore();
  }
}
