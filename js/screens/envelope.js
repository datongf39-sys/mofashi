/* 信封开场：插画信封 → 点击火漆 → 放大进入通知书 */
(function (MGP) {
  'use strict';

  let art = null;
  let hint = null;
  let skipBtn = null;
  let timers = [];
  let staged = false;
  let inited = false;

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
  }

  function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }

  function openEnvelope() {
    if (staged) return;
    staged = true;
    art.classList.add('is-sealing');
    if (hint) hint.textContent = '火漆正在融化…';

    later(function () {
      art.classList.add('is-opening');
      if (hint) hint.textContent = '信封正在开启…';
    }, 380);

    later(function () {
      art.classList.add('is-rising');
      if (hint) hint.textContent = '信纸正在抽出…';
    }, 1120);

    later(function () {
      art.classList.add('is-zooming');
      if (hint) hint.textContent = '';
    }, 1850);

    later(function () {
      MGP.router.go('letter');
    }, 2650);
  }

  function skip() {
    if (!staged && MGP.router.isBusy()) return;
    clearTimers();
    staged = true;
    art.classList.add('is-zooming');
    MGP.router.go('letter');
  }

  function reset() {
    clearTimers();
    staged = false;
    art.classList.remove('is-sealing', 'is-opening', 'is-rising', 'is-zooming');
    if (hint) hint.textContent = '轻触火漆校徽，启封';
  }

  const api = {
    el: document.getElementById('screen-envelope'),

    init: function () {
      if (inited) return;
      inited = true;
      art = document.getElementById('envelope');
      hint = document.getElementById('env-hint');
      skipBtn = document.getElementById('env-skip');

      if (art) art.addEventListener('click', openEnvelope);
      if (skipBtn) skipBtn.addEventListener('click', skip);
    },

    onEnter: function () {
      reset();
    },

    onLeave: function () {
      clearTimers();
    }
  };

  MGP.screens.envelope = api;
})(window.MGP);
