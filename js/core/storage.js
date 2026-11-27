/* 本地存储：进度与设置，均做容错 */
(function (MGP) {
  'use strict';

  const SAVE_KEY = 'mgp.save.v1';
  const SETTINGS_KEY = 'mgp.settings.v1';

  function read(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      /* 忽略：隐私模式等 */
    }
  }

  MGP.storage = {
    loadSave: function () { return read(SAVE_KEY); },
    writeSave: function (payload) { return write(SAVE_KEY, payload); },
    clearSave: function () { remove(SAVE_KEY); },
    loadSettings: function () { return read(SETTINGS_KEY); },
    writeSettings: function (payload) { return write(SETTINGS_KEY, payload); }
  };
})(window.MGP);
