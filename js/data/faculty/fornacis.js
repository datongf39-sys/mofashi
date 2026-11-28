/* 炉铸学部 · 地点与教室 */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'fornacis',
    name: '炉铸学部',
    en: 'Ordo Fornacis',
    icon: 'hammer',
    color: '#B9714B',
    motto: '火候到了，形自会成。',
    locations: [
      {
        id: 'fornacis-teaching',
        kind: 'teaching',
        name: '铁壁学堂',
        en: 'Ironwall Hall',
        icon: 'gate',
        scene: 'faculty-fornacis',
        narrative: '铁壁学堂由防火黑石砌成，厚墙上留着多年烟熏的痕迹。每间教室都配着自己的符文台与小锻炉。',
        rooms: [
          {
            id: 'fornacis-room-rune',
            name: '符文刻写室',
            en: 'Rune Inscription Room',
            icon: 'chalkboard',
            scene: 'classroom-fornacis',
            narrative: '工作台上摆着刻刀、粉笔与一排磨好的符石。'
          },
          {
            id: 'fornacis-room-forge',
            name: '小锻炉实操室',
            en: 'Lesser Forge Workshop',
            icon: 'chalkboard',
            scene: 'classroom-fornacis',
            narrative: '每张桌前都有一座小锻炉，风箱拉起来时，火舌会轻轻跳动。'
          },
          {
            id: 'fornacis-room-enchant',
            name: '附魔工坊',
            en: 'Enchanting Workshop',
            icon: 'chalkboard',
            scene: 'classroom-fornacis',
            narrative: '架子上排着待附魔的器具，金属冷却时发出细小的响声。'
          },
          {
            id: 'fornacis-room-inscription',
            name: '铭典讲堂',
            en: 'Lecture Hall of Inscriptions',
            icon: 'chalkboard',
            scene: 'classroom-fornacis',
            narrative: '墙上挂着器物剖面图，讲台旁立着一块被敲出凹痕的铁砧。'
          }
        ]
      },
      {
        id: 'fornacis-dorm',
        kind: 'dorm',
        name: '砧石居',
        en: 'Anvilstone Residence',
        icon: 'bed',
        scene: 'dorm-fornacis',
        narrative: '砧石居的床架结实得像工作台，窗外的锻锤声到夜里才慢慢停下。'
      },
      {
        id: 'fornacis-canteen',
        kind: 'canteen',
        name: '炉边灶',
        en: 'Forgeside Hearth',
        icon: 'bowl',
        scene: 'canteen-fornacis',
        narrative: '炉边灶的烤炉一直热着，麦饼与炖肉的香气从门缝里溢出来。'
      },
      {
        id: 'fornacis-library',
        kind: 'library',
        name: '铭典库',
        en: 'Archive of Inscriptions',
        icon: 'book',
        scene: 'library-fornacis',
        narrative: '铭典库的书架由旧钢板改成，最重的几册都锁在铁链里。'
      },
      {
        id: 'fornacis-special',
        kind: 'special',
        name: '大锻炉',
        en: 'The Great Forge',
        icon: 'flask',
        scene: 'special-fornacis',
        narrative: '大锻炉的火口像一只睁开的眼睛，热浪把整面石墙映成暗红。'
      }
    ]
  });
})(window.MGP);
