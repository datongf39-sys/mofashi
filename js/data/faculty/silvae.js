/* 翠灵学部 · 地点与教室 */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'silvae',
    name: '翠灵学部',
    en: 'Ordo Silvae',
    icon: 'leaf',
    color: '#7E9C6E',
    motto: '让根须记住，让枝叶回答。',
    locations: [
      {
        id: 'silvae-teaching',
        kind: 'teaching',
        name: '藤蔓学舍',
        en: 'Vinehall',
        icon: 'gate',
        scene: 'faculty-silvae',
        narrative: '藤蔓学舍半嵌在银叶白杨林里，活体藤蔓在屋顶缓慢舒展。每间教室都有一棵自己的教学树。',
        rooms: [
          {
            id: 'silvae-room-poplar',
            name: '白杨教学室',
            en: 'Poplar Classroom',
            icon: 'chalkboard',
            scene: 'classroom-silvae',
            narrative: '一棵银叶白杨从教室中央穿过，树冠托着半透明的顶棚。'
          },
          {
            id: 'silvae-room-brook',
            name: '溪声教学室',
            en: 'Brookside Classroom',
            icon: 'chalkboard',
            scene: 'classroom-silvae',
            narrative: '细窄的水渠沿墙流过，练习时水声会盖住低低的咒语。'
          },
          {
            id: 'silvae-room-moss',
            name: '苔庭教学室',
            en: 'Moss Court Classroom',
            icon: 'chalkboard',
            scene: 'classroom-silvae',
            narrative: '地面铺着软苔，桌脚陷进去一点，像坐在林间的空地上。'
          },
          {
            id: 'silvae-room-canopy',
            name: '藤顶讲堂',
            en: 'Vine Canopy Lecture Hall',
            icon: 'chalkboard',
            scene: 'classroom-silvae',
            narrative: '藤蔓在头顶织成穹顶，讲坛是一块被磨得发亮的树桩。'
          }
        ]
      },
      {
        id: 'silvae-dorm',
        kind: 'dorm',
        name: '绿荫苑',
        en: 'Green Canopy Court',
        icon: 'bed',
        scene: 'dorm-silvae',
        narrative: '绿荫苑的窗台爬满薄荷与常春藤，风一过，整条走廊都在轻轻响。'
      },
      {
        id: 'silvae-canteen',
        kind: 'canteen',
        name: '四季灶',
        en: 'Four Seasons Hearth',
        icon: 'bowl',
        scene: 'canteen-silvae',
        narrative: '四季灶的灶火随季节换着柴木，长桌上摆着当天从温室采来的蔬果。'
      },
      {
        id: 'silvae-library',
        kind: 'library',
        name: '根脉书巢',
        en: 'Rootweave Nest',
        icon: 'book',
        scene: 'library-silvae',
        narrative: '根脉书巢的书架顺着树根生长，借书时要先绕过一截盘在地面的老根。'
      },
      {
        id: 'silvae-special',
        kind: 'special',
        name: '翠灵温室群',
        en: 'Verdant Glasshouses',
        icon: 'flask',
        scene: 'special-silvae',
        narrative: '温室群的玻璃顶上凝着水珠，不同气候的苗床在雾气里各占一角。'
      }
    ]
  });
})(window.MGP);
