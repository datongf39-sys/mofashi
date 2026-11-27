/* 公共区域：名称、所在场景、氛围短句与可触发行动 */
(function (MGP) {
  'use strict';

  const list = [
    {
      id: 'plaza',
      name: '中央广场',
      en: 'Forum Centrale',
      scene: 'plaza',
      icon: 'star',
      narrative: '广场很空，石柱把影子拉得很长。鸽群掠过拱廊，翅膀拍得很轻。',
      actions: [
        { id: 'notice', label: '查看公告栏', sub: 'Notice Board', icon: 'scroll', kind: 'vn', script: 'plaza-notice' }
      ]
    },
    {
      id: 'avenue',
      name: '银叶大道',
      en: 'Via Argentea',
      scene: 'avenue',
      icon: 'leaf',
      narrative: '银叶在风里翻转，碎银般的光落在青石路上，一直铺到视线尽头。',
      actions: [
        { id: 'senior', label: '与学姐交谈', sub: 'A Senior', icon: 'chat', kind: 'vn', script: 'avenue-senior' }
      ]
    },
    {
      id: 'garden',
      name: '晖湖畔花园',
      en: 'Horti Lacustres',
      scene: 'garden',
      icon: 'water',
      narrative: '湖面把晚霞揉碎，花香混着水汽。亭角的小灯刚亮起来。',
      actions: [
        { id: 'rest', label: '在凉亭小坐', sub: 'At the Pavilion', icon: 'chat', kind: 'vn', script: 'garden-rest' }
      ]
    },
    {
      id: 'field',
      name: '落星操场',
      en: 'Campus Stellarum',
      scene: 'field',
      icon: 'wind',
      narrative: '跑道被夕阳烤得发暖，看台上散着几片被风卷来的叶子。',
      actions: [
        { id: 'run', label: '绕场慢跑', sub: 'Lap the Field', icon: 'wind', kind: 'vn', script: 'field-run' }
      ]
    },
    {
      id: 'corridor',
      name: '迷径花廊',
      en: 'Ambulacrum Labyrinthicum',
      scene: 'corridor',
      icon: 'sparkle',
      narrative: '花廊深处光影一晃，刚才看见的花色似乎又变了。',
      actions: [
        { id: 'walk', label: '沿花廊前行', sub: 'Walk the Arcade', icon: 'sparkle', kind: 'vn', script: 'corridor-walk' }
      ]
    },
    {
      id: 'bath',
      name: '矿石浴场',
      en: 'Thermae Minerales',
      scene: 'bath',
      icon: 'water',
      narrative: '热气从石池里缓缓升起，把远山晕成一层柔和的白。',
      actions: [
        { id: 'rest', label: '在池边歇息', sub: 'Rest by the Spring', icon: 'water', kind: 'vn', script: 'bath-rest' }
      ]
    },
    {
      id: 'library',
      name: '星见书坊',
      en: 'Bibliotheca Communis',
      scene: 'library',
      icon: 'book',
      narrative: '书页翻动的声音很密，穹顶的星图在灯下微微发亮。',
      actions: [
        { id: 'book', label: '翻看旧书', sub: 'An Old Volume', icon: 'book', kind: 'vn', script: 'library-book' }
      ]
    },
    {
      id: 'hall',
      name: '学生事务大厅',
      en: 'Atrium Discipulorum',
      scene: 'hall',
      icon: 'scroll',
      narrative: '大厅里只剩笔尖划过纸面的声音，铜铃安静地挂在柜台边。',
      actions: [
        { id: 'ask', label: '询问入学事宜', sub: 'Ask at the Desk', icon: 'chat', kind: 'vn', script: 'hall-ask' }
      ]
    }
  ];

  MGP.data.areas = {
    list: list,
    get: function (id) {
      return list.filter(function (a) { return a.id === id; })[0] || null;
    },
    defaultId: 'plaza'
  };
})(window.MGP);
