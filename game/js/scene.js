class Scene {
  constructor(id, title, hotspots, walkable) {
    this.id = id; this.title = title; this.hotspots = hotspots; this.walkable = walkable;
  }
  hotspotAt(x, y) { return this.hotspots.slice().reverse().find(h => h.contains(x, y)) || null; }
  canWalk(x, y) {
    let inside = false;
    const p = this.walkable;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) inside = !inside;
    }
    return inside;
  }
  update(game) {}
  render(ctx, game) {
    game.background.render(ctx, this.id, game.time, game.puzzles, game.shotMode);
    if (this.id === 'lamp') game.npc.draw(ctx, game.time, game.dialogue.open && game.dialogue.choice, game.shotMode);
    game.player.draw(ctx, game.time);
    this.hotspots.forEach(h => h.draw(ctx, game.time, game.cursor.hover === h, game.showLabels));
  }
}
