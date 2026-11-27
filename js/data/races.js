/* 种族名录：仅名称与拉丁／英文名，不附带设定细节 */
(function (MGP) {
  'use strict';

  const list = [
    { id: 'human', name: '人类', en: 'Humans', group: 'common' },
    { id: 'elf', name: '精灵', en: 'Elves', group: 'common' },
    { id: 'vampire', name: '吸血鬼', en: 'Vampires', group: 'common' },
    { id: 'dwarf', name: '矮人', en: 'Dwarves', group: 'common' },
    { id: 'merfolk', name: '人鱼', en: 'Merfolk', group: 'common' },
    { id: 'orc', name: '兽人', en: 'Orcs', group: 'common' },
    { id: 'darkelf', name: '暗精灵', en: 'Dark Elves', group: 'common' },
    { id: 'halfling', name: '半身人', en: 'Halflings', group: 'common' },
    { id: 'dragonborn', name: '龙裔', en: 'Dragonborn', group: 'common' },
    { id: 'fey', name: '费伊裔', en: 'Fey-Touched', group: 'common', alias: '魅魔' },
    { id: 'mixed', name: '混血裔', en: 'Half-Blooded', group: 'special' }
  ];

  const groups = [
    { id: 'common', label: '常见种族' },
    { id: 'special', label: '特殊分类' }
  ];

  MGP.data.races = {
    list: list,
    groups: groups,
    get: function (id) {
      return list.filter(function (r) { return r.id === id; })[0] || null;
    },
    displayName: function (id) {
      const race = MGP.data.races.get(id);
      if (!race) return '待录入';
      return race.alias ? race.name + '（' + race.alias + '）' : race.name;
    }
  };
})(window.MGP);
