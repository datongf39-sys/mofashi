/* DOM 小工具：查询、创建、事件、图标本体化、文本转义 */
(function (MGP) {
  'use strict';

  const dom = {};

  dom.qs = function (sel, root) {
    return (root || document).querySelector(sel);
  };

  dom.qsa = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /**
   * 创建元素
   * el('button', { class: 'btn', text: '确定', on: { click: fn }, attrs: { type: 'button' } })
   */
  dom.el = function (tag, props, children) {
    const node = document.createElement(tag);
    props = props || {};

    if (props.class) node.className = props.class;
    if (props.text != null) node.textContent = props.text;
    if (props.html != null) node.innerHTML = props.html;

    if (props.attrs) {
      Object.keys(props.attrs).forEach(function (key) {
        const val = props.attrs[key];
        if (val != null && val !== false) node.setAttribute(key, val === true ? '' : val);
      });
    }

    if (props.dataset) {
      Object.keys(props.dataset).forEach(function (key) {
        node.dataset[key] = props.dataset[key];
      });
    }

    if (props.style) {
      Object.keys(props.style).forEach(function (key) {
        node.style.setProperty(key, props.style[key]);
      });
    }

    if (props.on) {
      Object.keys(props.on).forEach(function (type) {
        node.addEventListener(type, props.on[type]);
      });
    }

    (children || []).forEach(function (child) {
      if (child == null) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });

    return node;
  };

  dom.clear = function (node) {
    if (!node) return node;
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  };

  dom.on = function (target, type, handler, options) {
    if (!target) return function () {};
    target.addEventListener(type, handler, options);
    return function () {
      target.removeEventListener(type, handler, options);
    };
  };

  dom.sleep = function (ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  };

  dom.uid = (function () {
    let n = 0;
    return function (prefix) {
      n += 1;
      return (prefix || 'id') + '-' + n;
    };
  })();

  dom.escape = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /** 文本模板：{name} / {race} */
  dom.template = function (text, vars) {
    if (!text) return '';
    return String(text).replace(/\{(\w+)\}/g, function (all, key) {
      return vars && vars[key] != null ? vars[key] : '';
    });
  };

  /** 图标：生成 SVG 字符串并写入容器 */
  dom.renderIcon = function (name, size) {
    if (!MGP.icons || !MGP.icons.get) return '';
    return MGP.icons.get(name, size);
  };

  dom.icon = function (name, size) {
    const box = document.createElement('span');
    box.style.setProperty('--icon-size', (size || 22) + 'px');
    box.innerHTML = dom.renderIcon(name, size);
    return box;
  };

  /** 把页面里的 [data-icon] 占位替换成 SVG */
  dom.hydrateIcons = function (root) {
    dom.qsa('[data-icon]', root || document).forEach(function (node) {
      const name = node.getAttribute('data-icon');
      const size = Number(node.getAttribute('data-icon-size') || 22);
      if (!name) return;
      node.style.setProperty('--icon-size', size + 'px');
      node.innerHTML = dom.renderIcon(name, size);
    });
  };

  /** 生成漂浮光尘 */
  dom.dust = function (host, count) {
    if (!host) return;
    dom.clear(host);
    const total = count || 18;
    for (let i = 0; i < total; i += 1) {
      const s = document.createElement('span');
      const left = Math.random() * 100;
      const duration = 14 + Math.random() * 16;
      const delay = -Math.random() * 26;
      const drift = (Math.random() * 60 - 20).toFixed(1) + 'px';
      s.style.left = left + '%';
      s.style.animationDuration = duration + 's';
      s.style.animationDelay = delay + 's';
      s.style.setProperty('--drift', drift);
      host.appendChild(s);
    }
  };

  /** 焦点陷阱内首个可聚焦元素 */
  dom.focusFirst = function (root) {
    const target = root.querySelector('input:not([type="hidden"]), textarea, button:not([disabled])');
    if (target) {
      try {
        target.focus({ preventScroll: true });
      } catch (e) {
        target.focus();
      }
    }
  };

  MGP.dom = dom;
})(window.MGP);
