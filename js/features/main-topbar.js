/* 顶栏：日期、资源、通知、设定、面板开合 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let veil = null;
  let screen = null;
  let inited = false;

  function isDesktop() {
    return window.matchMedia('(min-width: 1101px)').matches;
  }

  function closeDrawers() {
    dom.qsa('.panel.is-open').forEach(function (panel) {
      panel.classList.remove('is-open');
    });
    if (veil) veil.classList.remove('is-on');
  }

  function togglePanel(name) {
    const panel = document.getElementById('panel-' + name);
    if (!panel) return;

    if (isDesktop()) {
      const hideClass = name === 'left' ? 'hide-left' : 'hide-right';
      screen.classList.toggle(hideClass);
      return;
    }

    const wasOpen = panel.classList.contains('is-open');
    closeDrawers();
    if (!wasOpen) {
      panel.classList.add('is-open');
      if (veil) veil.classList.add('is-on');
    }
  }

  const api = {
    init: function () {
      if (inited) return;
      inited = true;
      screen = document.getElementById('screen-main');
      veil = document.getElementById('drawer-veil');

      dom.qsa('[data-panel-toggle]', screen).forEach(function (btn) {
        btn.addEventListener('click', function () {
          togglePanel(btn.getAttribute('data-panel-toggle'));
        });
      });

      dom.qsa('[data-panel-close]', screen).forEach(function (btn) {
        btn.addEventListener('click', closeDrawers);
      });

      if (veil) veil.addEventListener('click', closeDrawers);

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDrawers();
      });

      dom.qsa('[data-wallet]', screen).forEach(function (btn) {
        btn.addEventListener('click', function () {
          MGP.toast.show('金币与魔力水晶将在后续版本开放。');
        });
      });

      const media = window.matchMedia('(min-width: 1101px)');
      const onChange = function () {
        closeDrawers();
        if (!media.matches) screen.classList.remove('hide-left', 'hide-right');
      };
      if (media.addEventListener) media.addEventListener('change', onChange);
      else if (media.addListener) media.addListener(onChange);
    },

    render: function () {
      const player = MGP.game.state.player;
      const nameEl = document.getElementById('topbar-name');
      const avatarEl = document.getElementById('topbar-avatar');
      if (nameEl) nameEl.textContent = player.name || '新生';
      if (avatarEl) MGP.avatar.fill(avatarEl, player);
    },

    close: closeDrawers
  };

  MGP.mainTopbar = api;
})(window.MGP);
