/* 录取通知书：横线填写 → 盖章 → 进入学院 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  let el = null;
  let hint = null;
  let seal = null;
  let blanks = null;
  let timers = [];
  let inited = false;
  let leaving = false;

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
  }

  function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }

  function paint() {
    const player = MGP.game.state.player;
    const race = MGP.data.races.get(player.raceId);

    if (player.name) {
      blanks.name.textContent = player.name;
      blanks.name.classList.add('is-filled');
    } else {
      blanks.name.textContent = '待填姓名';
      blanks.name.classList.remove('is-filled');
    }

    if (race) {
      blanks.race.textContent = MGP.data.races.displayName(race.id);
      blanks.race.classList.add('is-filled');
    } else {
      blanks.race.textContent = '待填种族';
      blanks.race.classList.remove('is-filled');
    }
  }

  function flash(node) {
    node.classList.remove('is-writing');
    void node.offsetWidth;
    node.classList.add('is-writing');
  }

  function bothFilled() {
    const player = MGP.game.state.player;
    return !!(player.name && player.raceId);
  }

  function proceed() {
    if (leaving) return;
    leaving = true;
    if (blanks) {
      blanks.name.setAttribute('aria-disabled', 'true');
      blanks.race.setAttribute('aria-disabled', 'true');
    }
    if (hint) hint.textContent = '火漆落下之后，学院的门就开了';

    later(function () {
      if (seal) seal.classList.add('is-stamped');
    }, 620);

    later(function () {
      MGP.router.go('main', { opening: true });
    }, 2000);
  }

  function openEntry() {
    if (leaving) return;
    MGP.letterEntry.open({
      onSave: function () {
        paint();
        flash(blanks.name);
        flash(blanks.race);
        if (bothFilled()) proceed();
      }
    });
  }

  const api = {
    el: document.getElementById('screen-letter'),

    init: function () {
      if (inited) return;
      inited = true;
      el = document.getElementById('letter');
      hint = document.getElementById('letter-hint');
      seal = document.getElementById('letter-seal');
      blanks = {
        name: el.querySelector('[data-field="name"]'),
        race: el.querySelector('[data-field="race"]')
      };

      Object.keys(blanks).forEach(function (key) {
        blanks[key].addEventListener('click', openEntry);
      });
    },

    onEnter: function () {
      clearTimers();
      leaving = false;
      paint();
      if (hint) {
        hint.textContent = bothFilled() ? '点击横线可修改填写' : '点击横线，填写姓名与种族';
        hint.classList.remove('is-off');
      }
      if (seal) seal.classList.remove('is-stamped');
      if (blanks.name) blanks.name.removeAttribute('aria-disabled');
      if (blanks.race) blanks.race.removeAttribute('aria-disabled');

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (el) el.classList.add('is-in');
        });
      });
    },

    onLeave: function () {
      clearTimers();
      if (el) el.classList.remove('is-in');
    }
  };

  MGP.screens.letter = api;
})(window.MGP);
