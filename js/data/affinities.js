/* 八术系：仅名称与拉丁译名 */
(function (MGP) {
  'use strict';

  const list = [
    { id: 'ars-lucis', name: '光明术系', en: 'Ars Lucis', icon: 'sun' },
    { id: 'ars-umbrae', name: '暗影术系', en: 'Ars Umbrae', icon: 'moon' },
    { id: 'ars-naturae', name: '自然术系', en: 'Ars Naturae', icon: 'leaf' },
    { id: 'ars-fabricae', name: '铸刻术系', en: 'Ars Fabricae', icon: 'hammer' },
    { id: 'ars-mentis', name: '灵象术系', en: 'Ars Mentis', icon: 'sparkle' },
    { id: 'ars-belli', name: '战魄术系', en: 'Ars Belli', icon: 'sword' },
    { id: 'ars-abyssi', name: '渊流术系', en: 'Ars Abyssi', icon: 'water' },
    { id: 'ars-stellae', name: '星元术系', en: 'Ars Stellae', icon: 'star' }
  ];

  MGP.data.affinities = {
    list: list,
    max: 2,
    get: function (id) {
      return list.filter(function (a) { return a.id === id; })[0] || null;
    },
    labelOf: function (id) {
      const item = MGP.data.affinities.get(id);
      return item ? item.name : '';
    }
  };
})(window.MGP);
