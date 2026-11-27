/* 通知书填写：姓名 + 种族 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  function open(options) {
    const opts = options || {};
    const player = MGP.game.state.player;
    let raceId = player.raceId || '';
    let nameValue = player.name || '';

    const nameInput = dom.el('input', {
      class: 'input',
      attrs: {
        type: 'text',
        id: 'entry-name',
        maxlength: '12',
        placeholder: '在此写下名字',
        autocomplete: 'off',
        'aria-label': '姓名'
      }
    });
    nameInput.value = nameValue;

    const raceHost = dom.el('div', { id: 'entry-races' });
    const error = dom.el('p', { class: 'field__error is-hidden', text: '' });

    const body = dom.el('div', { class: 'form' }, [
      dom.el('div', { class: 'field' }, [
        dom.el('p', { class: 'field__label' }, [
          dom.el('b', { text: '姓名' }),
          dom.el('i', { text: '*' }),
          dom.el('span', { text: 'NAME' })
        ]),
        nameInput,
        dom.el('p', { class: 'field__hint', text: '通知书会以此称呼你，入学后不可更改。' })
      ]),
      dom.el('div', { class: 'field' }, [
        dom.el('p', { class: 'field__label' }, [
          dom.el('b', { text: '种族' }),
          dom.el('i', { text: '*' }),
          dom.el('span', { text: 'RACE' })
        ]),
        raceHost,
        dom.el('p', { class: 'field__hint', text: '种族决定镜厅中可选的预设形象，请谨慎选择。' })
      ]),
      error
    ]);

    MGP.racePicker.mount(raceHost, {
      value: raceId,
      onSelect: function (race) {
        raceId = race.id;
        error.classList.add('is-hidden');
      }
    });

    const modal = MGP.modal.open({
      kicker: 'ADMISSIO',
      title: '填写入学信息',
      sub: '姓名与种族将写入录取通知书。',
      body: body,
      footerNote: '带 * 的字段为必填。',
      actions: [
        { label: '再想想', kind: 'quiet' },
        {
          label: '写入通知书',
          kind: 'primary',
          onClick: function (m) {
            const name = nameInput.value.replace(/\s+/g, ' ').trim();
            if (!name) {
              error.textContent = '请先写下你的名字。';
              error.classList.remove('is-hidden');
              nameInput.focus();
              return;
            }
            if (!raceId) {
              error.textContent = '请选择一个种族。';
              error.classList.remove('is-hidden');
              return;
            }

            MGP.game.patchPlayer({ name: name, raceId: raceId, gender: '', avatarId: '' });
            m.close();
            if (opts.onSave) opts.onSave(MGP.game.state.player);
          }
        }
      ]
    });

    setTimeout(function () { nameInput.focus(); }, 160);
    return modal;
  }

  MGP.letterEntry = { open: open };
})(window.MGP);
