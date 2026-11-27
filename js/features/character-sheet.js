/* 角色信息表：姓名、性别、年龄、种族、学部、魔法亲和、身世、外貌 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  function section(title, en, children) {
    return dom.el('section', { class: 'sheet__section' }, [
      dom.el('div', { class: 'sheet__section-head' }, [
        dom.el('h4', { text: title }),
        dom.el('span', { text: en })
      ])
    ].concat(children || []));
  }

  function open(options) {
    const opts = options || {};
    const mode = opts.mode || 'edit';
    const state = MGP.game.state;
    const form = Object.assign({}, state.player, {
      affinities: (state.player.affinities || []).slice()
    });

    if (!form.avatarId && form.raceId && (form.gender === 'm' || form.gender === 'f')) {
      form.avatarId = MGP.presets.avatarOf(form.raceId, form.gender);
    }

    /* ── 身份条 ── */
    const avatarBox = dom.el('div', { class: 'sheet__avatar' });
    const nameLabel = dom.el('b', { text: form.name || '新生' });
    const metaLabel = dom.el('span', { text: '' });
    const identity = dom.el('div', { class: 'sheet__identity' }, [
      avatarBox,
      dom.el('div', { class: 'sheet__name' }, [nameLabel, metaLabel]),
      dom.el('div', { class: 'sheet__stamp' }, [
        dom.el('b', { text: 'FOLIUM' }),
        dom.el('span', { text: 'PERSONAE' })
      ])
    ]);

    function genderText() {
      if (form.gender === 'm') return '男';
      if (form.gender === 'f') return '女';
      if (form.gender === 'other') return '其他';
      return '性别待定';
    }

    function refreshIdentity() {
      nameLabel.textContent = form.name || '新生';
      const race = MGP.data.races.get(form.raceId);
      const dept = MGP.data.departments.get(form.departmentId);
      metaLabel.textContent = [
        race ? MGP.data.races.displayName(race.id) : '种族待录入',
        genderText(),
        dept ? dept.name : '学部待选'
      ].join(' · ');
      MGP.avatar.fill(avatarBox, form);
    }

    /* ── 基本信息 ── */
    const genderChips = dom.el('div', { class: 'chips' });
    [
      { id: 'm', label: '男' },
      { id: 'f', label: '女' },
      { id: 'other', label: '其他' }
    ].forEach(function (g) {
      const chip = dom.el('button', {
        class: 'chip' + (form.gender === g.id ? ' is-on' : ''),
        attrs: { type: 'button' },
        text: g.label,
        dataset: { gender: g.id }
      });
      chip.addEventListener('click', function () {
        form.gender = g.id;
        dom.qsa('.chip[data-gender]', genderChips).forEach(function (node) {
          node.classList.toggle('is-on', node.dataset.gender === g.id);
        });
        if (form.raceId && (g.id === 'm' || g.id === 'f')) {
          form.avatarId = MGP.presets.avatarOf(form.raceId, g.id);
        } else {
          form.avatarId = '';
        }
        refreshIdentity();
      });
      genderChips.appendChild(chip);
    });

    const ageInput = dom.el('input', {
      class: 'input input--number',
      attrs: { type: 'number', min: '0', step: '1', placeholder: '可留空', 'aria-label': '年龄' }
    });
    ageInput.value = form.age || '';

    const basic = dom.el('div', { class: 'form-row' }, [
      dom.el('div', { class: 'field' }, [
        dom.el('p', { class: 'field__label' }, [dom.el('b', { text: '性别' }), dom.el('span', { text: 'GENDER' })]),
        genderChips
      ]),
      dom.el('div', { class: 'field' }, [
        dom.el('p', { class: 'field__label' }, [dom.el('b', { text: '年龄' }), dom.el('span', { text: 'AGE' })]),
        ageInput,
        dom.el('p', { class: 'field__hint', text: '可留空。' })
      ])
    ]);

    const nameField = dom.el('div', { class: 'field' }, [
      dom.el('p', { class: 'field__label' }, [dom.el('b', { text: '姓名' }), dom.el('span', { text: 'NOMEN' })]),
      dom.el('div', { class: 'readonly' }, [
        dom.el('span', { text: form.name || '新生' }),
        dom.el('span', { text: '由通知书录入' })
      ])
    ]);

    /* ── 种族 ── */
    const raceHost = dom.el('div');
    MGP.racePicker.mount(raceHost, {
      value: form.raceId,
      onSelect: function (race) {
        form.raceId = race.id;
        if (form.gender === 'm' || form.gender === 'f') {
          form.avatarId = MGP.presets.avatarOf(race.id, form.gender);
        } else {
          form.avatarId = '';
        }
        refreshIdentity();
      }
    });

    /* ── 学部 ── */
    const deptGrid = dom.el('div', { class: 'dept-grid' });
    const deptError = dom.el('p', { class: 'field__error is-hidden', text: '请选择一个学部。' });
    MGP.data.departments.list.forEach(function (dept) {
      const card = dom.el('button', {
        class: 'dept-card' + (form.departmentId === dept.id ? ' is-on' : ''),
        attrs: { type: 'button' },
        dataset: { dept: dept.id }
      }, [
        dom.el('span', { class: 'dept-card__icon', html: MGP.icons.get(dept.icon, 16) }),
        dom.el('span', { class: 'dept-card__text' }, [
          dom.el('b', { text: dept.name }),
          dom.el('i', { text: dept.en })
        ])
      ]);
      card.addEventListener('click', function () {
        form.departmentId = dept.id;
        dom.qsa('.dept-card', deptGrid).forEach(function (node) {
          node.classList.toggle('is-on', node.dataset.dept === dept.id);
        });
        deptError.classList.add('is-hidden');
        refreshIdentity();
      });
      deptGrid.appendChild(card);
    });

    /* ── 魔法亲和 ── */
    const affChips = dom.el('div', { class: 'chips' });
    const affHint = dom.el('p', { class: 'field__hint', text: '最多选择 2 项。' });
    MGP.data.affinities.list.forEach(function (aff) {
      const on = form.affinities.indexOf(aff.id) >= 0;
      const chip = dom.el('button', {
        class: 'chip' + (on ? ' is-on' : ''),
        attrs: { type: 'button' },
        dataset: { aff: aff.id }
      }, [
        dom.el('span', { style: { '--icon-size': '14px', display: 'inline-flex' }, html: MGP.icons.get(aff.icon, 14) }),
        dom.el('span', { text: aff.name })
      ]);
      chip.addEventListener('click', function () {
        const exists = form.affinities.indexOf(aff.id) >= 0;
        if (exists) {
          form.affinities = form.affinities.filter(function (id) { return id !== aff.id; });
        } else {
          if (form.affinities.length >= MGP.data.affinities.max) {
            affHint.textContent = '最多只能选择 2 项，请先取消一项。';
            affHint.classList.add('field__error');
            return;
          }
          form.affinities.push(aff.id);
        }
        affHint.textContent = '已选 ' + form.affinities.length + ' / 2 项。';
        affHint.classList.remove('field__error');
        dom.qsa('.chip[data-aff]', affChips).forEach(function (node) {
          const selected = form.affinities.indexOf(node.dataset.aff) >= 0;
          node.classList.toggle('is-on', selected);
          node.toggleAttribute('disabled', !selected && form.affinities.length >= 2);
        });
      });
      if (!on && form.affinities.length >= 2) chip.setAttribute('disabled', 'disabled');
      affChips.appendChild(chip);
    });

    /* ── 外貌 ── */
    const appearance = dom.el('textarea', {
      class: 'textarea',
      attrs: { placeholder: '可选。用于角色扮演时的外貌提示。', 'aria-label': '外貌描述' }
    });
    appearance.value = form.appearance || '';

    const body = dom.el('div', { class: 'sheet' }, [
      identity,
      section('基本信息', 'IDENTITAS', [nameField, basic]),
      section('种族', 'GENVS', [
        raceHost,
        dom.el('p', { class: 'field__hint', text: '更换种族后，形象会同步为该种族对应性别的预设。' })
      ]),
      section('学部', 'ORDO', [
        deptGrid,
        deptError,
        dom.el('p', { class: 'field__hint', text: '学部影响后续课程分配与部分剧情。' })
      ]),
      section('魔法亲和', 'AFFINITAS', [affChips, affHint]),
      section('身世背景', 'ORIGO', [
        dom.el('div', { class: 'sheet__locked' }, [
          dom.el('span', { text: '身世背景将在后续版本开放。' }),
          dom.el('em', { text: 'LOCKED' })
        ])
      ]),
      section('外貌描述', 'SPECIES', [appearance])
    ]);

    refreshIdentity();

    const modal = MGP.modal.open({
      kicker: mode === 'register' ? 'ADMISSIO' : 'FOLIUM PERSONAE',
      title: '角色信息表',
      sub: mode === 'register' ? '核对无误后确认登记，随后即可进入学院。' : '修改会立即写入存档。',
      body: body,
      size: 'wide',
      closable: opts.closable !== false,
      footerNote: '带 * 的字段为入学登记必填。',
      actions: [
        mode === 'edit' ? { label: '取消', kind: 'quiet' } : null,
        {
          label: mode === 'register' ? '确认登记' : '保存修改',
          kind: 'primary',
          onClick: function (m) {
            if (!form.departmentId) {
              deptError.classList.remove('is-hidden');
              deptGrid.scrollIntoView({ behavior: 'smooth', block: 'center' });
              return;
            }

            const patch = {
              gender: form.gender,
              age: ageInput.value.trim(),
              raceId: form.raceId,
              avatarId: form.avatarId,
              departmentId: form.departmentId,
              affinities: form.affinities.slice(),
              appearance: appearance.value.trim()
            };

            MGP.game.patchPlayer(patch);
            m.close();
            if (mode === 'edit') MGP.toast.show('角色信息已保存。');
            if (opts.onConfirm) opts.onConfirm(MGP.game.state.player);
          }
        }
      ].filter(Boolean)
    });

    return modal;
  }

  MGP.characterSheet = { open: open };
})(window.MGP);
