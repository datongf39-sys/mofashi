/* 游戏主界面 */
(function (MGP) {
  'use strict';

  let el = null;
  let inited = false;
  let openingStarted = false;
  let currentAreaId = '';

  function area() {
    return MGP.data.places.get(MGP.game.state.locationId) || MGP.data.areas.list[0];
  }

  function placeMeta(place) {
    if (!place) return '伊瑟尔学院 · 公共区域';
    if (place.scope === 'public') return '伊瑟尔学院 · 公共区域';
    if (place.parentId) return place.facultyName + ' · ' + place.parentName + ' · ' + place.kindLabel;
    return place.facultyName + ' · ' + place.kindLabel;
  }

  function renderScene() {
    const a = area();
    const nameEl = document.getElementById('scene-name');
    const enEl = document.getElementById('scene-en');
    const metaEl = document.getElementById('scene-meta');
    if (nameEl) nameEl.textContent = a.name;
    if (enEl) enEl.textContent = a.en;
    if (metaEl) metaEl.textContent = placeMeta(a);

    const mainBg = document.getElementById('main-bg');
    if (mainBg) {
      mainBg.classList.add('is-on');
      if (a.color) mainBg.style.setProperty('--place-color', a.color);
      else mainBg.style.removeProperty('--place-color');
      mainBg.dataset.scope = a.scope || 'public';
      if (currentAreaId !== a.id) {
        currentAreaId = a.id;
        MGP.scene.fade(mainBg, MGP.scene.url(a.scene), { position: a.scenePosition || 'center 40%' });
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

    if (!MGP.game.state.player.departmentId) {
      MGP.characterSheet.open({mode:'register',closable:false,onConfirm:function(){finishOpening({skipped:false});}});
      return;
    }
    MGP.game.markOpeningDone();
    MGP.game.setLocation(MGP.data.areas.defaultId);
    renderAll();

    MGP.toast.show(skipped
      ? '入学登记已确认。欢迎来到伊瑟尔。'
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

      MGP.bus.on('progress:change', renderAll);
      MGP.bus.on('player:change', function () {
        MGP.mainTopbar.render();
        MGP.mainPanels.render();
      });

      MGP.bus.on('location:change', function () {
        renderScene();
        MGP.mainPanels.render();
        MGP.mainActions.render();
      });

      MGP.data.places.list.forEach(function (a) {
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
