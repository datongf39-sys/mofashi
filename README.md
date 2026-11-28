# 魔法使入学计划

手机端优先、桌面自适应的原创可交互网页游戏原型。当前版本完成标题页、信封开场、录取通知书、开场视觉小说、主界面，以及公共区域与八学部地点（含教室）。暂不包含地图与数值系统。

直接双击 `index.html` 即可运行，不需要构建工具。

## 目录结构

```text
index.html                 页面骨架与脚本引用
css/
  tokens.css               颜色、字体、圆角、间距等设计变量
  base.css                 重置与基础排版
  layout.css               屏幕切换与通用布局
  components/              按钮、面板、弹窗、输入、提示等通用组件
  screens/                 标题、信封、通知书、主界面、视觉小说的专属样式
  features/                地点选择、角色资料、镜厅、通知等玩法样式
  responsive.css           平板、手机、矮屏的响应式覆盖
js/
  core/                    MGP 命名空间、状态、路由、场景、校园时间与行动
  data/                    公共区域、玩法数据、八学部地点数据
  screens/                 标题、信封、通知书、主界面的进入与渲染
  features/                地点选择器、行动栏、侧栏、功能面板、通知等
  vn/                      视觉小说脚本、视图与演出
  ui/                      DOM、图标、弹窗、提示等 UI 基础设施
assets/
  img/scene/               全部场景 webp（文件名即场景 key）
  img/scene/_raw/          生成原图，便于重新裁切或压缩
  img/preset/              镜厅预设形象
  img/ui/                  校徽、信封等界面图片
tools/
  cdp_check.js             无头 Edge 回归检查（手机 / 平板 / 桌面）
  make_scene_webp.py       场景原图批量转 webp
```

## 地点数据怎么改

- 一个学部一个文件：`js/data/faculty/<facultyId>.js`。
- 注册与层级：`js/data/faculty-locations.js`。在这里补 `scope`、`facultyId`、`parentId`、`roomIndex`、路径等字段。
- 统一查询入口是 `MGP.data.places`，不要再直接读 `MGP.data.areas`。
- 教学楼教室写在对应学部地点的 `rooms` 数组里；地点选择器会自动生成教室列表，每间教室都可直接进入。
- 新增场景图时，把 webp 放到 `assets/img/scene/`，文件名与数据里的 `scene` 字段一致；然后运行 `python tools/make_scene_webp.py` 可从 `_raw` 重新生成。

## 回归检查

```powershell
node tools/cdp_check.js
```

脚本会用独立的无头 Edge 配置打开本地页面，检查 316×870 手机、829×870 平板和 1280×800 桌面下的横向溢出、地点弹窗、教室列表、行动栏与控制台错误，并输出截图与 `tools/_shots/report.json`。它不会连接正在使用的 Edge 实例。

## 当前边界

- 无地图；地点通过“前往他处”的层级卡片进入。
- 数值、课程、NPC 日程等仍沿用现有玩法数据，本轮只扩展地点与场景。
- 八学部宿舍、食堂、图书馆与全部特色空间均使用各自专属场景图；公共区域仍使用公共场景图。
