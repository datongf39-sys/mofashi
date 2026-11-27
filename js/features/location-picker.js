/* 公共区域选择：不用地图，直接以场景卡片前往 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  function open(options) {
    const opts = options || {};
    const state = MGP.game.state;

    const intro = dom.el('div', { class: 'location__intro' }, [
      dom.el('span', { html: MGP.icons.get('compass', 16) }),
      dom.el('p', { text: '学院公共区域共八处，循着方向走，便能抵达想去的地方。' })
    ]);

    const grid = dom.el('div', { class: 'location__grid' });

    MGP.data.areas.list.forEach(function (area) {
      const current = state.locationId === area.id;
      const card = dom.el('button', {
        class: 'location__card' + (current ? ' is-current' : ''),
        attrs: { type: 'button', 'aria-label': '前往' + area.name }
      }, [
        dom.el('span', { class: 'location__icon', html: MGP.icons.get(area.icon, 16) }),
        current ? dom.el('span', { class: 'location__badge', text: '此刻在此' }) : null,
        dom.el('span', { class: 'location__text' }, [
          dom.el('b', { text: area.name }),
          dom.el('i', { text: area.en })
        ])
      ]);

      card.style.backgroundImage = 'url("' + MGP.scene.url(area.scene) + '")';
      card.addEventListener('click', function () {
        if (!current) {
          MGP.game.setLocation(area.id);
          MGP.toast.show('已抵达 · ' + area.name);
        }
        modal.close();
        if (opts.onSelect) opts.onSelect(area);
      });

      grid.appendChild(card);
    });

    const body = dom.el('div', { class: 'location' }, [intro, grid]);

    const modal = MGP.modal.open({
      kicker: 'CAMPUS',
      title: '前往何处',
      sub: '伊瑟尔学院 · 公共区域',
      body: body,
      size: 'full',
      actions: [{ label: '留在此处', kind: 'quiet' }]
    });

    return modal;
  }

  MGP.locationPicker = { open: open };
})(window.MGP);
