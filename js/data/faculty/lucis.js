/* 曦光学部 · 地点与教室 */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'lucis',
    name: '曦光学部',
    en: 'Ordo Lucis',
    icon: 'sun',
    color: '#D9B45A',
    motto: '以光辨路，以暖愈人。',
    locations: [
      {
        id: 'lucis-teaching',
        kind: 'teaching',
        name: '辉石殿',
        en: 'Hall of Brightstone',
        icon: 'gate',
        scene: 'faculty-lucis',
        narrative: '白大理石在晨光里泛着暖意，彩窗把光斑投在长廊上。顶层的光祷堂安静得像一枚合拢的手。',
        rooms: [
          {
            id: 'lucis-room-oratory',
            name: '光祷堂',
            en: 'Oratory of Light',
            icon: 'chalkboard',
            scene: 'classroom-lucis',
            narrative: '顶层的小礼拜堂被彩窗围绕，光落在地面像一层薄薄的金箔。这里也用来练习光的凝聚。'
          },
          {
            id: 'lucis-room-radiance',
            name: '圣辉实操室',
            en: 'Radiant Practice Room',
            icon: 'chalkboard',
            scene: 'classroom-lucis',
            narrative: '石桌上刻着细密的导光纹，窗边摆着一排待测的水晶棱镜。'
          },
          {
            id: 'lucis-room-healing',
            name: '治愈术教室',
            en: 'Healing Classroom',
            icon: 'chalkboard',
            scene: 'classroom-lucis',
            narrative: '长桌上摊着绷带与药草，墙上挂着人体经络的旧图。'
          },
          {
            id: 'lucis-room-veil',
            name: '光幕构造室',
            en: 'Lightweave Workshop',
            icon: 'chalkboard',
            scene: 'classroom-lucis',
            narrative: '半透明的光幕悬在房间中央，边缘还留着上一次练习的折痕。'
          }
        ]
      },
      {
        id: 'lucis-dorm',
        kind: 'dorm',
        name: '晨露阁',
        en: 'Pavilion of Morning Dew',
        icon: 'bed',
        scene: 'dorm-lucis',
        narrative: '晨露还挂在窗沿，走廊里飘着晒过的织物味道。门牌上的名字被擦得很亮。'
      },
      {
        id: 'lucis-canteen',
        kind: 'canteen',
        name: '光合厅',
        en: 'Sunlit Refectory',
        icon: 'bowl',
        scene: 'canteen-lucis',
        narrative: '长桌上摆着刚出炉的面包与热汤，窗边的绿植把阳光筛成细碎的金。'
      },
      {
        id: 'lucis-library',
        kind: 'library',
        name: '经典回廊',
        en: 'Portico of Classics',
        icon: 'book',
        scene: 'library-lucis',
        narrative: '高窗下的书架排得很齐，旧书页的边缘被翻得发软。这里收藏着最常被借阅的经典。'
      },
      {
        id: 'lucis-special',
        kind: 'special',
        name: '晖光疗所',
        en: 'Aurora Infirmary',
        icon: 'flask',
        scene: 'special-lucis',
        narrative: '疗所里光线柔和，药草与干净布帛的气味混在一起。走廊尽头的窗一直开着。'
      }
    ]
  });
})(window.MGP);
