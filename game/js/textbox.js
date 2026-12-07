/* This wrapper is shared by the spoken text, journal and conversation panel. */
function wrapText(ctx, text, x, y, maxWidth, lineHeight, draw = true) {
  let count = 0;
  for (const paragraph of String(text).split('\n')) {
    let line = '';
    for (const word of paragraph.split(' ')) {
      const next = line ? line + ' ' + word : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        if (draw) ctx.fillText(line, x, y + count * lineHeight); count++; line = word;
      } else line = next;
    }
    if (draw) ctx.fillText(line, x, y + count * lineHeight); count++;
  }
  return count;
}

class Textbox {
  constructor() { this.speaker = 'PELL'; this.text = ''; }
  set(speaker, text) { this.speaker = speaker; this.text = text; }
  render(ctx, choiceOpen = false) {
    // Choice instructions are interface chrome; retain the spoken line in state.
    const speaker = choiceOpen ? 'PELL' : this.speaker;
    const text = choiceOpen ? "Choose Pell's answer — Agatha is waiting." : this.text;
    ctx.save();
    ctx.shadowColor = '#00000070'; ctx.shadowBlur = 15;
    ctx.fillStyle = PALETTE.paper; ctx.fillRect(30, 580, 1220, 81); ctx.shadowBlur = 0;
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 1; ctx.strokeRect(34.5, 584.5, 1211, 72);
    ctx.fillStyle = PALETTE.ink; ctx.fillRect(30, 580, 5, 81);
    ctx.font = 'bold 11px Arial, sans-serif'; ctx.fillStyle = '#69573f';
    ctx.fillText(speaker.toUpperCase().split('').join(' '), 54, 599);
    ctx.fillStyle = PALETTE.ink;
    const fontSize = choiceOpen ? 22 : text.length > 285 ? 18 : text.length > 210 ? 20 : 23;
    ctx.font = fontSize + 'px Georgia, serif';
    wrapText(ctx, text, 54, text.length > 285 ? 614 : 625, 1165, fontSize + 4);
    ctx.restore();
  }
}
