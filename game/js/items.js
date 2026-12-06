/* Pocket-sized line engravings, drawn from the same brass as the lighthouse. */
const ITEMS = {
  wrench: { id: 'wrench', name: 'Wrench', validUse: ['hotspot_desk'], draw(ctx, x, y, size) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size / 32, size / 32); ctx.rotate(-0.45);
    ctx.beginPath(); ctx.moveTo(-3, 14); ctx.lineTo(-3, -5); ctx.lineTo(-8, -9);
    ctx.lineTo(-8, -15); ctx.lineTo(-3, -11); ctx.lineTo(3, -11); ctx.lineTo(8, -15);
    ctx.lineTo(8, -9); ctx.lineTo(3, -5); ctx.lineTo(3, 14); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();
  } },
  logbook: { id: 'logbook', name: 'Logbook', validUse: ['hotspot_mainspring'], draw(ctx, x, y, size) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size / 32, size / 32);
    ctx.strokeRect(-11, -14, 22, 28); ctx.beginPath(); ctx.moveTo(-7, -14); ctx.lineTo(-7, 14);
    ctx.moveTo(-2, -6); ctx.lineTo(6, -6); ctx.moveTo(-2, -1); ctx.lineTo(6, -1);
    ctx.moveTo(-2, 4); ctx.lineTo(4, 4); ctx.stroke(); ctx.restore();
  } },
  key: { id: 'key', name: 'Brass Key', validUse: ['hotspot_mainspring'], draw(ctx, x, y, size) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size / 32, size / 32); ctx.rotate(-0.6);
    ctx.beginPath(); ctx.arc(0, -8, 6, 0, Math.PI * 2); ctx.moveTo(0, -2);
    ctx.lineTo(0, 15); ctx.lineTo(8, 15); ctx.moveTo(0, 9); ctx.lineTo(6, 9); ctx.stroke(); ctx.restore();
  } },
  oil: { id: 'oil', name: 'Oil Flask', validUse: ['hotspot_mainspring'], draw(ctx, x, y, size) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size / 32, size / 32);
    ctx.beginPath(); ctx.moveTo(-5, -13); ctx.lineTo(5, -13); ctx.lineTo(5, -6);
    ctx.bezierCurveTo(14, 0, 11, 11, 8, 14); ctx.lineTo(-8, 14);
    ctx.bezierCurveTo(-11, 11, -14, 0, -5, -6); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -16); ctx.lineTo(6, -16); ctx.moveTo(-7, 5); ctx.lineTo(7, 5); ctx.stroke(); ctx.restore();
  } },
  watch: { id: 'watch', name: "Tobias's Watch", validUse: ['hotspot_slot'], draw(ctx, x, y, size) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size / 32, size / 32);
    ctx.beginPath(); ctx.arc(0, 2, 12, 0, Math.PI * 2); ctx.moveTo(3, -13);
    ctx.arc(0, -13, 3, 0, Math.PI * 2); ctx.moveTo(0, 2); ctx.lineTo(-5, -5);
    ctx.moveTo(0, 2); ctx.lineTo(-7, 6); ctx.stroke(); ctx.restore();
  } }
};
