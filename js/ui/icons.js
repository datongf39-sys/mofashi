/* 原创线性图标（全部 SVG，无 emoji） */
(function (MGP) {
  'use strict';

  const GOLD = '#C9A84C';
  const GOLD_LIGHT = '#E4C97E';
  const GOLD_DEEP = '#A8873A';

  function wrap(content, size, viewBox) {
    const s = size || 24;
    return '<svg viewBox="' + (viewBox || '0 0 24 24') + '" width="' + s + '" height="' + s + '" fill="none" ' +
      'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true" focusable="false">' + content + '</svg>';
  }

  /* 校徽：月桂环 + 书 + 焰 + 星 */
  function crest(size) {
    const leaves = [];
    function leaf(cx, cy, angle) {
      return '<path d="M0 0 C 2.2 -4.2 6.6 -4.8 9 -1.1 C 6.3 2.6 2.4 3.3 0 0 Z" ' +
        'transform="translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ') rotate(' + angle.toFixed(1) + ')" ' +
        'fill="none" stroke="' + GOLD + '" stroke-width="1.1"/>';
    }
    for (let i = 0; i < 8; i += 1) {
      const a = (128 + i * 11.6) * Math.PI / 180;
      leaves.push(leaf(50 + 33.5 * Math.cos(a), 50 + 33.5 * Math.sin(a), 128 + i * 11.6 + 88));
    }
    for (let j = 0; j < 8; j += 1) {
      const a2 = (52 - j * 11.6) * Math.PI / 180;
      leaves.push(leaf(50 + 33.5 * Math.cos(a2), 50 + 33.5 * Math.sin(a2), 52 - j * 11.6 + 92));
    }

    return '<svg viewBox="0 0 100 100" width="' + (size || 24) + '" height="' + (size || 24) + '" fill="none" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<circle cx="50" cy="50" r="45.5" stroke="' + GOLD + '" stroke-width="1.7"/>' +
      '<circle cx="50" cy="50" r="40.5" stroke="' + GOLD_LIGHT + '" stroke-width="0.7" stroke-dasharray="1.4 2.7"/>' +
      leaves.join('') +
      '<path d="M33 63 Q 43 57 50 61 Q 57 57 67 63 L 67 73 Q 57 67 50 71 Q 43 67 33 73 Z" ' +
      'stroke="' + GOLD + '" stroke-width="1.4" fill="rgba(232,197,197,0.18)"/>' +
      '<path d="M50 61 L50 71" stroke="' + GOLD_LIGHT + '" stroke-width="1"/>' +
      '<path d="M50 25 C 55.6 34 57.6 40 50 48 C 42.4 40 44.4 34 50 25 Z" ' +
      'stroke="' + GOLD + '" stroke-width="1.4" fill="rgba(232,197,197,0.32)"/>' +
      '<path d="M50 33 C 52.6 38 53.4 42 50 46 C 46.6 42 47.4 38 50 33 Z" fill="' + GOLD_LIGHT + '" stroke="none" opacity="0.62"/>' +
      '<path d="M42 18.5 l 1.8 3.6 l 3.6 1.8 l -3.6 1.8 l -1.8 3.6 l -1.8 -3.6 l -3.6 -1.8 l 3.6 -1.8 z" ' +
      'stroke="' + GOLD_LIGHT + '" stroke-width="0.9" fill="none" opacity="0.85"/>' +
      '<path d="M70 26 l 1.1 2.2 l 2.2 1.1 l -2.2 1.1 l -1.1 2.2 l -1.1 -2.2 l -2.2 -1.1 l 2.2 -1.1 z" ' +
      'stroke="' + GOLD_LIGHT + '" stroke-width="0.8" fill="none" opacity="0.6"/>' +
      '<path d="M28 27 l 1 2 l 2 1 l -2 1 l -1 2 l -1 -2 l -2 -1 l 2 -1 z" ' +
      'stroke="' + GOLD_LIGHT + '" stroke-width="0.8" fill="none" opacity="0.5"/>' +
      '<text x="50" y="87" text-anchor="middle" font-family="Georgia, serif" font-size="5.4" ' +
      'letter-spacing="1.7" fill="' + GOLD_DEEP + '" stroke="none">ETHAEL</text>' +
      '</svg>';
  }

  const ICONS = {
    crest: crest,

    menu: function (s) {
      return wrap('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h11"/><path d="M19 17l2-2-2-2" opacity=".7"/>', s);
    },

    close: function (s) {
      return wrap('<path d="M6 6l12 12"/><path d="M18 6L6 18"/>', s);
    },

    chevronRight: function (s) {
      return wrap('<path d="M9 5l7 7-7 7"/>', s);
    },

    chevronDown: function (s) {
      return wrap('<path d="M5 9l7 7 7-7"/>', s);
    },

    envelope: function (s) {
      return wrap('<rect x="3" y="5.5" width="18" height="13" rx="2.2"/>' +
        '<path d="M3.8 7.4L12 13.2l8.2-5.8"/><path d="M3.6 17.2l6.1-5.1"/><path d="M20.4 17.2l-6.1-5.1" opacity=".65"/>', s);
    },

    scroll: function (s) {
      return wrap('<path d="M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2v-1"/>' +
        '<path d="M6 4a2 2 0 0 0-2 2v1h3"/><path d="M9 9h7"/><path d="M9 12.5h7"/><path d="M9 16h4.5"/>', s);
    },

    coin: function (s) {
      return wrap('<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="5.6" stroke-dasharray="1.4 2.4" opacity=".8"/>' +
        '<path d="M12 8.6l1.1 2.3 2.5.3-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.3z" stroke-width="1.1"/>', s);
    },

    crystal: function (s) {
      return wrap('<path d="M12 3.6l4.6 5.2-1.4 8.6-3.2 2.8-3.2-2.8-1.4-8.6z"/>' +
        '<path d="M7.4 8.8h9.2" opacity=".7"/><path d="M12 3.6v16.6" opacity=".5"/><path d="M9.6 19.4l1.2-10.6" opacity=".45"/>', s);
    },

    sun: function (s) {
      return wrap('<circle cx="12" cy="12" r="4.2"/><path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6"/>', s);
    },

    moon: function (s) {
      return wrap('<path d="M20 14.4a8.4 8.4 0 0 1-11.3-11 8.6 8.6 0 1 0 11.3 11z"/>' +
        '<path d="M16.8 4.2l.8 1.6 1.6.8-1.6.8-.8 1.6-.8-1.6-1.6-.8 1.6-.8z" opacity=".7" stroke-width="1"/>', s);
    },

    leaf: function (s) {
      return wrap('<path d="M19.6 4.4c-8.4 0-13 4.6-13 10a5 5 0 0 0 5 5c5.6 0 8-4.8 8-15z"/>' +
        '<path d="M6.4 18.4c1.8-4.2 4.6-7 8.8-9.4" opacity=".7"/>', s);
    },

    hammer: function (s) {
      return wrap('<path d="M13.4 3.8l6.8 6.8-2.4 2.4-6.8-6.8z"/><path d="M11.4 9.6l2.6 2.6"/><path d="M12.6 11.2L4.4 19.4a1.6 1.6 0 0 0 2.2 2.2l8.2-8.2"/>', s);
    },

    sparkle: function (s) {
      return wrap('<path d="M11 3.4l1.9 4.7 4.7 1.9-4.7 1.9L11 16.6l-1.9-4.7-4.7-1.9 4.7-1.9z"/>' +
        '<path d="M18.4 15.2l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" opacity=".7" stroke-width="1"/>', s);
    },

    sword: function (s) {
      return wrap('<path d="M20 4l-9.4 9.4"/><path d="M14.8 3.2L20.8 9.2"/><path d="M10.6 13.4l-1.8-1.8"/>' +
        '<path d="M8.8 11.6l3.6 3.6"/><path d="M11.4 16.4L7 20.8"/>', s);
    },

    water: function (s) {
      return wrap('<path d="M3.6 9.2c1.4-1.6 2.8-1.6 4.2 0s2.8 1.6 4.2 0 2.8-1.6 4.2 0 2.8 1.6 4 0"/>' +
        '<path d="M3.6 13.6c1.4-1.6 2.8-1.6 4.2 0s2.8 1.6 4.2 0 2.8-1.6 4.2 0 2.8 1.6 4 0" opacity=".75"/>' +
        '<path d="M3.6 18c1.4-1.6 2.8-1.6 4.2 0s2.8 1.6 4.2 0 2.8-1.6 4.2 0 2.8 1.6 4 0" opacity=".45"/>', s);
    },

    star: function (s) {
      return wrap('<path d="M12 3.2l1.6 5.2 5.2 1.6-5.2 1.6L12 16.8l-1.6-5.2-5.2-1.6 5.2-1.6z"/>' +
        '<path d="M12 12l1.2 3.6 3.6 1.2-3.6 1.2L12 21.6l-1.2-3.6-3.6-1.2 3.6-1.2z" opacity=".55" stroke-width="1"/>', s, '0 0 24 24');
    },

    book: function (s) {
      return wrap('<path d="M3.4 5.6c3.2-1.4 6-1 8.6 1.2 2.6-2.2 5.4-2.6 8.6-1.2v12.6c-3.2-1.4-6-1-8.6 1.2-2.6-2.2-5.4-2.6-8.6-1.2z"/>' +
        '<path d="M12 6.8v12.4"/><path d="M6 9.2c1.4-.4 2.4-.2 3.4.4" opacity=".6"/><path d="M14.6 9.6c1-.6 2-.8 3.4-.4" opacity=".6"/>', s);
    },

    compass: function (s) {
      return wrap('<circle cx="12" cy="12" r="8.4"/><path d="M15.4 8.6l-2 5.4-5.4 2 2-5.4z"/><path d="M12 3.6v1.4M12 19v1.4M3.6 12h1.4M19 12h1.4" opacity=".6"/>', s);
    },

    user: function (s) {
      return wrap('<circle cx="12" cy="8.4" r="3.6"/><path d="M5.2 20c.6-3.8 3.4-5.8 6.8-5.8s6.2 2 6.8 5.8"/>', s);
    },

    palette: function (s) {
      return wrap('<path d="M12 3.6a8.4 8.4 0 1 0 0 16.8c1.4 0 1.8-1 1.4-2-.6-1.4.2-2.4 1.8-2.4h1.6a3.6 3.6 0 0 0 3.6-3.6A8.4 8.4 0 0 0 12 3.6z"/>' +
        '<circle cx="8.4" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.2" r="1.1" fill="currentColor" stroke="none"/>' +
        '<circle cx="15.4" cy="9.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="7.6" cy="13" r="1.1" fill="currentColor" stroke="none"/>', s);
    },

    bell: function (s) {
      return wrap('<path d="M18 16.4H6c1-.8 1.6-2 1.6-4.4a4.4 4.4 0 0 1 8.8 0c0 2.4.6 3.6 1.6 4.4z"/>' +
        '<path d="M10 19.2a2 2 0 0 0 4 0"/><path d="M12 5.2V4" opacity=".7"/>', s);
    },

    settings: function (s) {
      return wrap('<path d="M4 7h7M15 7h5"/><circle cx="13" cy="7" r="2.2"/>' +
        '<path d="M4 12.4h3M11 12.4h9"/><circle cx="9" cy="12.4" r="2.2"/>' +
        '<path d="M4 17.8h9M17 17.8h3"/><circle cx="15" cy="17.8" r="2.2"/>', s);
    },

    chat: function (s) {
      return wrap('<path d="M20.4 11.4c0 3.8-3.8 6.6-8.4 6.6-1 0-2-.2-2.8-.5L5 19.4l1.4-3.4A6.6 6.6 0 0 1 3.2 11.4c0-3.8 3.9-6.8 8.6-6.8s8.6 3 8.6 6.8z"/>' +
        '<path d="M8.4 11.4h.1M12 11.4h.1M15.6 11.4h.1" stroke-width="2"/>', s);
    },

    mirror: function (s) {
      return wrap('<path d="M6.4 20V9.4a5.6 5.6 0 0 1 11.2 0V20"/><path d="M4.6 20h14.8"/><path d="M6.4 9.4a5.6 5.6 0 0 1 11.2 0" opacity=".5"/>' +
        '<path d="M9.4 7.6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" opacity=".8" stroke-width="1"/>' +
        '<path d="M15.4 13.4l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7z" opacity=".6" stroke-width="1"/>', s);
    },

    check: function (s) {
      return wrap('<path d="M5 12.4l4.4 4.4L19 7.2"/>', s);
    },

    gate: function (s) {
      return wrap('<path d="M4 20V11a8 8 0 0 1 16 0v9"/><path d="M8 20v-8.4a4 4 0 0 1 8 0V20"/>' +
        '<path d="M2.6 20h18.8"/><path d="M12 8.4V5.6" opacity=".6"/>', s);
    },

    wind: function (s) {
      return wrap('<path d="M3.4 8.4h9.4a2.6 2.6 0 1 0-2.6-2.6"/><path d="M3.4 12h12.6a2.6 2.6 0 1 1 2.6 2.6"/><path d="M3.4 15.6h6.2a2.2 2.2 0 1 1-2.2 2.2" opacity=".7"/>', s);
    },

    hourglass: function (s) {
      return wrap('<path d="M6 3.4h12M6 20.6h12"/><path d="M7.2 3.4c0 5 4.8 5.6 4.8 8.6 0-3 4.8-3.6 4.8-8.6"/>' +
        '<path d="M7.2 20.6c0-5 4.8-5.6 4.8-8.6 0 3 4.8 3.6 4.8 8.6"/><path d="M9.4 16.6c.8-1.8 2-2.6 2.6-3.4" opacity=".6"/>', s);
    },

    bed: function (s) {
      return wrap('<path d="M3.6 18.8V9.4"/><path d="M20.4 18.8v-5.2a3 3 0 0 0-3-3H9.4"/><path d="M3.6 14.6h16.8"/>' +
        '<path d="M6.4 9.4v5.2"/><rect x="6.4" y="6.8" width="4" height="2.6" rx=".9" opacity=".7"/>', s);
    },

    bowl: function (s) {
      return wrap('<path d="M4.2 11.4h15.6c-.4 4.4-3.4 7-7.8 7s-7.4-2.6-7.8-7z"/>' +
        '<path d="M9.4 11.4c-.6-2.2.2-3.8 2.6-5.2 1.4-.8 1.8-1.6 1.6-2.8" opacity=".72"/>' +
        '<path d="M14.8 11.4c.3-1.4 1.1-2.4 2.4-3.1" opacity=".55"/>' +
        '<path d="M7.2 19.8h9.6" opacity=".6"/>', s);
    },

    flask: function (s) {
      return wrap('<path d="M9.2 3.6h5.6"/><path d="M10 3.6v5.1L5.8 16.5a3.4 3.4 0 0 0 3 5.1h6.4a3.4 3.4 0 0 0 3-5.1L14 8.7V3.6"/>' +
        '<path d="M7.7 14.2h8.6" opacity=".68"/><circle cx="11" cy="17.2" r="1" fill="currentColor" stroke="none" opacity=".55"/>', s);
    },

    chalkboard: function (s) {
      return wrap('<rect x="3.4" y="4.6" width="17.2" height="12.2" rx="1.4"/>' +
        '<path d="M6.4 8.2h7.2M6.4 11.2h4.6" opacity=".7"/>' +
        '<path d="M12 16.8l-.8 2.2M10.4 20.2h3.2" opacity=".75"/>' +
        '<path d="M16.2 8.4l1.8 2.8M18 8.4l-1.8 2.8" opacity=".55"/>', s);
    }
  };

  MGP.icons = {
    get: function (name, size) {
      const fn = ICONS[name] || ICONS.sparkle;
      return fn(size || 22);
    },
    has: function (name) { return !!ICONS[name]; },
    names: function () { return Object.keys(ICONS); }
  };
})(window.MGP);
