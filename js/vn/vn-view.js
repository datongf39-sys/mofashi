/* 视觉小说视图：打字机、选项、特殊面板（镜厅 / 角色表）、记录 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;
  const ROMAN = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ'];

  let active = null;
  let keyBound = false;

  function currentVars(extra) {
    const player = MGP.game.state.player;
    return Object.assign({
      name: player.name || '新生',
      race: MGP.data.races.displayName(player.raceId),
      school: MGP.data.school.nameCn
    }, extra || {});
  }

  function roman(i) {
    return ROMAN[i] || String(i + 1);
  }

  function build(script, options) {
    const opts = options || {};
    const vars = currentVars(opts.vars);
    const engine = new MGP.VNEngine(script);
    const root = dom.el('div', { class: 'vn', attrs: { role: 'dialog', 'aria-label': '剧情' } });

    const bg = dom.el('div', { class: 'vn__bg' });
    const place = dom.el('div', { class: 'vn__place' }, [
      dom.el('b', { text: '' }),
      dom.el('i', { text: '' })
    ]);
    const toolbar = dom.el('div', { class: 'vn__toolbar' }, [
      dom.el('button', {
        class: 'vn__tool',
        attrs: { type: 'button' },
        html: MGP.icons.get('scroll', 14) + '<span>记录</span>',
        dataset: { role: 'log' }
      }),
      dom.el('button', {
        class: 'vn__tool',
        attrs: { type: 'button' },
        html: MGP.icons.get('chevronRight', 14) + '<span>跳过</span>',
        dataset: { role: 'skip' }
      })
    ]);

    const choices = dom.el('div', { class: 'vn__choices', dataset: { role: 'choices' } });
    const speaker = dom.el('div', { class: 'vn__speaker', dataset: { role: 'speaker' } });
    const text = dom.el('p', { class: 'vn__text', dataset: { role: 'text' } });
    const next = dom.el('div', { class: 'vn__next', html: MGP.icons.get('chevronDown', 20), dataset: { role: 'next' } });
    const dialog = dom.el('div', { class: 'vn__dialog', dataset: { role: 'dialog' } }, [speaker, text, next]);
    const bottom = dom.el('div', { class: 'vn__bottom' }, [choices, dialog]);
    const special = dom.el('div', { class: 'vn__special', dataset: { role: 'special' } });

    root.appendChild(bg);
    root.appendChild(dom.el('div', { class: 'vn__scrim' }));
    root.appendChild(place);
    root.appendChild(toolbar);
    root.appendChild(bottom);
    root.appendChild(special);

    document.getElementById('vn-root').appendChild(root);
    bg.classList.add('is-on');
    requestAnimationFrame(function () { root.classList.add('is-on'); });

    return {
      root: root, engine: engine, opts: opts, vars: vars,
      bg: bg, place: place, choices: choices, dialog: dialog, special: special,
      speaker: speaker, text: text, next: next,
      typing: false, timer: null, fullText: '', scene: '', finished: false, inSpecial: false,
      log: []
    };
  }

  function setPlace(sceneKey) {
    const current = MGP.data.places ? MGP.data.places.get(MGP.game.state.locationId) : null;
    const meta = (current && current.scene === sceneKey)
      ? { name: current.name, en: current.en }
      : (MGP.data.scenes[sceneKey] || { name: sceneKey, en: '' });
    const b = active.place.querySelector('b');
    const i = active.place.querySelector('i');
    b.textContent = meta.name;
    i.textContent = meta.en;
  }

  function setScene(sceneKey) {
    if (!sceneKey || active.scene === sceneKey) return;
    active.scene = sceneKey;
    setPlace(sceneKey);
    MGP.scene.fade(active.bg, MGP.scene.url(sceneKey));
  }

  function clearTyping() {
    if (active.timer) {
      clearTimeout(active.timer);
      active.timer = null;
    }
    active.typing = false;
  }

  function completeTyping() {
    clearTyping();
    active.text.textContent = active.fullText;
    active.next.classList.add('is-ready');
  }

  function typeLine(str) {
    clearTyping();
    active.fullText = str;
    active.text.textContent = '';
    active.next.classList.remove('is-ready');
    active.typing = true;

    let i = 0;
    function tick() {
      if (!active || !active.typing) return;
      if (i >= str.length) {
        active.typing = false;
        active.next.classList.add('is-ready');
        return;
      }
      const ch = str.charAt(i);
      i += 1;
      active.text.textContent += ch;
      let delay = 26;
      if ('，、；：'.indexOf(ch) >= 0) delay = 105;
      else if ('。！？…'.indexOf(ch) >= 0) delay = 165;
      else if (ch === '—') delay = 120;
      active.timer = setTimeout(tick, delay);
    }
    tick();
  }

  function showSay(node) {
    active.inSpecial = false;
    active.special.classList.remove('is-on');
    dom.clear(active.special);
    active.choices.innerHTML = '';
    active.dialog.classList.remove('is-hidden');
    const who = node.speaker || '旁白';
    active.speaker.textContent = who;
    active.speaker.hidden = who === '旁白';
    active.speaker.style.display = who === '旁白' ? 'none' : '';
    active.speaker.classList.toggle('is-narrator', who === '旁白');
    const str = dom.template(node.text, active.vars);
    active.log.push({ speaker: who, text: str });
    typeLine(str);
  }

  function showChoice(node, options) {
    clearTyping();
    active.next.classList.remove('is-ready');
    const opts = (options || node.options || []).filter(function (o) {
      return (!o.if || o.if(active.vars)) && MGP.VNEngine.optionAvailable(o);
    });
    active.speaker.hidden = true;
    active.speaker.style.display = 'none';

    if (node.prompt) {
      active.speaker.textContent = '旁白';
      active.speaker.classList.add('is-narrator');
      active.text.textContent = dom.template(node.prompt, active.vars);
    }

    dom.clear(active.choices);
    opts.forEach(function (option, i) {
      const btn = dom.el('button', {
        class: 'vn-choice',
        attrs: { type: 'button' },
        dataset: { index: i }
      }, [
        dom.el('span', { class: 'vn-choice__no', text: roman(i) }),
        dom.el('span', { class: 'vn-choice__body' }, [
          dom.el('span', { class: 'vn-choice__label', text: dom.template(option.label, active.vars) }),
          option.note ? dom.el('span', { class: 'vn-choice__note', text: dom.template(option.note, active.vars) }) : null
        ])
      ]);
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        dom.clear(active.choices);
        if (active.opts.onSelect) active.opts.onSelect(option);
        active.engine.select(option);
        render();
      });
      active.choices.appendChild(btn);
    });
  }

  function hideDialog() {
    clearTyping();
    active.next.classList.remove('is-ready');
    active.choices.innerHTML = '';
    active.dialog.classList.add('is-hidden');
  }

  function resumeFromSpecial() {
    active.inSpecial = false;
    active.special.classList.remove('is-on');
    dom.clear(active.special);
    active.dialog.classList.remove('is-hidden');
    active.engine.next();
    render();
  }

  function showSpecial(node) {
    active.inSpecial = true;
    hideDialog();
    active.special.classList.add('is-on');
    dom.clear(active.special);

    if (node.special === 'mirror') {
      MGP.mirrorPicker.open(active.special, {
        raceId: MGP.game.state.player.raceId,
        onConfirm: function () {
          resumeFromSpecial();
        }
      });
      return;
    }

    if (node.special === 'sheet') {
      MGP.characterSheet.open({
        mode: 'register',
        closable: false,
        onConfirm: function () {
          resumeFromSpecial();
        }
      });
      return;
    }

    resumeFromSpecial();
  }

  function advance() {
    if (!active || active.finished) return;
    if (active.choices.childElementCount) return;
    if (active.engine.isDone()) {
      finish({ skipped: false });
      return;
    }
    active.engine.next();
    render();
  }

  function render() {
    if (!active || active.finished) return;
    const node = active.engine.current();

    if (!node || node.type === 'end') {
      finish({ skipped: false });
      return;
    }

    if (node.type === 'scene') {
      setScene(node.scene);
      active.engine.next();
      render();
      return;
    }

    if (node.type === 'say') {
      showSay(node);
      return;
    }

    if (node.type === 'choice') {
      showChoice(node);
      return;
    }

    if (node.type === 'special') {
      showSpecial(node);
      return;
    }

    active.engine.next();
    render();
  }

  function openLog() {
    if (!active) return;
    const body = dom.el('div', { class: 'vn-log' });
    if (!active.log.length) {
      body.appendChild(dom.el('p', { class: 'text-faint', text: '还没有记录。' }));
    }
    active.log.forEach(function (item) {
      body.appendChild(dom.el('div', { class: 'vn-log__item' }, [
        dom.el('span', { class: 'vn-log__who', text: item.speaker }),
        dom.el('p', { text: item.text })
      ]));
    });
    MGP.modal.open({
      kicker: 'LOG',
      title: '对话记录',
      body: body,
      actions: [{ label: '返回剧情', kind: 'ghost' }],
      size: 'wide'
    });
  }

  function finish(result) {
    if (!active || active.finished) return;
    const ctx = active;
    ctx.finished = true;
    clearTyping();
    const onEnd = ctx.opts.onEnd;
    ctx.root.classList.remove('is-on');
    ctx.root.classList.add('is-closing');
    setTimeout(function () {
      if (ctx.root.parentNode) ctx.root.parentNode.removeChild(ctx.root);
      if (active === ctx) active = null;
    }, 460);
    if (onEnd) onEnd(result || { skipped: false });
  }

  function onKey(e) {
    if (!active) return;
    if (e.key !== ' ' && e.key !== 'Enter') return;
    if (MGP.modal.isOpen() || active.inSpecial) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (active.choices.childElementCount) return;
    e.preventDefault();
    if (active.typing) completeTyping();
    else advance();
  }

  function bindKeys() {
    if (keyBound) return;
    keyBound = true;
    document.addEventListener('keydown', onKey);
  }

  function bindRoot(ctx) {
    ctx.root.addEventListener('click', function (e) {
      if (!active || active !== ctx || active.finished) return;
      if (active.inSpecial) return;
      if (e.target.closest('.vn__tool, .vn__choices, .vn-choice, .vn__special, .vn__dialog button')) return;
      if (active.choices.childElementCount) return;
      if (active.typing) {
        completeTyping();
        return;
      }
      advance();
    });

    ctx.root.querySelector('[data-role="log"]').addEventListener('click', function (e) {
      e.stopPropagation();
      openLog();
    });

    ctx.root.querySelector('[data-role="skip"]').addEventListener('click', function (e) {
      e.stopPropagation();
      if (!active) return;
      if (ctx.opts.onSkip) ctx.opts.onSkip();
      finish({ skipped: true });
    });
  }

  MGP.vn = {
    start: function (script, options) {
      if (!script || !script.nodes) return;
      if (active) finish({ skipped: true });

      const ctx = build(script, options || {});
      active = ctx;

      // 脚本级场景：公共区域短剧情直接以所在场景开场
      if (script.scene) setScene(script.scene);

      // 初始场景
      const first = ctx.engine.current();
      if (first && first.type === 'scene') {
        setScene(first.scene);
        ctx.engine.next();
      }

      bindRoot(ctx);
      bindKeys();
      render();
      return ctx;
    },

    close: function () {
      if (active) finish({ skipped: true });
    },

    isOpen: function () { return !!active; }
  };
})(window.MGP);
