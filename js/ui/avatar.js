/* 头像渲染：有预设形象用立绘，没有则用校徽／人像线稿 */
(function (MGP) {
  'use strict';

  function urlOf(player) {
    if (!player) return '';
    if (player.avatarId && player.raceId && player.gender) {
      return MGP.presets.portrait(player.raceId, player.gender);
    }
    if (player.raceId && player.gender) {
      return MGP.presets.portrait(player.raceId, player.gender);
    }
    return '';
  }

  function fill(node, player, options) {
    if (!node) return;
    const opts = options || {};
    MGP.dom.clear(node);
    const src = urlOf(player);
    if (src) {
      const img = new Image();
      img.src = src;
      img.alt = (player && player.name ? player.name : '角色') + '的形象';
      img.loading = 'lazy';
      node.appendChild(img);
      node.classList.remove('is-empty');
    } else {
      node.innerHTML = MGP.icons.get(opts.fallbackIcon || 'user', opts.fallbackSize || 26);
      node.classList.add('is-empty');
    }
  }

  MGP.avatar = {
    url: urlOf,
    fill: fill
  };
})(window.MGP);
