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
    selectedOptions: [],
    campus: null,
    data: {}
  };

  const api = {
    state: state,

    init: function () {
      const saved = MGP.storage.loadSave();
      if (saved && saved.player) {
        state.player = Object.assign(blankPlayer(), saved.player);
        state.locationId = MGP.data.places.get(saved.locationId) ? saved.locationId : MGP.data.areas.defaultId;
        state.openingDone = !!saved.openingDone;
        if (state.openingDone && !MGP.data.departments.get(state.player.departmentId)) state.openingDone = false;
        state.campus = saved.campus || null;
        if (!['m','f'].includes(state.player.gender)) state.player.gender = 'f';
        state.selectedOptions = Array.isArray(saved.selectedOptions) ? saved.selectedOptions : [];
      }
      if (MGP.campus) MGP.campus.ensure();
      if(state.player.raceId && ['m','f'].includes(state.player.gender)) state.player.avatarId=state.player.raceId+'-'+state.player.gender;
      return state;
    },

    get: function () {
      return state;
    },

    save: function () {
      MGP.storage.writeSave({
        v: 2,
        campus: state.campus,
        player: state.player,
        locationId: state.locationId,
        openingDone: state.openingDone,
        selectedOptions: state.selectedOptions,
        savedAt: Date.now()
      });
    },

    patchPlayer: function (patch, opts) {
      if (state.openingDone && Object.keys(patch || {}).some(function(k){ return ['name','raceId','gender','age','departmentId','parents','avatarId','affinities','appearance','origin'].includes(k); })) return state.player;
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
      if (!MGP.data.places.get(id)) return;
      if (state.campus) state.campus.selectedNpc = null;
      state.locationId = id;
      api.save();
      MGP.bus.emit('location:change', id);
      MGP.bus.emit('progress:change', state);
    },

    markOpeningDone: function () {
      state.openingDone = true;
      if (MGP.campus) { MGP.campus.ensure(); state.campus.attributes = MGP.campus.createAttributes(); }
      api.save();
      MGP.bus.emit('progress:change', state);
    },

    isResumable: function () {
      return !!(state.player.name && state.player.raceId);
    },

    reset: function () {
      state.campus = null;
      state.player = blankPlayer();
      state.locationId = 'plaza';
      state.openingDone = false;
      state.selectedOptions = [];
      MGP.storage.clearSave();
      MGP.bus.emit('player:change', state.player);
      MGP.bus.emit('progress:change', state);
      MGP.bus.emit('location:change', state.locationId);
    }
  };

  MGP.game = api;
  MGP.stateApi = api;
})(window.MGP);
