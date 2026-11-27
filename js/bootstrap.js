/* 启动：初始化数据、图标、主题、路由 */
(function (MGP) {
  'use strict';

  function boot() {
    MGP.dom.hydrateIcons(document);

    MGP.theme.init();
    MGP.game.init();

    ['title', 'envelope', 'letter', 'main'].forEach(function (name) {
      const screen = MGP.screens[name];
      if (!screen) return;
      if (screen.init) screen.init();
      MGP.router.register(name, screen);
    });

    MGP.dom.qsa('.dust').forEach(function (host) {
      MGP.dom.dust(host, host.classList.contains('dust--title') ? 26 : 14);
    });

    MGP.router.boot('title');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window.MGP);
