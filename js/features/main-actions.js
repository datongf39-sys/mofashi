/* 底部行动栏：按当前地点动态生成 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let inited = false;

  const DEFAULTS = [
    { id: 'move', label: '前往他处', sub: 'Move Somewhere', icon: 'compass', kind: 'move', primary: true },
    { id: 'functions', label: '功能', sub: 'Academy Journal', icon: 'scroll', kind: 'functions' }
  ];

  function place() {
    return MGP.data.places.get(MGP.game.state.locationId) || MGP.data.areas.list[0];
  }

  function run(action) {
    const current = place();
    if(action.kind==='resume'){MGP.social.resume();return;}
    if(action.kind==='activities'){MGP.socialPanels.activities();return;}
    if (action.kind==='lesson'){MGP.academy.lesson();return;}
    if (action.kind==='classroom'){const due=MGP.academy.due();if(due)MGP.game.setLocation(due.course.roomId);return;}
    if (action.kind === 'interact') { MGP.campus.menu(); return; }
    if (action.kind === 'rest') { MGP.campus.rest(); return; }
    if (action.kind === 'functions') { MGP.functions.open(); return; }
    if (action.kind === 'rooms') {
      MGP.locationPicker.openFaculty(current.facultyId, { focusRooms: true });
      return;
    }
    if (action.kind === 'back') {
      const parent = MGP.data.places.parentOf(current.id);
      if (!parent) return;
      MGP.game.setLocation(parent.id);
      MGP.toast.show('已返回 · ' + parent.name);
      return;
    }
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
      MGP.functions.profile();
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
        dom.el('i', { text: action.note || action.sub || '' })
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
        else if (action === 'sheet') MGP.functions.profile();
        else if (action === 'settings') MGP.settings.open();
        else if (action === 'notifications') MGP.notifications.open();
      });
    },

    render: function () {
      const bar = document.getElementById('action-bar');
      if (!bar) return;
      const area = place();
      const selected = MGP.campus.available().find(function(n){return n.id===MGP.campus.ensure().selectedNpc;});
      const local = MGP.data.gameplay.locations[area.id] || {label:'观察四周',timeCost:0};
      const actions = [{id:'interact',label:selected?'与'+selected.name+'互动':local.label,note:selected?'选择互动内容':(local.timeCost?'耗时 '+local.timeCost+' 时段':'不耗时'),sub:selected?'Choose Interaction':'Quick Action',icon:'chat',kind:'interact'}];
      if(MGP.social?.ensure().pending)actions.unshift({id:'resume-event',label:'继续未完成事件',note:'不会重复消耗',icon:'scroll',kind:'resume'});
      if(MGP.social?.visibleEvents().length)actions.push({id:'activities',label:'此处活动',note:MGP.social.visibleEvents().length+' 项可参加',icon:'star',kind:'activities'});
      const due=MGP.academy.due();
      if(due){actions.unshift({id:'lesson',label:due.stage==='class'?'上课':due.stage==='midterm'?'参加期中考试':'参加期末考试',note:'耗时 1 时段 · '+due.course.name,icon:'chalkboard',kind:area.id===due.course.roomId?'lesson':'classroom',sub:'Class'});if(area.id!==due.course.roomId){actions[0].label='前往上课';actions[0].note='不耗时 · '+due.course.name;}}
      if (area.kind === 'teaching' && area.rooms && area.rooms.length) {
        actions.push({id:'rooms',label:'查看教室',note:area.rooms.length+' 间教室',sub:area.rooms.length+' Rooms',icon:'chalkboard',kind:'rooms'});
      }
      if (area.kind === 'classroom' && area.parentId) {
        actions.push({id:'back',label:'返回教学楼',note:area.parentName,sub:'Back to Building',icon:'gate',kind:'back'});
      }
      actions.push.apply(actions, DEFAULTS);
      actions.push({id:'rest',label:MGP.data.gameplay.actions.rest.label,note:'耗时 '+MGP.data.gameplay.actions.rest.timeCost+' 时段',sub:'Rest',icon:'moon',kind:'rest'});

      dom.clear(bar);
      bar.classList.toggle('is-crowded', actions.length > 4);
      actions.forEach(function (action) {
        bar.appendChild(button(action));
      });
    }
  };
})(window.MGP);
