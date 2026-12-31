/* Korona Cieni — start aplikacji i pętla gry */
(function () {
  const CG = (window.CG = window.CG || {});
  function boot() {
    const canvas = document.getElementById('game');
    if (!canvas) return;
    const game = new CG.Game(canvas);
    const ui = new CG.UI(game);
    game.ui = ui;
    CG.game = game; CG.ui = ui;
    game.init();

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (game.scene === 'world' && game.state && game.mode === null && !document.hidden) {
        game.playTime += dt;
        game.state.stats.playTime += dt;
      }
      try {
        game.update(dt);
        game.render();
      } catch (err) {
        console.error(err);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && game.scene === 'world' && game.state && game.mode === null) game.saveGame();
    });
    window.addEventListener('pagehide', () => {
      if (game.scene === 'world' && game.state && !game.state.progress.ending) game.saveGame();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
