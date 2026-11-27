/* 极简事件总线 */
(function (MGP) {
  'use strict';

  const listeners = {};

  MGP.bus = {
    on: function (type, handler) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(handler);
      return function off() {
        listeners[type] = (listeners[type] || []).filter(function (fn) {
          return fn !== handler;
        });
      };
    },
    emit: function (type, payload) {
      (listeners[type] || []).slice().forEach(function (fn) {
        try {
          fn(payload);
        } catch (err) {
          console.error('[bus]', type, err);
        }
      });
    },
    clear: function (type) {
      if (type) delete listeners[type];
      else Object.keys(listeners).forEach(function (key) { delete listeners[key]; });
    }
  };
})(window.MGP);
