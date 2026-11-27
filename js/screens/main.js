/* 游戏主界面 */
(function (MGP) {
  'use strict';

  let el = null;
  let inited = false;
  let openingStarted = false;
  let currentAreaId = '';

  function area() {
    return MGP.data.areas.get(MGP.game.state.locationId) || MGP.data.areas.list[0];
  }

  function renderScene() {
    const a = area();
    const nameEl = document.getElementById('scene-name');
    const enEl = document.getElementById('scene-en');
    if (nameEl) nameEl.textContent = a.name;
    if (enEl) enEl.textContent = a.en;

    const mainBg = document.getElementById('main-bg');
    if (mainBg) {
      mainBg.classList.add('is-on');
      if (currentAreaId !== a.id) {
        currentAreaId = a.id;
        MGP.scene.fade(mainBg, MGP.scene.url(a.scene), { position: 'center 40%' });
      }
    }

    const text = document.getElementById('narrative-text');
    if (text && text.textContent !== a.narrative) {
      text.textContent = a.narrative;
      text.classList.remove('is-changing');
      void text.offsetWidth;
      text.classList.add('is-changing');
    }
  }

  function renderAll() {
    MGP.mainTopbar.render();
    MGP.mainPanels.render();
    MGP.mainActions.render();
    renderScene();
  }

  function ensureFallback() {
    const player = MGP.game.state.player;
    if (!player.gender && player.raceId) {
      MGP.game.patchPlayer({
        gender: 'f',
        avatarId: MGP.presets.avatarOf(player.raceId, 'f')
      });
    }
  }

  function finishOpening(result) {
    openingStarted = false;
    const skipped = !!(result && result.skipped);
    if (skipped) ensureFallback();

    MGP.game.markOpeningDone();
    MGP.game.setLocation(MGP.data.areas.defaultId);
    renderAll();

    MGP.toast.show(skipped
      ? '已跳过迎新剧情。可随时打开「角色信息」补全登记。'
      : '入学登记完成。伊瑟尔学院已经为你打开。', 3200);
  }

  function startOpening() {
    if (openingStarted) return;
    if (MGP.game.state.openingDone) return;
    if (MGP.vn.isOpen()) return;
    openingStarted = true;
    MGP.vn.start(MGP.data.openingScript, {
      onEnd: finishOpening
    });
  }

  const api = {
    el: document.getElementById('screen-main'),

    init: function () {
      if (inited) return;
      inited = true;
      el = document.getElementById('screen-main');

      MGP.mainTopbar.init();
      MGP.mainPanels.init();
      MGP.mainActions.init();

      MGP.bus.on('player:change', function () {
        MGP.mainTopbar.render();
        MGP.mainPanels.render();
      });

      MGP.bus.on('location:change', function () {
        renderScene();
        MGP.mainPanels.render();
        MGP.mainActions.render();
      });

      MGP.data.areas.list.forEach(function (a) {
        MGP.scene.preload(MGP.scene.url(a.scene));
      });
    },

    onEnter: function (opts) {
      openingStarted = false;
      currentAreaId = '';
      renderAll();

      const options = opts || {};
      if (options.opening || !MGP.game.state.openingDone) {
        setTimeout(startOpening, 720);
      }
    },

    onLeave: function () {
      MGP.mainTopbar.close();
    }
  };

  MGP.screens.main = api;
})(window.MGP);
