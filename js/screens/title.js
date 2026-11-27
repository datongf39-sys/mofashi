/* 标题界面 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let el = null;
  let inited = false;

  function startNew() {
    if (MGP.game.isResumable()) {
      MGP.modal.confirm({
        kicker: 'ADMISSIO NOVA',
        title: '开始新的入学',
        message: '本机已有一份入学进度。开始新的入学将覆盖它，是否继续？',
        okLabel: '重新开始',
        cancelLabel: '保留进度',
        danger: true,
        onOk: function () {
          MGP.game.reset();
          MGP.router.go('envelope');
        }
      });
      return;
    }
    MGP.game.reset();
    MGP.router.go('envelope');
  }

  const screen = {
    onEnter: function () {
      if (!el) return;
      const school = MGP.data.school;
      const motto = el.querySelector('[data-bind="motto-latin"]');
      if (motto) motto.textContent = school.mottoLatin;

      const continueBtn = el.querySelector('[data-action="continue"]');
      if (continueBtn) continueBtn.classList.toggle('is-hidden', !MGP.game.isResumable());
    }
  };

  function init() {
    if (inited) return;
    inited = true;
    el = document.getElementById('screen-title');
    if (!el) return;
    screen.el = el;

    el.addEventListener('click', function (e) {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.getAttribute('data-action');

      if (action === 'start') startNew();
      else if (action === 'continue') MGP.router.go('main', { resume: true });
      else if (action === 'settings') MGP.settings.open();
      else if (action === 'about') MGP.about.open();
    });
  }

  MGP.screens.title = {
    el: document.getElementById('screen-title'),
    init: init,
    onEnter: screen.onEnter
  };
})(window.MGP);
