/* 屏幕路由：带幕布转场，屏幕自身的 onEnter / onLeave 负责内部状态 */
(function (MGP) {
  'use strict';

  const screens = {};
  let current = null;
  let busy = false;
  let veil = null;

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  const router = {
    register: function (name, def) {
      screens[name] = def;
      return def;
    },

    current: function () {
      return current;
    },

    isBusy: function () {
      return busy;
    },

    go: async function (name, opts) {
      const next = screens[name];
      if (!next) {
        console.warn('[router] unknown screen:', name);
        return;
      }
      if (busy) return;

      if (current === name && !(opts && opts.force)) {
        if (next.onEnter) next.onEnter(opts || {});
        return;
      }

      busy = true;
      if (!veil) veil = document.getElementById('transition-veil');
      if (veil) veil.classList.add('is-on');

      await sleep(330);

      const prev = current ? screens[current] : null;
      if (prev) {
        if (prev.el) prev.el.classList.remove('is-active');
        if (prev.onLeave) prev.onLeave();
      }

      if (next.el) next.el.classList.add('is-active');
      current = name;

      await sleep(50);
      if (next.onEnter) next.onEnter(opts || {});

      await sleep(260);
      if (veil) veil.classList.remove('is-on');

      await sleep(320);
      busy = false;
    },

    /** 初始化：直接激活首个屏幕，不走幕布 */
    boot: function (name) {
      current = name;
      const def = screens[name];
      if (def && def.el) def.el.classList.add('is-active');
      if (def && def.onEnter) def.onEnter({ boot: true });
    }
  };

  MGP.router = router;
})(window.MGP);
