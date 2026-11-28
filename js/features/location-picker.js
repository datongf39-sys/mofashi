/* 地点选择：公共区域 / 八学部 → 教学楼 → 教室，全程不用地图 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let modal = null;

  function labelOf(place) {
    if (!place) return '';
    if (place.parentId) return place.facultyName + ' · ' + place.parentName + ' · ' + place.name;
    if (place.scope === 'faculty') return place.facultyName + ' · ' + place.name;
    return place.name;
  }

  function placeCard(place, options) {
    const state = MGP.game.state;
    const current = state.locationId === place.id;
    const opts = options || {};
    const card = dom.el('button', {
      class: 'location__card' + (current ? ' is-current' : '') + (opts.className ? ' ' + opts.className : ''),
      attrs: { type: 'button', 'aria-label': '前往' + place.name + (current ? '（当前地点）' : '') },
      dataset: { placeId: place.id }
    }, [
      dom.el('span', { class: 'location__icon', html: MGP.icons.get(place.icon, 16) }),
      dom.el('span', { class: 'location__kind', text: place.kindLabel }),
      current ? dom.el('span', { class: 'location__badge', text: '此刻在此' }) : null,
      dom.el('span', { class: 'location__text' }, [
        dom.el('b', { text: place.name }),
        dom.el('i', { text: place.en }),
        place.rooms && place.rooms.length ? dom.el('span', { class: 'location__count', text: place.rooms.length + ' 间教室可进入' }) : null
      ])
    ]);

    if (place.color) card.style.setProperty('--place-color', place.color);
    card.style.backgroundImage = 'url("' + MGP.scene.url(place.scene) + '")';
    return card;
  }

  function roomRow(place) {
    const current = MGP.game.state.locationId === place.id;
    const row = dom.el('button', {
      class: 'location__room' + (current ? ' is-current' : ''),
      attrs: { type: 'button', 'aria-label': '前往教室' + place.name },
      dataset: { placeId: place.id }
    }, [
      dom.el('span', { class: 'location__room-index', text: String(place.roomIndex || 1).padStart(2, '0') }),
      dom.el('span', { class: 'location__room-icon', html: MGP.icons.get(place.icon || 'chalkboard', 16) }),
      dom.el('span', { class: 'location__room-text' }, [
        dom.el('b', { text: place.name }),
        dom.el('i', { text: place.en })
      ]),
      current ? dom.el('span', { class: 'location__room-now', text: '在此' }) : dom.el('span', { class: 'location__room-arrow', html: MGP.icons.get('chevronRight', 16) })
    ]);
    if (place.color) row.style.setProperty('--place-color', place.color);
    return row;
  }

  function bindCard(card, place, onSelect) {
    card.addEventListener('click', function () {
      const current = MGP.game.state.locationId === place.id;
      if (!current) {
        MGP.game.setLocation(place.id);
        MGP.toast.show('已抵达 · ' + labelOf(place));
      }
      modal.close();
      if (onSelect) onSelect(place);
    });
  }

  function open(options) {
    const opts = options || {};
    const state = MGP.game.state;
    const currentPlace = MGP.data.places.get(state.locationId);
    let mode = opts.mode || (currentPlace && currentPlace.scope === 'faculty' ? 'faculty' : 'public');
    let facultyId = opts.facultyId
      || (currentPlace && currentPlace.facultyId)
      || state.player.departmentId
      || MGP.data.places.facultyGroups[0].id;

    const intro = dom.el('div', { class: 'location__intro' }, [
      dom.el('span', { html: MGP.icons.get('compass', 16) }),
      dom.el('p', { attrs: { id: 'location-intro-text' } })
    ]);

    const tabs = dom.el('div', { class: 'location__tabs', attrs: { role: 'tablist' } });

    function tabButton(id, label, count) {
      return dom.el('button', {
        class: 'location__tab',
        attrs: { type: 'button', role: 'tab' },
        dataset: { tab: id }
      }, [
        dom.el('b', { text: label }),
        dom.el('em', { text: String(count) })
      ]);
    }

    tabs.appendChild(tabButton('public', '公共区域', MGP.data.places.counts.public));
    tabs.appendChild(tabButton('faculty', '学部地点', MGP.data.places.counts.faculty));

    const panel = dom.el('div', { class: 'location__panel' });
    const shell = dom.el('div', { class: 'location' }, [intro, tabs, panel]);

    modal = MGP.modal.open({
      kicker: 'CAMPUS',
      title: '前往何处',
      sub: '伊瑟尔学院 · 公共区域与八学部 · 不用地图',
      body: shell,
      size: 'full',
      actions: [{ label: '留在此处', kind: 'quiet' }]
    });

    function setMode(next) {
      mode = next;
      dom.qsa('.location__tab', tabs).forEach(function (tab) {
        const active = tab.dataset.tab === mode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.getElementById('location-intro-text').textContent = mode === 'public'
        ? '学院公共区域共八处，循着方向走，便能抵达想去的地方。'
        : '八学部各有教学楼、宿舍楼、食堂、图书馆与特色空间；教学楼内的教室可以直接进入。';
      renderPanel();
    }

    function renderPublic() {
      const introText = dom.el('div', { class: 'location__section-head' }, [
        dom.el('p', { class: 'location__eyebrow', text: 'PUBLIC COMMONS' }),
        dom.el('h3', { text: '全院共用' }),
        dom.el('p', { text: '所有学部都可以自由前往。' })
      ]);
      const grid = dom.el('div', { class: 'location__grid location__grid--public' });
      MGP.data.places.publicList.forEach(function (place) {
        const card = placeCard(place);
        bindCard(card, place, opts.onSelect);
        grid.appendChild(card);
      });
      panel.appendChild(dom.el('div', { class: 'location__section' }, [introText, grid]));
    }

    function renderFaculty() {
      const group = MGP.data.places.facultyGroups.filter(function (g) { return g.id === facultyId; })[0]
        || MGP.data.places.facultyGroups[0];
      facultyId = group.id;

      const strip = dom.el('div', { class: 'location__faculties', attrs: { 'aria-label': '选择学部' } });
      MGP.data.places.facultyGroups.forEach(function (item) {
        const chip = dom.el('button', {
          class: 'location__faculty-chip' + (item.id === facultyId ? ' is-active' : ''),
          attrs: { type: 'button' },
          dataset: { facultyId: item.id }
        }, [
          dom.el('span', { class: 'location__faculty-icon', html: MGP.icons.get(item.icon, 16) }),
          dom.el('span', { text: item.name }),
          dom.el('em', { text: String(item.locations.length) })
        ]);
        chip.style.setProperty('--place-color', item.color);
        chip.addEventListener('click', function () {
          facultyId = item.id;
          renderPanel();
        });
        strip.appendChild(chip);
      });

      const head = dom.el('div', { class: 'location__faculty-head' }, [
        dom.el('span', { class: 'location__faculty-mark', html: MGP.icons.get(group.icon, 22) }),
        dom.el('div', { class: 'location__faculty-title' }, [
          dom.el('h3', { text: group.name }),
          dom.el('p', { text: group.en + ' · ' + group.motto })
        ]),
        dom.el('div', { class: 'location__faculty-count' }, [
          dom.el('b', { text: String(group.locations.length) }),
          dom.el('span', { text: '处地点' })
        ])
      ]);
      head.style.setProperty('--place-color', group.color);

      const grid = dom.el('div', { class: 'location__grid location__grid--faculty' });
      let teaching = null;

      group.locations.forEach(function (place) {
        const card = placeCard(place);
        bindCard(card, place, opts.onSelect);
        grid.appendChild(card);
        if (place.kind === 'teaching') teaching = place;
      });

      const blocks = [strip, head, grid];

      if (teaching && teaching.rooms && teaching.rooms.length) {
        const roomBlock = dom.el('section', { class: 'classroom-block', attrs: { id: 'classroom-block' } });
        const roomHead = dom.el('div', { class: 'classroom__head' }, [
          dom.el('div', {}, [
            dom.el('p', { class: 'location__eyebrow', text: 'CLASSROOMS' }),
            dom.el('h4', { text: teaching.name + ' · 教室' })
          ]),
          dom.el('span', { class: 'classroom__count', text: '可直接进入 · ' + teaching.rooms.length + ' 间' })
        ]);
        roomBlock.appendChild(roomHead);

        const list = dom.el('div', { class: 'classroom__list' });
        teaching.rooms.forEach(function (room) {
          const row = roomRow(room);
          bindCard(row, room, opts.onSelect);
          list.appendChild(row);
        });
        roomBlock.appendChild(list);
        blocks.push(roomBlock);
      }

      const wrap = dom.el('div', { class: 'location__section location__section--faculty' }, blocks);
      panel.appendChild(wrap);

      if (opts.focusRooms) {
        const block = wrap.querySelector('.classroom-block');
        if (block) {
          block.classList.add('is-focus');
          setTimeout(function () {
            try { block.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
          }, 80);
        }
      }
    }

    function renderPanel() {
      dom.clear(panel);
      if (mode === 'public') renderPublic();
      else renderFaculty();
    }

    dom.qsa('.location__tab', tabs).forEach(function (tab) {
      tab.addEventListener('click', function () { setMode(tab.dataset.tab); });
    });

    setMode(mode);
    return modal;
  }

  MGP.locationPicker = {
    open: open,
    openFaculty: function (facultyId, options) {
      return open(Object.assign({ mode: 'faculty', facultyId: facultyId }, options || {}));
    }
  };
})(window.MGP);
