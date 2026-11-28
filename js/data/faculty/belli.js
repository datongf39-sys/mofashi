/* 战阵学部 · 地点与教室 */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'belli',
    name: '战阵学部',
    en: 'Ordo Belli',
    icon: 'sword',
    color: '#AE625C',
    motto: '先站稳，再向前。',
    locations: [
      {
        id: 'belli-teaching',
        kind: 'teaching',
        name: '铁幕学堂',
        en: 'Iron Curtain Hall',
        icon: 'gate',
        scene: 'faculty-belli',
        narrative: '铁幕学堂方正而朴素，墙体上刻着抗冲击的旧符文。理论教室小而少，更多的是被脚步磨亮的实操场地。',
        rooms: [
          {
            id: 'belli-room-theory',
            name: '理论讲堂',
            en: 'Theory Lecture Hall',
            icon: 'chalkboard',
            scene: 'classroom-belli',
            narrative: '小讲堂只有几排座位，墙上挂着褪色的战役地图。'
          },
          {
            id: 'belli-room-formation',
            name: '阵型推演室',
            en: 'Formation Room',
            icon: 'chalkboard',
            scene: 'classroom-belli',
            narrative: '沙盘占了半间屋子，木制棋子按阵列排开。'
          },
          {
            id: 'belli-room-training',
            name: '体魄训练场',
            en: 'Physique Training Ground',
            icon: 'chalkboard',
            scene: 'classroom-belli',
            narrative: '地面的软垫被踩出深深的脚印，器械架靠墙立着。'
          },
          {
            id: 'belli-room-impact',
            name: '抗冲击演练室',
            en: 'Impact Drill Room',
            icon: 'chalkboard',
            scene: 'classroom-belli',
            narrative: '石墙上布着撞击留下的浅痕，防护符文在角落微微发亮。'
          }
        ]
      },
      {
        id: 'belli-dorm',
        kind: 'dorm',
        name: '戎行寮',
        en: 'Marching Quarters',
        icon: 'bed',
        scene: 'dorm-belli',
        narrative: '戎行寮的床铺收得整整齐齐，走廊尽头挂着备用的护具。'
      },
      {
        id: 'belli-canteen',
        kind: 'canteen',
        name: '战灶',
        en: 'Battle Hearth',
        icon: 'bowl',
        scene: 'canteen-belli',
        narrative: '战灶的饭食简单而热腾，长桌上总是坐得很满。'
      },
      {
        id: 'belli-library',
        kind: 'library',
        name: '兵法藏',
        en: 'Stratagem Archive',
        icon: 'book',
        scene: 'library-belli',
        narrative: '兵法藏的书架按战例分类，借阅册上留着许多短促的批注。'
      },
      {
        id: 'belli-special',
        kind: 'special',
        name: '裂风场',
        en: 'Windrend Field',
        icon: 'flask',
        scene: 'special-belli',
        narrative: '裂风场是一道被风长期削过的开阔谷地，站在边缘能听见气流擦过岩壁。'
      }
    ]
  });
})(window.MGP);
