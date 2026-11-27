/* 关于本作 */
(function (MGP) {
  'use strict';

  const dom = MGP.dom;

  MGP.about = {
    open: function () {
      const body = dom.el('div', { class: 'about' }, [
        dom.el('p', { html: '<strong>《魔法使入学计划》</strong> · 伊瑟尔学院入学叙事。原创 2D 界面原型，手机端优先、桌面自适应。' }),
        dom.el('p', { text: '本版本包含：标题界面、信封开场、录取通知书填写、镜厅预设形象选择、角色信息表，以及主界面与八处公共区域的漫游。触发剧情时采用视觉小说界面。' }),
        dom.el('p', { text: '尚未包含：数值与属性、课程与考试、地图导航、社团与节日。世界观仅录入名称层信息。' }),
        dom.el('p', { text: '角色立绘与场景插画均为原创生成素材，界面图标为手绘 SVG。' }),
        dom.el('p', { class: 'about__meta', text: 'v0.1 · 界面与开场流程原型' })
      ]);

      MGP.modal.open({
        kicker: 'DE OPERA',
        title: '关于',
        body: body,
        actions: [{ label: '合上', kind: 'ghost' }]
      });
    }
  };
})(window.MGP);
