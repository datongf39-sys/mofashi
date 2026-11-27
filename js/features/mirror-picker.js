/* 镜厅：仅展示当前种族的男女预设形象 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  function open(host, options) {
    const opts = options || {};
    const state = MGP.game.state;
    let raceId = opts.raceId || state.player.raceId || 'human';
    let selected = state.player.gender === 'm' || state.player.gender === 'f' ? state.player.gender : '';

    const race = MGP.data.races.get(raceId);
    const raceName = race ? (race.alias ? race.name + '（' + race.alias + '）' : race.name) : '待录入';

    dom.clear(host);

    const optionsRow = dom.el('div', { class: 'mirror__glass' });
    const pictures = MGP.presets.forRace(raceId);

    pictures.forEach(function (pic) {
      const btn = dom.el('button', {
        class: 'mirror__option' + (selected === pic.gender ? ' is-on' : ''),
        attrs: { type: 'button', 'aria-pressed': selected === pic.gender ? 'true' : 'false' },
        dataset: { gender: pic.gender }
      }, [
        dom.el('img', { attrs: { src: pic.src, alt: raceName + pic.label + '预设形象', loading: 'lazy' } }),
        dom.el('span', { class: 'mirror__mark', html: MGP.icons.get('check', 14) }),
        dom.el('span', { class: 'mirror__label' }, [
          dom.el('b', { text: pic.label === '男性' ? '男' : '女' }),
          dom.el('i', { text: pic.en })
        ])
      ]);

      btn.addEventListener('click', function () {
        selected = pic.gender;
        dom.qsa('.mirror__option', host).forEach(function (node) {
          const on = node.dataset.gender === selected;
          node.classList.toggle('is-on', on);
          node.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        confirmBtn.removeAttribute('disabled');
        hint.textContent = '按确认，让镜中的身影定下来';
      });

      optionsRow.appendChild(btn);
    });

    const hint = dom.el('p', { class: 'mirror__hint', text: selected ? '已选定一道身影' : '镜面只会映出你所属种族的身影' });

    const confirmBtn = dom.el('button', {
      class: 'btn btn--primary mirror__confirm',
      attrs: { type: 'button' },
      text: '确认这道身影'
    });
    if (!selected) confirmBtn.setAttribute('disabled', 'disabled');

    confirmBtn.addEventListener('click', function () {
      if (!selected) return;
      const avatarId = MGP.presets.avatarOf(raceId, selected);
      MGP.game.patchPlayer({ gender: selected, avatarId: avatarId });
      if (opts.onConfirm) opts.onConfirm({ gender: selected, avatarId: avatarId });
    });

    host.appendChild(dom.el('div', { class: 'mirror' }, [
      dom.el('div', { class: 'mirror__head' }, [
        dom.el('p', { class: 'mirror__kicker', text: 'SPECULUM' }),
        dom.el('h2', { class: 'mirror__title', text: '镜中的你' }),
        dom.el('p', { class: 'mirror__sub', text: raceName + ' · 选出你将以何种模样入学' })
      ]),
      dom.el('div', { class: 'mirror__frame' }, [optionsRow]),
      dom.el('div', { class: 'mirror__foot' }, [hint, confirmBtn])
    ]));
  }

  MGP.mirrorPicker = { open: open };
})(window.MGP);
