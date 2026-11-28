/* 星脉学部 · 地点与教室（含两处特色空间） */
(function (MGP) {
  'use strict';

  MGP.data.facultyGroups = MGP.data.facultyGroups || [];
  MGP.data.facultyGroups.push({
    id: 'stellae',
    name: '星脉学部',
    en: 'Ordo Stellae',
    icon: 'star',
    color: '#6884B5',
    motto: '抬头之前，先学会丈量。',
    locations: [
      {
        id: 'stellae-teaching',
        kind: 'teaching',
        name: '天枢馆',
        en: 'Pivot Hall',
        icon: 'gate',
        scene: 'faculty-stellae',
        narrative: '天枢馆沿银脊山的山肩铺开，石阶在馆前绕了几折。教室按火、冰、雷分区，中央的公共讲堂最高。',
        rooms: [
          {
            id: 'stellae-room-elements',
            name: '元素讲堂',
            en: 'Elemental Lecture Hall',
            icon: 'chalkboard',
            scene: 'classroom-stellae',
            narrative: '中央讲堂的穹顶画着四元素环，座位顺着石阶一层层落下。'
          },
          {
            id: 'stellae-room-fire',
            name: '火元素教室',
            en: 'Fire Element Classroom',
            icon: 'chalkboard',
            scene: 'classroom-stellae',
            narrative: '炉台嵌在石墙里，耐火砖被烧成深浅不一的红。'
          },
          {
            id: 'stellae-room-ice',
            name: '冰元素教室',
            en: 'Ice Element Classroom',
            icon: 'chalkboard',
            scene: 'classroom-stellae',
            narrative: '房间没有窗，墙面上凝着一层薄霜，桌角挂着冰晶。'
          },
          {
            id: 'stellae-room-lightning',
            name: '雷元素教室',
            en: 'Lightning Element Classroom',
            icon: 'chalkboard',
            scene: 'classroom-stellae',
            narrative: '铜制的导雷网罩在屋顶，练习时空气里有淡淡的臭氧味。'
          }
        ]
      },
      {
        id: 'stellae-dorm',
        kind: 'dorm',
        name: '星辰舍',
        en: 'Starfield Quarters',
        icon: 'bed',
        scene: 'dorm-stellae',
        narrative: '星辰舍的窗朝着一片没有遮挡的夜空，屋顶留着一架旧星图。'
      },
      {
        id: 'stellae-canteen',
        kind: 'canteen',
        name: '高原灶',
        en: 'Highland Hearth',
        icon: 'bowl',
        scene: 'canteen-stellae',
        narrative: '高原灶的炉火很旺，风从山口灌进来，汤锅一直冒着白气。'
      },
      {
        id: 'stellae-library',
        kind: 'library',
        name: '万象阁',
        en: 'Myriad Phenomena Pavilion',
        icon: 'book',
        scene: 'library-stellae',
        narrative: '万象阁的书架按星象与元素分栏，穹顶挂着一幅缓慢转动的星图。'
      },
      {
        id: 'stellae-special-tower',
        kind: 'special',
        name: '星望塔',
        en: 'Starwatch Tower',
        icon: 'flask',
        scene: 'special-stellae-tower',
        narrative: '星望塔立在银脊山最高的岩台上，塔顶的铜镜一直对着天穹。'
      },
      {
        id: 'stellae-special-labs',
        kind: 'special',
        name: '元素实验室群',
        en: 'Elemental Laboratory Cluster',
        icon: 'flask',
        scene: 'special-stellae-labs',
        narrative: '元素实验室群沿山脊排开，每座石屋都隔着厚厚的隔离墙。'
      }
    ]
  });
})(window.MGP);
