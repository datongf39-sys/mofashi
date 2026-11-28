/* 暮影学部 · 地点与教室 */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'umbrae',
    name: '暮影学部',
    en: 'Ordo Umbrae',
    icon: 'moon',
    color: '#7570A8',
    motto: '在暗处看清，在静处听见。',
    locations: [
      {
        id: 'umbrae-teaching',
        kind: 'teaching',
        name: '夜幕塔',
        en: 'Tower of Nightfall',
        icon: 'gate',
        scene: 'faculty-umbrae',
        narrative: '深色石塔在暮色里几乎与天幕融在一起，幽蓝的灯沿着螺旋走廊一盏盏亮起。',
        rooms: [
          {
            id: 'umbrae-room-shadowstep',
            name: '影匿术教室',
            en: 'Shadowstepping Classroom',
            icon: 'chalkboard',
            scene: 'classroom-umbrae',
            narrative: '窗帘只拉开一条缝，墙面被刷成能吞掉轮廓的深灰。'
          },
          {
            id: 'umbrae-room-sequence',
            name: '时序回廊',
            en: 'Corridor of Sequences',
            icon: 'chalkboard',
            scene: 'classroom-umbrae',
            narrative: '回廊深处摆着一列旧沙漏，脚步放轻，仿佛连时间也会跟着慢下来。'
          },
          {
            id: 'umbrae-room-shadowweave',
            name: '暗影构成室',
            en: 'Shadowweave Room',
            icon: 'chalkboard',
            scene: 'classroom-umbrae',
            narrative: '黑石台面上刻着层层叠叠的影纹，灯火只照到桌沿。'
          },
          {
            id: 'umbrae-room-curse',
            name: '诅咒学讲堂',
            en: 'Lecture Hall of Curses',
            icon: 'chalkboard',
            scene: 'classroom-umbrae',
            narrative: '讲坛上的铜灯罩着深紫的玻璃，墙上贴满被翻旧的案例。'
          }
        ]
      },
      {
        id: 'umbrae-dorm',
        kind: 'dorm',
        name: '长夜馆',
        en: 'Long Night House',
        icon: 'bed',
        scene: 'dorm-umbrae',
        narrative: '长夜馆的窗总是半掩，走廊里留着夜灯与旧书的气味。'
      },
      {
        id: 'umbrae-canteen',
        kind: 'canteen',
        name: '暗锅堂',
        en: 'Duskfire Refectory',
        icon: 'bowl',
        scene: 'canteen-umbrae',
        narrative: '暗锅堂的锅里一直温着浓汤，深色木桌上摆着切好的黑麦面包。'
      },
      {
        id: 'umbrae-library',
        kind: 'library',
        name: '禁卷阁',
        en: 'Forbidden Scroll Pavilion',
        icon: 'book',
        scene: 'library-umbrae',
        narrative: '禁卷阁的铁书架一直延伸到暗处，借阅登记簿被锁在玻璃柜里。'
      },
      {
        id: 'umbrae-special',
        kind: 'special',
        name: '诅咒实验室',
        en: 'Curse Laboratory',
        icon: 'flask',
        scene: 'special-umbrae',
        narrative: '诅咒实验室的门上贴着层层封条，窗内只透出一点冷紫的光。'
      }
    ]
  });
})(window.MGP);
