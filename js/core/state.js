/* 游戏状态：玩家信息、当前地点、是否完成开场 */
(function (MGP) {
  'use strict';

  function blankPlayer() {
    return {
      name: '',
      raceId: '',
      gender: '',
      avatarId: '',
      age: '',
      departmentId: '',
      affinities: [],
      appearance: '',
      origin: ''
    };
  }

  const state = {
    player: blankPlayer(),
    locationId: 'plaza',
    openingDone: false,
    data: {}
  };

  const api = {
    state: state,

    init: function () {
      const saved = MGP.storage.loadSave();
      if (saved && saved.player) {
        state.player = Object.assign(blankPlayer(), saved.player);
        state.locationId = saved.locationId || 'plaza';
        state.openingDone = !!saved.openingDone;
      }
      return state;
    },

    get: function () {
      return state;
    },

    save: function () {
      MGP.storage.writeSave({
        v: 1,
        player: state.player,
        locationId: state.locationId,
        openingDone: state.openingDone,
        savedAt: Date.now()
      });
    },

    patchPlayer: function (patch, opts) {
      const prevRace = state.player.raceId;
      Object.keys(patch || {}).forEach(function (key) {
        state.player[key] = patch[key];
      });

      if (patch && patch.raceId && patch.raceId !== prevRace) {
        const avatar = state.player.avatarId || '';
        if (avatar.indexOf(patch.raceId + '-') !== 0) state.player.avatarId = '';
        if (state.player.gender) {
          state.player.avatarId = patch.raceId + '-' + state.player.gender;
        }
      }

      api.save();
      MGP.bus.emit('player:change', state.player);
      if (!opts || !opts.silent) MGP.bus.emit('progress:change', state);
      return state.player;
    },

    setLocation: function (id) {
      if (!id || id === state.locationId) return;
      state.locationId = id;
      api.save();
      MGP.bus.emit('location:change', id);
      MGP.bus.emit('progress:change', state);
    },

    markOpeningDone: function () {
      state.openingDone = true;
      api.save();
      MGP.bus.emit('progress:change', state);
    },

    isResumable: function () {
      return !!(state.player.name && state.player.raceId);
    },

    reset: function () {
      state.player = blankPlayer();
      state.locationId = 'plaza';
      state.openingDone = false;
      MGP.storage.clearSave();
      MGP.bus.emit('player:change', state.player);
      MGP.bus.emit('progress:change', state);
      MGP.bus.emit('location:change', state.locationId);
    }
  };

  MGP.game = api;
  MGP.stateApi = api;
})(window.MGP);
