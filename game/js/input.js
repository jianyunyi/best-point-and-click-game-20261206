// Pointer coordinates stay in the fixed canvas space even when CSS scales the game.
class Input {
  constructor(game, canvas) {
    this.game = game;
    canvas.addEventListener('pointermove', event => {
      const p = this.point(event, canvas);
      game.cursor.x = p.x; game.cursor.y = p.y;
      game.cursor.hover = game.scene.hotspotAt(p.x, p.y);
    });
    canvas.addEventListener('pointerleave', () => { game.cursor.x = -100; game.cursor.hover = null; });
    canvas.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      const p = this.point(event, canvas);
      game.handleClick(p.x, p.y);
    });
    canvas.addEventListener('contextmenu', event => { event.preventDefault(); game.inventory.selected = null; });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { game.closeOverlays(); game.inventory.selected = null; }
    });
  }
  point(event, canvas) {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * 1280 / rect.width, y: (event.clientY - rect.top) * 720 / rect.height };
  }
}
