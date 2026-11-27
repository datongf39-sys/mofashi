/* 通知 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  MGP.notifications = {
    open: function () {
      const items = [
        {
          icon: 'scroll',
          title: '迎新指引',
          time: '第一日',
          text: '完成入学登记后，可在公共区域自由走动。银叶大道与中央广场已经开放。'
        },
        {
          icon: 'mirror',
          title: '镜厅记录',
          time: '第一日',
          text: '镜厅已记录你的预设形象，可在「角色」面板中查看，或在角色信息表中重新选择。'
        },
        {
          icon: 'sparkle',
          title: '版本说明',
          time: 'v0.1',
          text: '本版本仅包含界面布局、开场流程与公共区域漫游。数值、课程与地图尚未开放。'
        }
      ];

      const list = dom.el('div', { class: 'notice-list' });
      items.forEach(function (item) {
        list.appendChild(dom.el('div', { class: 'notice' }, [
          dom.el('span', { class: 'notice__icon', html: MGP.icons.get(item.icon, 17) }),
          dom.el('div', { class: 'notice__text' }, [
            dom.el('b', { text: item.title }),
            dom.el('p', { text: item.text })
          ]),
          dom.el('span', { class: 'notice__time', text: item.time })
        ]));
      });

      MGP.modal.open({
        kicker: 'NOTAE',
        title: '通知',
        sub: '伊瑟尔学院 · 开学第一日',
        body: list,
        actions: [{ label: '知道了', kind: 'ghost' }]
      });
    }
  };
})(window.MGP);
