/* 轻提示 */
(function (MGP) {
  'use strict';

  const root = document.getElementById('toast-root');

  MGP.toast = {
    show: function (text, options) {
      if (!root) return;
      const opts = options || {};
      const node = MGP.dom.el('div', { class: 'toast', text: text });
      root.appendChild(node);
      requestAnimationFrame(function () { node.classList.add('is-in'); });
      setTimeout(function () {
        node.classList.add('is-out');
        node.classList.remove('is-in');
        setTimeout(function () {
          if (node.parentNode) node.parentNode.removeChild(node);
        }, 320);
      }, opts.duration || 2200);
      return node;
    }
  };
})(window.MGP);
