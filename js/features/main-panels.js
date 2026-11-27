/* 左右面板内容：当前地点、角色简览、任务 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let inited = false;

  function placeMarkup(area) {
    return {
      icon: area.icon,
      name: area.name,
      en: area.en
    };
  }

  function profileMarkup() {
    const player = MGP.game.state.player;
    const race = MGP.data.races.get(player.raceId);
    const dept = MGP.data.departments.get(player.departmentId);
    const genderMap = { m: '男', f: '女', other: '其他' };

    const avatar = dom.el('div', { class: 'profile__avatar' });
    MGP.avatar.fill(avatar, player);

    const sub = [
      race ? MGP.data.races.displayName(race.id) : '种族待录入',
      player.gender ? genderMap[player.gender] || '' : ''
    ].filter(Boolean).join(' · ');

    const rows = dom.el('div', { class: 'profile__rows' });
    rows.appendChild(dom.el('div', { class: 'profile__row' }, [
      dom.el('span', { text: '学部' }),
      dom.el('span', { text: dept ? dept.name : '待选择' })
    ]));

    const tags = dom.el('div', { class: 'profile__tags' });
    if (player.affinities && player.affinities.length) {
      player.affinities.forEach(function (id) {
        const aff = MGP.data.affinities.get(id);
        if (aff) tags.appendChild(dom.el('i', { text: aff.name }));
      });
    } else {
      tags.appendChild(dom.el('i', { text: '魔法亲和待选' }));
    }

    return dom.el('div', { class: 'profile' }, [
      dom.el('div', { class: 'profile__top' }, [
        avatar,
        dom.el('div', { class: 'profile__id' }, [
          dom.el('b', { text: player.name || '新生' }),
          dom.el('span', { text: sub })
        ])
      ]),
      rows,
      tags
    ]);
  }

  function questsMarkup() {
    const state = MGP.game.state;
    const items = [
      { text: '在学生事务大厅完成入学登记', done: state.openingDone },
      { text: '在学院公共区域里走一走', done: false },
      { text: '认识一位同院学生', done: false }
    ];
    const list = dom.el('ul', { class: 'quests' });
    items.forEach(function (item) {
      list.appendChild(dom.el('li', {
        class: item.done ? 'is-done' : '',
        attrs: { 'aria-checked': item.done ? 'true' : 'false' }
      }, [dom.el('span', { text: item.text })]));
    });
    return list;
  }

  MGP.mainPanels = {
    init: function () { inited = true; },

    render: function () {
      const area = MGP.data.areas.get(MGP.game.state.locationId) || MGP.data.areas.list[0];

      const nameEl = document.getElementById('place-name');
      const enEl = document.getElementById('place-en');
      const iconEl = document.getElementById('place-icon');
      if (nameEl) nameEl.textContent = area.name;
      if (enEl) enEl.textContent = area.en;
      if (iconEl) iconEl.innerHTML = MGP.icons.get(area.icon, 24);

      const profile = document.getElementById('profile-mini');
      if (profile) {
        dom.clear(profile);
        profile.appendChild(profileMarkup());
      }

      const quests = document.getElementById('quest-list');
      if (quests) {
        dom.clear(quests);
        const fresh = questsMarkup();
        while (fresh.firstChild) quests.appendChild(fresh.firstChild);
      }
    }
  };
})(window.MGP);
