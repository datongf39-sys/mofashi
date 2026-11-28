/* 渊潮学部 · 地点与教室（含两处特色空间） */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'abyssi',
    name: '渊潮学部',
    en: 'Ordo Abyssi',
    icon: 'water',
    color: '#548FA3',
    motto: '水会记住每一道声音。',
    locations: [
      {
        id: 'abyssi-teaching',
        kind: 'teaching',
        name: '潮音殿',
        en: 'Tidevoice Hall',
        icon: 'gate',
        scene: 'faculty-abyssi',
        narrative: '潮音殿临着晖湖，底层的魔法玻璃墙外就是湖水。走廊里总有被放大的水声。',
        rooms: [
          {
            id: 'abyssi-room-tide',
            name: '潮音讲堂',
            en: 'Tidevoice Lecture Hall',
            icon: 'chalkboard',
            scene: 'classroom-abyssi',
            narrative: '讲堂的穹顶很低，声音一出口就被温柔地拢住。'
          },
          {
            id: 'abyssi-room-acoustics',
            name: '声学教室',
            en: 'Acoustics Classroom',
            icon: 'chalkboard',
            scene: 'classroom-abyssi',
            narrative: '墙上嵌着一圈铜片，轻轻一敲，整间屋子都在回应。'
          },
          {
            id: 'abyssi-room-toxin',
            name: '密封毒素实验室',
            en: 'Sealed Toxin Laboratory',
            icon: 'chalkboard',
            scene: 'classroom-abyssi',
            narrative: '门缝被厚胶封住，架上的瓶罐都贴着双重标签。'
          },
          {
            id: 'abyssi-room-pressure',
            name: '水压实验舱',
            en: 'Pressure Chamber',
            icon: 'chalkboard',
            scene: 'classroom-abyssi',
            narrative: '圆舱的玻璃外是深蓝的湖水，压力表安静地贴着墙。'
          }
        ]
      },
      {
        id: 'abyssi-dorm',
        kind: 'dorm',
        name: '涟波居',
        en: 'Ripple Residence',
        icon: 'bed',
        scene: 'dorm-abyssi',
        narrative: '涟波居的窗正对着湖面，夜里能听见浪轻轻拍在石阶上。'
      },
      {
        id: 'abyssi-canteen',
        kind: 'canteen',
        name: '深蓝馆',
        en: 'Deep Blue Hall',
        icon: 'bowl',
        scene: 'canteen-abyssi',
        narrative: '深蓝馆的灯像水下的光，长桌上摆着湖鲜与温热的汤。'
      },
      {
        id: 'abyssi-library',
        kind: 'library',
        name: '潮汐文库',
        en: 'Tidal Archive',
        icon: 'book',
        scene: 'library-abyssi',
        narrative: '潮汐文库的书架随水位起落，防潮的铜柜擦得很亮。'
      },
      {
        id: 'abyssi-special-acoustic',
        kind: 'special',
        name: '声学实验厅',
        en: 'Acoustic Experiment Hall',
        icon: 'flask',
        scene: 'special-abyssi-acoustic',
        narrative: '声学实验厅是一个半沉在水下的圆厅，说话时声音会从四壁缓缓回来。'
      },
      {
        id: 'abyssi-special-underwater',
        kind: 'special',
        name: '水下教室',
        en: 'Undersea Classroom',
        icon: 'flask',
        scene: 'special-abyssi-underwater',
        narrative: '水下教室整面墙都是玻璃，鱼群从桌前游过，光在水里折成细碎的纹。'
      }
    ]
  });
})(window.MGP);
