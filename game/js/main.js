// Plain scripts, one canvas, no build and no external resources.
(function bootLighthouse() {
  const canvas = document.getElementById('game-canvas');
  const params = new URLSearchParams(window.location.search);
  const suppliedSeed = Number.parseInt(params.get('seed') || '1', 10);
  const seed = Number.isFinite(suppliedSeed) ? suppliedSeed : 1;
  window.game = new Game(canvas, seed);
  const shotNames = { start: 'screenshot1', play: 'screenshot2', end: 'screenshot3' };
  if (shotNames[params.get('shot')]) {
    window.game.shotMode = true;
    debugSetState(shotNames[params.get('shot')]);
    requestAnimationFrame(() => {
      window.game.render();
      window.__shotReady = true;
    });
    return;
  }
  let previous = null;
  function frame(timestamp) {
    const dt = previous === null ? 0 : Math.min((timestamp - previous) / 1000, 0.05);
    previous = timestamp;
    window.game.update(dt); window.game.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
