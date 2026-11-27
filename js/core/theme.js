/* 主题切换：实时生效并持久化 */
(function (MGP) {
  'use strict';

  const THEMES = [
    { id: 'default', name: '粉金白', note: '默认 · 日间', color: '#FDF6F0' },
    { id: 'dark', name: '粉金黑', note: '夜间', color: '#1A1014' },
    { id: 'blue', name: '蓝金白', note: '备选', color: '#F5F7FA' }
  ];

  const KEY = 'mgp.settings.v1';

  function readSettings() {
    const saved = MGP.storage.loadSettings();
    return saved && typeof saved === 'object' ? saved : {};
  }

  function persist(patch) {
    const settings = Object.assign(readSettings(), patch);
    MGP.storage.writeSettings(settings);
  }

  const theme = {
    list: THEMES,

    current: function () {
      return document.documentElement.getAttribute('data-theme') || 'default';
    },

    apply: function (id) {
      const valid = THEMES.some(function (t) { return t.id === id; }) ? id : 'default';
      document.documentElement.setAttribute('data-theme', valid);
      const meta = document.querySelector('meta[name="theme-color"]');
      const found = THEMES.filter(function (t) { return t.id === valid; })[0];
      if (meta && found) meta.setAttribute('content', found.color);
      MGP.bus.emit('theme:change', valid);
      return valid;
    },

    set: function (id, opts) {
      const valid = theme.apply(id);
      if (!opts || opts.persist !== false) persist({ theme: valid });
      return valid;
    },

    next: function () {
      const order = THEMES.map(function (t) { return t.id; });
      const next = order[(order.indexOf(theme.current()) + 1) % order.length];
      return theme.set(next);
    },

    init: function () {
      const settings = readSettings();
      theme.apply(settings.theme || 'default');
    }
  };

  MGP.theme = theme;
})(window.MGP);
