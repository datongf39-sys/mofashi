/* 公共区域可触发的短篇剧情（视觉小说） */
(function (MGP) {
  'use strict';

  MGP.data.encounters = {
    'avenue-senior': {
      title: '银叶下的偶遇',
      scene: 'avenue',
      nodes: [
        { type: 'say', speaker: '旁白', text: '银叶的影子在石路上缓缓移。有人从身后叫住你。' },
        { type: 'say', speaker: '陌生学姐', text: '前面那位——今年新入学的吧？' },
        {
          type: 'choice',
          prompt: '你转过身。',
          options: [
            { label: '点头承认', goto: 'a-yes' },
            { label: '反问她是怎么看出来的', goto: 'a-guess' }
          ]
        },
        { id: 'a-yes', type: 'say', speaker: '陌生学姐', text: '一看就是。新生都走这条道，走到一半就开始四处看。', next: 'converge' },
        { id: 'a-guess', type: 'say', speaker: '陌生学姐', text: '猜的。你的袍子还是新的，袖口连褶子都没有。', next: 'converge' },
        { id: 'converge', type: 'say', speaker: '陌生学姐', text: '学院很大。先记住两条路：一条通向广场，一条通回门口。迷路了，就顺着银叶走。' },
        { type: 'say', speaker: '旁白', text: '她抬手一指，叶影正好落在路中央。' },
        {
          type: 'choice',
          prompt: '要说点什么？',
          options: [
            { label: '道一声谢', goto: 'b-thanks' },
            { label: '问她叫什么名字', goto: 'b-name' }
          ]
        },
        { id: 'b-thanks', type: 'say', speaker: '陌生学姐', text: '去吧。开学日别迟到。', next: 'end-line' },
        { id: 'b-name', type: 'say', speaker: '陌生学姐', text: '下次遇见再说。', next: 'end-line' },
        { id: 'end-line', type: 'say', speaker: '旁白', text: '她摆摆手，走进树影里。风把叶子翻过来，露出一片很亮的银。' },
        { type: 'end' }
      ]
    },

    'plaza-notice': {
      title: '公告栏前',
      scene: 'plaza',
      nodes: [
        { type: 'say', speaker: '旁白', text: '公告栏前贴满了纸，边角被风掀起，又贴回去。' },
        {
          type: 'choice',
          prompt: '先看哪一张？',
          options: [
            { label: '社团招新的手绘海报', goto: 'club' },
            { label: '学院通知', goto: 'notice' },
            { label: '转身走开', goto: 'leave' }
          ]
        },
        { id: 'club', type: 'say', speaker: '旁白', text: '招新的纸上画着各自的手绘徽记，墨迹还很新。你在角落悄悄记下一个名字。', next: 'tail' },
        { id: 'notice', type: 'say', speaker: '旁白', text: '通知写得很规矩，落款处盖着小小的校徽。你读了两遍，记住了集会的时间，又忘了。', next: 'tail' },
        { id: 'leave', type: 'say', speaker: '旁白', text: '风把一张纸吹得贴在栏杆上，又松开。你听见纸角轻轻拍了两下。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '广场上的影子又长了一寸。该往前走了。' },
        { type: 'end' }
      ]
    },

    'garden-rest': {
      title: '凉亭里的片刻',
      scene: 'garden',
      nodes: [
        { type: 'say', speaker: '旁白', text: '凉亭里没有人。石凳还留着一点太阳的温度。' },
        {
          type: 'choice',
          prompt: '怎么歇？',
          options: [
            { label: '坐下，靠着栏杆', goto: 'sit' },
            { label: '站着听一会儿水声', goto: 'stand' }
          ]
        },
        { id: 'sit', type: 'say', speaker: '旁白', text: '栏杆有些凉。湖面把晚霞揉成一片一片，风一吹就散开。', next: 'tail' },
        { id: 'stand', type: 'say', speaker: '旁白', text: '水声很浅，像有人在很远的地方翻动绸子。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '远处有人在练习什么，光一闪就灭了。你没有看清。' },
        { type: 'end' }
      ]
    },

    'field-run': {
      title: '落星操场的风',
      scene: 'field',
      nodes: [
        { type: 'say', speaker: '旁白', text: '跑道空着。第一圈，你只听见自己的呼吸。' },
        {
          type: 'choice',
          prompt: '还要再跑吗？',
          options: [
            { label: '再跑一圈', goto: 'more' },
            { label: '停下来，走一走', goto: 'stop' }
          ]
        },
        { id: 'more', type: 'say', speaker: '旁白', text: '第二圈的风比第一圈凉。你数着脚下的白线，忽然不想停。', next: 'tail' },
        { id: 'stop', type: 'say', speaker: '旁白', text: '你扶着膝盖喘气。看台上的影子已经挪到另一边。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '草叶上还留着太阳的味道。远处传来一声哨响，又安静了。' },
        { type: 'end' }
      ]
    },

    'corridor-walk': {
      title: '迷径花廊',
      scene: 'corridor',
      nodes: [
        { type: 'say', speaker: '旁白', text: '花廊里的光变了。刚才还是粉色，走过一根柱子，就成了浅金。' },
        {
          type: 'choice',
          prompt: '往哪儿走？',
          options: [
            { label: '顺着光继续走', goto: 'on' },
            { label: '回头看看来时的路', goto: 'back' }
          ]
        },
        { id: 'on', type: 'say', speaker: '旁白', text: '尽头没有门，只有另一段花廊。你忽然明白这里为什么叫迷径。', next: 'tail' },
        { id: 'back', type: 'say', speaker: '旁白', text: '来时的路也变了样子。你笑了一声，索性顺着光走。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '藤蔓从头顶垂下来，擦过发梢。前面又亮起一小片暖色。' },
        { type: 'end' }
      ]
    },

    'bath-rest': {
      title: '矿石浴场',
      scene: 'bath',
      nodes: [
        { type: 'say', speaker: '旁白', text: '石池边放着叠好的布巾。热气一层层往上，把声音都泡软了。' },
        {
          type: 'choice',
          prompt: '怎么歇？',
          options: [
            { label: '坐下歇一会儿', goto: 'sit' },
            { label: '只把手浸进水里', goto: 'hand' }
          ]
        },
        { id: 'sit', type: 'say', speaker: '旁白', text: '你靠着石壁，听见水声在石头里回响。疲惫像被谁轻轻拿走了。', next: 'tail' },
        { id: 'hand', type: 'say', speaker: '旁白', text: '水很热。指尖麻了一下，随后是说不出的松快。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '远处的雪顶慢慢隐进雾里。灯一盏一盏亮起来。' },
        { type: 'end' }
      ]
    },

    'library-book': {
      title: '星见书坊',
      scene: 'library',
      nodes: [
        { type: 'say', speaker: '旁白', text: '书架深处有一本没有编号的旧书，书脊被翻得起了毛。' },
        {
          type: 'choice',
          prompt: '要抽出来吗？',
          options: [
            { label: '翻开看看', goto: 'open' },
            { label: '放回去，另取一本', goto: 'other' }
          ]
        },
        { id: 'open', type: 'say', speaker: '旁白', text: '里面夹着一张借书卡，最近的日期已经褪色。你把它合上，放回原处。', next: 'tail' },
        { id: 'other', type: 'say', speaker: '旁白', text: '旁边是一本通识史。你读了半页，又把两本书都摆正。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '穹顶的星图在灯下亮了一小块。有人在咖啡角轻轻放下杯子。' },
        { type: 'end' }
      ]
    },

    'hall-ask': {
      title: '柜台前的问答',
      scene: 'hall',
      nodes: [
        { type: 'say', speaker: '旁白', text: '柜台后的人抬起头，笔尖停在半空。' },
        { type: 'say', speaker: '柜台', text: '入学登记？名字写在右上角，别写出格。' },
        {
          type: 'choice',
          prompt: '想问点什么？',
          options: [
            { label: '课程要什么时候选', goto: 'course' },
            { label: '学生住在哪一边', goto: 'room' }
          ]
        },
        { id: 'course', type: 'say', speaker: '柜台', text: '课表会在开学后贴出来。先别急着选，第一周只是认路。', next: 'tail' },
        { id: 'room', type: 'say', speaker: '柜台', text: '沿银叶大道往北，看到第二盏灯就拐。别走反。', next: 'tail' },
        { id: 'tail', type: 'say', speaker: '旁白', text: '她把一枚铜铃往你这边推了推，又收回去。铃没有响。' },
        { type: 'end' }
      ]
    }
  };
})(window.MGP);
