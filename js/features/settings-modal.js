/* 设定：主题配色、重新入学 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  const SWATCH = {
    default: ['#E8C5C5', '#C9A84C', '#FDF6F0'],
    dark: ['#D4A0A0', '#D4AA5A', '#1A1014'],
    blue: ['#A8C0D6', '#C9A84C', '#F5F7FA']
  };

  MGP.settings = {
    open: function () {
      let currentTheme = MGP.theme.current();

      const grid = dom.el('div', { class: 'theme-grid' });
      const cards = {};

      MGP.theme.list.forEach(function (theme) {
        const swatch = dom.el('span', { class: 'theme-card__swatch' });
        (SWATCH[theme.id] || []).forEach(function (color) {
          const cell = dom.el('i');
          cell.style.background = color;
          swatch.appendChild(cell);
        });

        const card = dom.el('button', {
          class: 'theme-card' + (currentTheme === theme.id ? ' is-on' : ''),
          attrs: { type: 'button' },
          dataset: { themeId: theme.id }
        }, [
          swatch,
          dom.el('span', { class: 'theme-card__text' }, [
            dom.el('b', { text: theme.name }),
            dom.el('span', { text: theme.note })
          ]),
          dom.el('span', { class: 'theme-card__mark', html: MGP.icons.get('check', 16) })
        ]);

        card.addEventListener('click', function () {
          currentTheme = MGP.theme.set(theme.id);
          Object.keys(cards).forEach(function (id) {
            cards[id].classList.toggle('is-on', id === currentTheme);
          });
        });

        cards[theme.id] = card;
        grid.appendChild(card);
      });

      const danger = dom.el('div', { class: 'settings__danger' }, [
        dom.el('p', { text: '重新入学将清除本机的入学进度与角色信息，主题设置会保留。' }),
        dom.el('button', {
          class: 'btn btn--danger btn--sm',
          attrs: { type: 'button' },
          text: '重新入学'
        })
      ]);

      const reBtn = danger.querySelector('button');
      reBtn.addEventListener('click', function () {
        MGP.modal.confirm({
          kicker: 'RESET',
          title: '重新入学',
          message: '确认清除当前进度，回到标题界面吗？此操作不可撤销。',
          okLabel: '重新入学',
          cancelLabel: '保留进度',
          danger: true,
          onOk: function () {
            MGP.game.reset();
            MGP.router.go('title', { force: true });
          }
        });
      });

      const body = dom.el('div', { class: 'form' }, [
        dom.el('section', { class: 'field' }, [
          dom.el('p', { class: 'field__label' }, [
            dom.el('b', { text: '主题配色' }),
            dom.el('span', { text: 'THEME' })
          ]),
          grid,
          dom.el('p', { class: 'field__hint', text: '切换立即生效，并会保存在本机。' })
        ]),
        dom.el('section', { class: 'field' }, [
          dom.el('p', { class: 'field__label' }, [
            dom.el('b', { text: '存档' }),
            dom.el('span', { text: 'DATA' })
          ]),
          danger
        ])
      ]);

      MGP.modal.open({
        kicker: 'OPTIONES',
        title: '设定',
        sub: '外观与本机数据',
        body: body,
        footerNote: '界面原型 v0.1',
        actions: [{ label: '完成', kind: 'ghost' }]
      });
    }
  };
})(window.MGP);
