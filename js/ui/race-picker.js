/* 种族选择器：分组卡片，名称 + 英文名 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  function mount(host, options) {
    const opts = options || {};
    const races = MGP.data.races;
    let value = opts.value || '';
    dom.clear(host);

    const wrap = dom.el('div', { class: 'race-grid' });

    races.groups.forEach(function (group) {
      const items = races.list.filter(function (r) { return r.group === group.id; });
      if (!items.length) return;

      const section = dom.el('section', { class: 'race-group' }, [
        dom.el('p', { class: 'race-group__label', text: group.label })
      ]);
      const grid = dom.el('div', { class: 'race-options' });

      items.forEach(function (race) {
        const card = dom.el('button', {
          class: 'race-card' + (value === race.id ? ' is-on' : ''),
          attrs: { type: 'button', 'data-race': race.id, 'aria-pressed': value === race.id ? 'true' : 'false' },
          dataset: { race: race.id }
        }, [
          dom.el('b', { text: race.name }),
          dom.el('i', { text: race.en })
        ]);

        card.addEventListener('click', function () {
          value = race.id;
          dom.qsa('.race-card', host).forEach(function (node) {
            const on = node.dataset.race === race.id;
            node.classList.toggle('is-on', on);
            node.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          if (opts.onSelect) opts.onSelect(race);
        });

        grid.appendChild(card);
      });

      section.appendChild(grid);
      wrap.appendChild(section);
    });

    host.appendChild(wrap);
    return {
      getValue: function () { return value; },
      setValue: function (id) { value = id; }
    };
  }

  MGP.racePicker = { mount: mount };
})(window.MGP);
