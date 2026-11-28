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
    if (MGP.game.state.openingDone) return MGP.functions.profile();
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
      { id: 'f', label: '女' }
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
        refreshParents();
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

    const parentsHost=dom.el('div');
    const parents=(form.parents?.length===2?form.parents:['human','elf']).slice();
    function refreshParents(){dom.clear(parentsHost);if(form.raceId!=='mixed')return;parentsHost.appendChild(dom.el('p',{class:'field__label',text:'双亲种族（请选择两个不同的非混血种族）'}));[0,1].forEach(function(i){const select=dom.el('select',{class:'input',attrs:{'aria-label':'双亲种族'+(i+1)}});MGP.data.races.list.filter(function(r){return r.id!=='mixed';}).forEach(function(r){const o=dom.el('option',{attrs:{value:r.id},text:r.name});select.appendChild(o);});select.value=parents[i];select.addEventListener('change',function(){parents[i]=select.value;});parentsHost.appendChild(select);});}
    refreshParents();
    const body = dom.el('div', { class: 'sheet' }, [
      identity,
      section('基本信息', 'IDENTITAS', [nameField, basic]),
      section('种族', 'GENVS', [
        raceHost, parentsHost,
        dom.el('p', { class: 'field__hint', text: '更换种族后，形象会同步为该种族对应性别的预设。' })
      ]),
      section('学部', 'ORDO', [
        deptGrid,
        deptError,
        dom.el('p', { class: 'field__hint', text: '学部影响后续课程分配与部分剧情。' })
      ]),
      section('学习方向', 'STUDIUM', [dom.el('p',{class:'field__hint',text:'主修魔法随学部确定，天赋亲和随种族确定；均无需手动选择。跨学部及非亲和魔法仍可学习，具体课程后续开放。'})]),
      section('身世背景', 'ORIGO', [
        dom.el('div', { class: 'sheet__locked' }, [
          dom.el('span', { text: '身世背景将在后续版本开放。' }),
          dom.el('em', { text: 'LOCKED' })
        ])
      ])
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
            if (!['m','f'].includes(form.gender)) { MGP.toast.show('请选择男或女。'); return; }
            if(form.raceId==='mixed'&&parents[0]===parents[1]){MGP.toast.show('请选择两个不同的双亲种族。');return;}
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
              parents: form.raceId==='mixed'?parents:[],
              affinities: Object.keys(MGP.campus.affinity(Object.assign({},form,{parents:parents}))).filter(function(k){return MGP.campus.affinity(Object.assign({},form,{parents:parents}))[k]>0;})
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
