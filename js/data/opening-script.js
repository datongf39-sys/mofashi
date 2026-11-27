/* 开场剧本：校门 → 镜厅 → 学生事务大厅 */
(function (MGP) {
  'use strict';

  MGP.data.openingScript = {
    id: 'opening',
    title: '入学日',
    nodes: [
      { type: 'scene', scene: 'gate' },
      { type: 'say', speaker: '旁白', text: '雾还没散。银叶在风里轻响，像有人在很远的地方翻动书页。' },
      { type: 'say', speaker: '旁白', text: '你握着那封通知书，站在伊瑟尔的校门前。' },
      {
        type: 'choice',
        prompt: '要做点什么？',
        options: [
          { label: '走进校门', goto: 'enter' },
          { label: '再看一眼通知书', goto: 'again' }
        ]
      },
      { id: 'again', type: 'say', speaker: '旁白', text: '纸面上的名字被晨光照得发亮。你把信折好，收进衣袋。', next: 'enter' },
      { id: 'enter', type: 'say', speaker: '旁白', text: '门洞比想象中更深。石壁上的浮雕从头顶掠过，脚步声被放得很大。' },
      { type: 'say', speaker: '教导主任', text: '新生？这边。' },
      { type: 'say', speaker: '旁白', text: '一位抱着名册的女士从廊下走来。她衣摆扫过青石，几乎没有声音。' },
      { type: 'say', speaker: '教导主任', text: '报到之前，先随我去镜厅。' },
      { type: 'scene', scene: 'mirror' },
      { type: 'say', speaker: '教导主任', text: '站在镜前。你希望以怎样的模样，走进这所学院？' },
      { type: 'special', special: 'mirror' },
      { type: 'say', speaker: '旁白', text: '镜面里的轮廓定了下来，像水面终于平静。' },
      { type: 'say', speaker: '教导主任', text: '很好。记住这个样子——它会陪你很久。' },
      { type: 'say', speaker: '教导主任', text: '现在，去学生事务大厅，把信息表填完。' },
      { type: 'scene', scene: 'hall' },
      { type: 'say', speaker: '旁白', text: '大厅里有一股纸张和蜂蜡的味道。铜铃挂在柜台边，安静得没有响过。' },
      { type: 'say', speaker: '教导主任', text: '{name}，{race}。通知书上已经写好了。' },
      { type: 'say', speaker: '教导主任', text: '其余几项，由你自己确认。核对无误，就签在这里。' },
      { type: 'special', special: 'sheet' },
      { type: 'say', speaker: '教导主任', text: '登记完成。' },
      { type: 'say', speaker: '旁白', text: '她把一枚小小的银叶徽章放进你掌心，金属还带着体温。' },
      { type: 'say', speaker: '教导主任', text: '从今天起，你是伊瑟尔的学生了。去看看吧——银叶大道，中央广场，学院很大。' },
      { type: 'say', speaker: '教导主任', text: '日子还长。' },
      { type: 'end' }
    ]
  };
})(window.MGP);
