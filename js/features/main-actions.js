/* 底部行动栏：按当前地点动态生成 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let inited = false;

  const DEFAULTS = [
    { id: 'move', label: '前往他处', sub: 'Move Somewhere', icon: 'compass', kind: 'move', primary: true },
    { id: 'sheet', label: '角色信息', sub: 'Folium Personae', icon: 'user', kind: 'sheet' }
  ];

  function run(action) {
    if (action.kind === 'vn') {
      const script = MGP.data.encounters[action.script];
      if (!script) {
        MGP.toast.show('这段剧情尚未开放。');
        return;
      }
      if (MGP.vn.isOpen()) return;
      MGP.vn.start(script, {});
      return;
    }

    if (action.kind === 'move') {
      MGP.locationPicker.open();
      return;
    }

    if (action.kind === 'sheet') {
      MGP.characterSheet.open({ mode: 'edit' });
    }
  }

  function button(action) {
    const node = dom.el('button', {
      class: 'action' + (action.primary ? ' action--primary' : ''),
      attrs: { type: 'button', 'aria-label': action.label },
      dataset: { act: action.id }
    }, [
      dom.el('span', { class: 'action__icon', html: MGP.icons.get(action.icon, 18) }),
      dom.el('span', { class: 'action__label' }, [
        dom.el('b', { text: action.label }),
        dom.el('i', { text: action.sub || '' })
      ])
    ]);

    node.addEventListener('click', function (e) {
      e.stopPropagation();
      run(action);
    });

    return node;
  }

  MGP.mainActions = {
    init: function () {
      if (inited) return;
      inited = true;
      const screen = document.getElementById('screen-main');

      screen.addEventListener('click', function (e) {
        const target = e.target.closest('[data-action]');
        if (!target || !screen.contains(target)) return;
        const action = target.getAttribute('data-action');
        if (action === 'move') MGP.locationPicker.open();
        else if (action === 'sheet') MGP.characterSheet.open({ mode: 'edit' });
        else if (action === 'settings') MGP.settings.open();
        else if (action === 'notifications') MGP.notifications.open();
      });
    },

    render: function () {
      const bar = document.getElementById('action-bar');
      if (!bar) return;
      const area = MGP.data.areas.get(MGP.game.state.locationId) || MGP.data.areas.list[0];
      const actions = (area.actions || []).concat(DEFAULTS);

      dom.clear(bar);
      actions.forEach(function (action) {
        bar.appendChild(button(action));
      });
    }
  };
})(window.MGP);
