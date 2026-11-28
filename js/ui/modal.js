/* 通用模态框：标题、内容、动作、Esc / 遮罩关闭 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  let current = null;
  let escBound = false;

  function bindEsc() {
    if (escBound) return;
    escBound = true;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && current && current.closable) {
        e.preventDefault();
        current.close();
      }
    });
  }

  function build(options) {
    const root = document.getElementById('modal-root');
    const backdrop = dom.el('div', { class: 'modal-backdrop' });
    const modal = dom.el('div', {
      class: 'modal' + (options.size ? ' modal--' + options.size : ''),
      attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': options.title || '对话框' }
    });

    const closeBtn = dom.el('button', {
      class: 'icon-btn icon-btn--sm modal__close',
      attrs: { type: 'button', 'aria-label': '关闭' },
      html: MGP.icons.get('close', 18)
    });

    const head = dom.el('header', { class: 'modal__head' }, [
      dom.el('div', { class: 'modal__head-main' }, [
        options.kicker ? dom.el('p', { class: 'modal__kicker', text: options.kicker }) : null,
        dom.el('h2', { class: 'modal__title', text: options.title || '' }),
        options.sub ? dom.el('p', { class: 'modal__sub', text: options.sub }) : null
      ]),
      closeBtn
    ]);

    const body = dom.el('div', { class: 'modal__body' });
    if (options.body) {
      if (typeof options.body === 'string') body.innerHTML = options.body;
      else body.appendChild(options.body);
    }

    const foot = dom.el('footer', { class: 'modal__foot' });
    if (options.footerNote) {
      foot.appendChild(dom.el('p', { class: 'modal__foot-note', text: options.footerNote }));
    }

    modal.appendChild(head);
    modal.appendChild(body);
    if (options.actions && options.actions.length) modal.appendChild(foot);

    root.appendChild(backdrop);
    root.appendChild(modal);

    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
      modal.classList.add('is-open');
    });

    let isClosed = false;
    function close() {
      if (isClosed) return;
      isClosed = true;
      const active = api;
      if (current === api) current = null;
      backdrop.classList.remove('is-open');
      modal.style.position = 'absolute';
      modal.style.pointerEvents = 'none';
      modal.classList.remove('is-open');
      setTimeout(function () {
        if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
        if (modal.parentNode) modal.parentNode.removeChild(modal);
      }, 300);
      if (options.onClose) options.onClose(active);
    }

    const api = { el: modal, body: body, head: head, foot: foot, close: close, closable: options.closable !== false };
    current = api;

    if (api.closable) {
      closeBtn.addEventListener('click', close);
      if (options.closeOnBackdrop !== false) {
        backdrop.addEventListener('click', close);
      }
    } else {
      closeBtn.remove();
    }

    (options.actions || []).forEach(function (action) {
      const kind = action.kind || 'ghost';
      const btn = dom.el('button', {
        class: 'btn btn--' + kind + (action.block ? ' btn--block' : ''),
        attrs: { type: 'button' },
        text: action.label
      });
      btn.addEventListener('click', function () {
        if (action.onClick) action.onClick(api);
        else close();
      });
      foot.appendChild(btn);
    });

    bindEsc();
    setTimeout(function () {
      if (!options.noAutofocus) dom.focusFirst(modal);
    }, 120);

    return api;
  }

  MGP.modal = {
    open: function (options) {
      if (current) current.close();
      return build(options || {});
    },
    close: function () {
      if (current) current.close();
    },
    isOpen: function () { return !!current; },
    confirm: function (opts) {
      return MGP.modal.open({
        kicker: opts.kicker || 'CONFIRM',
        title: opts.title || '确认',
        body: dom.el('div', { class: 'confirm' }, [
          dom.el('p', { text: opts.message || '' })
        ]),
        actions: [
          { label: opts.cancelLabel || '取消', kind: 'quiet', onClick: function (m) { m.close(); if (opts.onCancel) opts.onCancel(); } },
          { label: opts.okLabel || '确定', kind: opts.danger ? 'danger' : 'primary', onClick: function (m) { m.close(); if (opts.onOk) opts.onOk(); } }
        ],
        size: 'small'
      });
    }
  };
})(window.MGP);
