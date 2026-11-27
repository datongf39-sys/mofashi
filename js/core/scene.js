/* 场景底图：双层交叉淡入，避免切换时闪白 */
(function (MGP) {
  'use strict';

  const preloaded = {};

  function preload(url) {
    if (!url || preloaded[url]) return;
    const img = new Image();
    img.src = url;
    preloaded[url] = img;
  }

  function fade(host, url, options) {
    if (!host || !url) return;
    const opts = options || {};
    host.classList.add('scene-host');
    preload(url);

    const previous = Array.prototype.slice.call(host.querySelectorAll('.scene-layer.is-on'));

    const layer = document.createElement('div');
    layer.className = 'scene-layer';
    layer.style.backgroundImage = 'url("' + url + '")';
    if (opts.position) layer.style.backgroundPosition = opts.position;
    host.appendChild(layer);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        layer.classList.add('is-on');
      });
    });

    previous.forEach(function (old) {
      old.classList.remove('is-on');
      setTimeout(function () {
        if (old.parentNode) old.parentNode.removeChild(old);
      }, 900);
    });

    return layer;
  }

  MGP.scene = {
    fade: fade,
    preload: preload,
    url: function (key) {
      return 'assets/img/scene/' + key + '.webp';
    }
  };
})(window.MGP);
