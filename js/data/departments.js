/* 八学部：名称、拉丁译名、图标 */
(function (MGP) {
  'use strict';

  const list = [
    { id: 'lucis', name: '曦光学部', en: 'Ordo Lucis', icon: 'sun' },
    { id: 'umbrae', name: '暮影学部', en: 'Ordo Umbrae', icon: 'moon' },
    { id: 'silvae', name: '翠灵学部', en: 'Ordo Silvae', icon: 'leaf' },
    { id: 'fornacis', name: '炉铸学部', en: 'Ordo Fornacis', icon: 'hammer' },
    { id: 'mentis', name: '幻澜学部', en: 'Ordo Mentis', icon: 'sparkle' },
    { id: 'belli', name: '战阵学部', en: 'Ordo Belli', icon: 'sword' },
    { id: 'abyssi', name: '渊潮学部', en: 'Ordo Abyssi', icon: 'water' },
    { id: 'stellae', name: '星脉学部', en: 'Ordo Stellae', icon: 'star' }
  ];

  MGP.data.departments = {
    list: list,
    get: function (id) {
      return list.filter(function (d) { return d.id === id; })[0] || null;
    }
  };
})(window.MGP);
