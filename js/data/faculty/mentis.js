/* 幻澜学部 · 地点与教室 */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'mentis',
    name: '幻澜学部',
    en: 'Ordo Mentis',
    icon: 'sparkle',
    color: '#B88FB7',
    motto: '心念一动，世界便换一层颜色。',
    locations: [
      {
        id: 'mentis-teaching',
        kind: 'teaching',
        name: '流光殿',
        en: 'Hall of Shifting Light',
        icon: 'gate',
        scene: 'faculty-mentis',
        narrative: '流光殿的外观随来者的心境缓缓变化，走进内部，走廊的角度也似乎不太对。教室的配色会自己慢慢换。',
        rooms: [
          {
            id: 'mentis-room-illusion',
            name: '幻象构成室',
            en: 'Illusion Craft Room',
            icon: 'chalkboard',
            scene: 'classroom-mentis',
            narrative: '房间中央悬着一枚缓慢旋转的幻彩棱镜，桌面的纹样随它变换。'
          },
          {
            id: 'mentis-room-psionics',
            name: '念力教室',
            en: 'Psionics Classroom',
            icon: 'chalkboard',
            scene: 'classroom-mentis',
            narrative: '椅子都离地一寸，练习时它们会随着呼吸轻轻起伏。'
          },
          {
            id: 'mentis-room-sensorium',
            name: '感官迷宫',
            en: 'Sensorium Maze',
            icon: 'chalkboard',
            scene: 'classroom-mentis',
            narrative: '走廊在这里折成不合常理的角度，墙上的颜色一层层褪去。'
          },
          {
            id: 'mentis-room-hue',
            name: '变色讲堂',
            en: 'Shifting Hue Lecture Hall',
            icon: 'chalkboard',
            scene: 'classroom-mentis',
            narrative: '讲坛背后的墙面正从浅粉过渡到淡蓝，像一场没有声音的潮汐。'
          }
        ]
      },
      {
        id: 'mentis-dorm',
        kind: 'dorm',
        name: '梦蝶楼',
        en: 'Butterfly Dream House',
        icon: 'bed',
        scene: 'dorm-mentis',
        narrative: '梦蝶楼的窗帘颜色总在变，住久了也说不清它原本是什么色。'
      },
      {
        id: 'mentis-canteen',
        kind: 'canteen',
        name: '五味阁',
        en: 'Pavilion of Five Flavors',
        icon: 'bowl',
        scene: 'canteen-mentis',
        narrative: '五味阁的菜牌不写字，端上来的味道却总能对上当天的心情。'
      },
      {
        id: 'mentis-library',
        kind: 'library',
        name: '梦境阅览室',
        en: 'Dream Reading Room',
        icon: 'book',
        scene: 'library-mentis',
        narrative: '梦境阅览室的书脊会在灯下换色，读到一半的书常自己翻过一页。'
      },
      {
        id: 'mentis-special',
        kind: 'special',
        name: '梦境维度入口',
        en: 'Threshold of the Dream Dimension',
        icon: 'flask',
        scene: 'special-mentis',
        narrative: '梦境维度的入口是一道没有门框的光，靠近时能听见很远的地方有人在说话。'
      }
    ]
  });
})(window.MGP);
