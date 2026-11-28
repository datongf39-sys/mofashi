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

  function placePath(place) {
    if (!place) return '';
    if (place.scope === 'public') return '公共区域';
    if (place.parentId) return place.facultyName + ' · ' + place.parentName + ' · ' + place.kindLabel;
    return place.facultyName + ' · ' + place.kindLabel;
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
      tags.appendChild(dom.el('i', { text: '亲和由种族决定' }));
    }

    const major = MGP.data.affinities.get(MGP.data.gameplay.departmentMagic[player.departmentId]);
    if (major) rows.appendChild(dom.el('div',{class:'profile__row'},[dom.el('span',{text:'主修'}),dom.el('span',{text:major.name})]));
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
      { text: '在学院公共区域里走一走', done: MGP.campus.ensure().visited.length>0 },
      { text: '与一位学院成员问好', done: Object.values(MGP.campus.ensure().relations).some(function(r){return r.met;}) }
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
      const area = MGP.data.places.get(MGP.game.state.locationId) || MGP.data.areas.list[0];

      if(MGP.academyPanels)MGP.academyPanels.renderToday();
      const campus = MGP.campus.ensure();
      const npcHost = document.getElementById('npc-list');
      if(npcHost){dom.clear(npcHost);const npcs=MGP.campus.available();if(!npcs.length)npcHost.appendChild(dom.el('p',{class:'panel__note',text:Object.hasOwn(campus.observations,area.id)?'暂时没有发现可互动的人。':'先执行快捷行动，留意此处的人。'}));npcs.forEach(function(n){const btn=dom.el('button',{class:'quick__item'+(campus.selectedNpc===n.id?' is-selected':''),attrs:{type:'button'},text:n.name+(campus.selectedNpc===n.id?' · 已选中':' · 问好')});btn.addEventListener('click',function(){MGP.campus.selectNpc(n.id);});npcHost.appendChild(btn);});}
      const attrHost=document.getElementById('attribute-list');
      if(attrHost){dom.clear(attrHost);const a=campus.attributes;['hp','mp','sp'].forEach(function(k){const max=a['max'+k[0].toUpperCase()+k.slice(1)];const row=dom.el('div',{class:'attribute-row'},[dom.el('span',{text:{hp:'生命 HP',mp:'魔法 MP',sp:'体力 SP'}[k]}),dom.el('b',{text:a[k]+' / '+max})]);row.appendChild(dom.el('progress',{attrs:{max:max,value:a[k],'aria-label':k.toUpperCase()}}));attrHost.appendChild(row);});Object.entries(MGP.data.gameplay.abilityNames).forEach(function(pair){attrHost.appendChild(dom.el('div',{class:'profile__row'},[dom.el('span',{text:pair[1]}),dom.el('b',{text:Math.floor(a[pair[0]])})]));});if(a.hp<=0)attrHost.appendChild(dom.el('p',{text:'力竭 · 请先歇息'}));}
      const nameEl = document.getElementById('place-name');
      const enEl = document.getElementById('place-en');
      const pathEl = document.getElementById('place-path');
      const iconEl = document.getElementById('place-icon');
      if (nameEl) nameEl.textContent = area.name;
      if (enEl) enEl.textContent = area.en;
      if (pathEl) pathEl.textContent = placePath(area);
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
