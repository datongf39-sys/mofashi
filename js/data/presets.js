/* 预设形象资源：每种族男女各一 */
(function (MGP) {
  'use strict';

  const BASE = 'assets/img/preset/';

  MGP.presets = {
    genderLabel: { m: '男', f: '女' },

    portrait: function (raceId, gender) {
      if (!raceId || !gender) return '';
      return BASE + raceId + '-' + gender + '.webp';
    },

    forRace: function (raceId) {
      return [
        { gender: 'm', label: '男性', en: 'MASCULINE', src: MGP.presets.portrait(raceId, 'm') },
        { gender: 'f', label: '女性', en: 'FEMININE', src: MGP.presets.portrait(raceId, 'f') }
      ];
    },

    avatarOf: function (raceId, gender) {
      if (!raceId || !gender) return '';
      return raceId + '-' + gender;
    }
  };
})(window.MGP);
