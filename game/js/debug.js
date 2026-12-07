// Reproducible real game states for the capture runner; never exposed as a play control.
function debugSetState(name) {
  const g = window.game;
  if (!g || !['screenshot1', 'screenshot2', 'screenshot3'].includes(name)) return false;
  g.reset();
  g.endingShot = name === 'screenshot3';
  g.puzzles.endingShot = g.endingShot;
  g.time = 4.25;
  g.showLabels = true;
  g.puzzles.drawerOpen = true;
  g.inventory.add('logbook');
  g.memory.readLogbook = true;
  g.player.x = 520; g.player.y = 520;
  if (name === 'screenshot1') {
    g.say('AGATHA', 'You read his words. Good — he always wrote better than he spoke.');
  } else {
    g.puzzles.warmTopic = true; g.puzzles.oiled = true;
    g.puzzles.lightAsked = true; g.puzzles.canFix = true;
    g.puzzles.tobiasIntroduced = true;
    g.inventory.add('oil');
    if (name === 'screenshot2') {
      g.memory.askedWhySealed = true;
      g.dialogue.open = true; g.dialogue.choice = true;
      // The choice panel (x:35-555, y:87-296) covers the above-chair label
      // anchor, so drop this shot's chair label below the chair instead.
      const widow = g.scene.hotspots.find(h => h.id === 'hotspot_widow');
      if (widow) widow.labelAt = [200, 488];
      g.say('AGATHA', 'Because if it’s fixed, it doesn’t need me anymore. It just needs the key. And I don’t… I don’t have anywhere else to remain.');
    } else {
      g.memory.wasKindInDialogue = true;
      g.puzzles.unsealed = true;
      g.inventory.add('key'); g.inventory.add('watch');
      g.inventory.justUsed = 'watch';
      g.scene = g.scenes.loft;
      g.player.x = 600; g.player.y = 470;
      g.puzzles.lampLit = true; g.memory.lampLit = true;
      g.ended = true; g.winTime = 3.5;
      g.say('AGATHA', 'Go on, then. Tell him the light’s still burning. He’ll want to know.');
    }
  }
  g.scene.update(g); g.render();
  return true;
}
