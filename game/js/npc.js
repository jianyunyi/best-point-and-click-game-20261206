// Agatha's body is clockwork; her stillness is a choice.
class NPC {
  constructor() { this.x = 265; this.y = 440; }
  draw(ctx, time, choice = false, shotMode = false) {
    ctx.save(); ctx.translate(this.x, this.y);
    ctx.fillStyle=PALETTE.ink; ctx.strokeStyle=PALETTE.brass; ctx.lineWidth=1.3;
    ctx.beginPath(); ctx.moveTo(-44,-26); ctx.quadraticCurveTo(-43,-78,-25,-86); ctx.lineTo(20,-86);
    ctx.quadraticCurveTo(43,-65,35,-26); ctx.lineTo(47,12); ctx.quadraticCurveTo(0,24,-49,12); ctx.closePath(); ctx.fill(); ctx.stroke();
    const torso=ctx.createLinearGradient(-30,0,35,0); torso.addColorStop(0,PALETTE.ink); torso.addColorStop(.7,PALETTE.cloud); torso.addColorStop(1,PALETTE.brass);
    ctx.fillStyle=torso; ctx.beginPath(); ctx.ellipse(-1,-51,29,35,0,0,7); ctx.fill();
    ctx.strokeStyle=PALETTE.brass; ctx.lineWidth=1; ctx.beginPath(); ctx.ellipse(-1,-52,20,26,0,0,7); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-50,12,0,7); ctx.moveTo(-12,-50); ctx.lineTo(12,-50); ctx.moveTo(0,-62); ctx.lineTo(0,-38); ctx.stroke();
    for(let i=0;i<8;i++){const a=i*Math.PI/4; ctx.beginPath();ctx.arc(Math.cos(a)*23,-51+Math.sin(a)*29,1.5,0,7);ctx.fillStyle=PALETTE.brass;ctx.fill();}
    ctx.strokeStyle=PALETTE.brass; ctx.lineWidth=8; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-30,-68);ctx.lineTo(-41,-35);ctx.lineTo(-18,-27);ctx.moveTo(28,-67);ctx.lineTo(38,-36);ctx.lineTo(16,-27);ctx.stroke();
    ctx.strokeStyle=PALETTE.ink; ctx.lineWidth=5; ctx.beginPath();ctx.moveTo(-30,-67);ctx.lineTo(-41,-35);ctx.lineTo(-18,-27);ctx.moveTo(28,-66);ctx.lineTo(38,-36);ctx.lineTo(16,-27);ctx.stroke();
    ctx.fillStyle=PALETTE.brass;ctx.beginPath();ctx.arc(0,-95,6,0,7);ctx.fill();
    const face=ctx.createLinearGradient(-20,0,20,0);face.addColorStop(0,PALETTE.ink);face.addColorStop(.9,PALETTE.cloud);face.addColorStop(1,PALETTE.brass);
    ctx.fillStyle=face;ctx.beginPath();ctx.arc(0,-116,23,0,7);ctx.fill();ctx.strokeStyle=PALETTE.brass;ctx.lineWidth=1.5;ctx.stroke();
    ctx.strokeStyle=PALETTE.steel;ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,-116,18,.3,4.5);ctx.stroke();
    ctx.strokeStyle=PALETTE.brass;ctx.beginPath();ctx.moveTo(-7,-102);ctx.lineTo(7,-102);ctx.moveTo(0,-139);ctx.lineTo(0,-145);ctx.stroke();
    const pulse = choice && shotMode ? 1 : .5 + Math.sin(time * 1.3) * .5;
    ctx.shadowColor=PALETTE.amber;ctx.shadowBlur=choice?8+pulse*4:10;ctx.fillStyle=PALETTE.amber;
    ctx.globalAlpha=choice?1:.85+Math.sin(time*1.3)*.12;
    ctx.beginPath();ctx.arc(-7,-118,2.3,0,7);ctx.arc(7,-118,2.3,0,7);ctx.fill();
    ctx.restore();
  }
}
