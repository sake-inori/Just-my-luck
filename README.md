# JUST MY LUCK — 三人协作版（v5）

在电脑上用浏览器打开 index.html 即可运行（见下方“怎么玩”）；请保留同目录下的 `assets/` 文件夹，无需 API。也可在 VS Code 安装 Live Share 或 Live Server 后打开。

设计依据：`docs/GAME_DESIGN_v5.md`（以它为准）。早期设计：`docs/README-Game-Design.md`。

## 2026-12-15 更新记录

- **iPad 适配**：输入回答时，软键盘出现后输入区会移到键盘上方。快速连点 Next 或地图时限制双击放大，保留双指缩放。
- **Hand Cut**：手部特写移除米白底框，整只手缩放到对话框上方。沿用原图，在伤口处叠加轻微滴血动画。长按纱布时拦截 Safari 的图片保存菜单，保留按压计时。
- **校园地图**：在 iPad 和电脑上点击关卡选择弹窗外的灰色遮罩，即可关闭弹窗并回到地图。
- **Ankle Injury**：完成三处检查后，最后一条提示停留约 4 秒，再进入 Alert Coach Miller。点一次教练即可进入 911 通话互动，从六条相近的信息中勾选三条优先报告。勾选时保留滚动位置，答错可根据提示重选，答对后进入 Support the Ankle。
- **Monitor and Reassure Leo**：缩短了玩家与 Leo 的对白，点击 Leo 后保留约 7 秒阅读时间，再进入结尾。

## 2026-12-14 Demo 更新记录

**试玩入口与进度**
- Demo 默认开放 Classroom 的 Hot Water Burn、Hand Cut，以及 Gym 的 Ankle Injury。三个案例可按任意顺序试玩，独立记录完成状态、星级及 Badge；其他尚未开发地点仍锁定。
- 校园地图编号调整为 1 Classroom、2 Gym、3 Cafeteria；紫色为可用、绿色为已完成、灰色为未解锁。Classroom 两个案例均完成后显示完成状态。
- 首页及导航使用统一的急救箱 App Icon，配置 favicon、Apple touch icon 和 Web App Manifest。Back 与 Back to Town 采用同款深紫色及悬浮反馈。

**剧情、UI 与美术**
- Town Map 与三个案例的顶部导航统一全宽布局；剧情文字放大，Next 位于对话框右下角，Skip Intro 保留左侧。
- Classroom 和 Gym 的剧情场景使用重新生成的高清背景，Hands-on Practice 保留柔和的模糊背景，突出人物伤处与道具。
- SPLASH / SNIP / THUD 先弹出拟声词，再淡入剧情框；THUD 使用单张新宽屏插画，完整呈现 Leo、教练、玩家及队友，并显示两只鞋的接触。
- Hands-on Practice 使用奶油色单列 Board、较大字号及响应式布局；修正 Maya 头像显示范围。结算页改为同款奶油色面板及较粗边框，星星逐颗淡入、Badge 图片在右侧淡入，重玩也显示对应已获得 Badge（不重复颁发）。返回通过顶部 Back 进行。

**三个案例**
- Hot Water Burn：连续温度滑杆及明确 Cool Range；移除腕带列入 Checklist；缩短模拟冲水时间、减少中断；调整前臂与水龙头的视觉位置。完成后可直接进入 Hand Cut。
- Hand Cut：戴手套时只出现玩家的第一人称双手，戴好后淡出并显示 Jamie 受伤的手；手腕贴合 Frame 底部。观察界面与 Ankle Injury 统一为中央伤口近景、三处带标签的热区、描述弹窗及已观察状态。保留伤情判断、直接按压、清洁与覆盖；纱布、按压及创可贴使用单手手套动画。伤口护理道具包含 Petroleum Jelly + Cotton Swab、Hand Lotion、Sunscreen；去除 Toothpaste 和末尾 Quick Check。道具拖拽显示实际图片。
- Ankle Injury：Hands-on Practice 改为五步直接互动，取消清场小游戏、复选题、Submit 与单独的 911 问答。点击观察脚踝的 Swelling / Bruising / Foot Position，点击 Coach Miller 报告，分别拖放两条展开毛巾并切换支撑后腿部图，拖布到冷敷袋并长按完成包裹，再放置冷敷袋、查看和安抚 Leo，随后快速结算。

**新增素材与技术**
- 新增道具图、Leo 疑惑立绘、展开毛巾及支撑后腿部图、宽屏事故插画、高清课堂与体育馆背景，均保存在 `assets/`。旧木框插画保留为素材备份，当前结算不再使用。
- 主要实现文件：`game.js`（地图与解锁配置）、`case-engine.js` / `case-engine.css`（共用剧情、互动与 UI）、`case-burn.js` / `case-cut.js` / `case-ankle.js`（各案例流程）、`index.html`（入口和缓存版本）。
- 已检查 JavaScript 语法、Manifest JSON，并对重点交互状态执行逻辑测试。最新版本仍需完整浏览器端视觉、拖拽与 MacBook / iPad 实机回归测试；急救教学内容应由有资质的急救老师审核。

## v6 更新（2026-12-13，历史记录，部分流程已被 2026-12-14 Demo 更新取代）

具体内容（每句台词、每个小游戏步骤、每张图）在 Google Doc《JUST MY LUCK! v6 修改方案》里：https://docs.google.com/document/d/1lr9ziQ979mkWFTMYP5VhmfJtncEAexLPJM6aINtUmak/edit 。第二个标签页“v6 实现与美术交接”是实现情况和给美术组的图片清单。打不开的话找 Kaya 开权限。

**改了什么**
- 三个 School case 重做，改用同一套“剧情 + 小游戏”引擎 `case-engine.js`。台词和规则在 `case-burn.js`、`case-cut.js`、`case-ankle.js`，改台词不用碰逻辑。
- Hot Water Burn：Maya 被烫、Jamie 拿冰；选冰会定格并回到选择；玩家只解释一次；冲水 10 秒；冰蓝到红的温度条；用 `burn-forearm.png` 做伤处的发红、热气、水花动画。
- Hand Cut：只有小伤口，没有 911。戴手套、看伤口、按压止血、冲洗、选创可贴、快问快答。
- Ankle Injury：清场、问话观察、帮 Coach 组织 911 电话内容、毛巾固定、冰袋包毛巾、等救护车。
- 意外瞬间用 SPLASH! / SNIP! / THUD.，人物按情绪显示表情。解锁顺序：Burn → Cut → Ankle。
- 冷却时间按 Red Cross 写 5–20 分钟。

**还需要做的**
- 美术组：画表情立绘（35 张）和代码占位的图。清单、尺寸、文件名、现在用什么代替，都在 Doc 第二个标签页和 `docs/VISUAL_HANDOFF.md`。交图：PNG 放进 `assets/`，再把文件名加进 `case-engine.js` 顶部的 `ART_READY`，刷新就换上。网址加 `?art=1` 能看到还缺哪些表情图。
- 所有急救内容上线前请有资质的急救老师审核。

## 2026-12-10 更新记录

- **开场和选角**：换上河畔小镇封面和秋日校园庭院。标题、副标题和 Begin 同步淡入。点击 Begin 后，表单在原位出现，邮箱预填为 `player@example.com`，可自行修改。选中的透明角色立绘会轻轻悬浮，在同一页命名后进入小镇地图。
- **小镇地图**：用玩家自定义的名字显示欢迎语，下一行提示 “Click anywhere to explore the town”。地图和侧栏的 Neighborhood 均改为 Cafeteria。
- **Player Profile**：从右上角 Account 打开。档案展示当前目标、三段式 School 案例进度、案例所在地和解锁条件。支持恢复时显示 Resume Case，三个案例完成后显示 Review Notebook。角色更换、重开和退出放在 Settings。
- **School 案例**（已被上面的 v6 取代）：教室的 *The Last Paper Star* 改为热接触烧伤，食堂的 *Not on the Lunch Menu* 是热饮烫伤，体育馆的 *One More Point* 是疑似骨折。地图和档案共用解锁规则，三个案例各有独立的完成记录和 Notebook 条目。旧割伤条目保留在历史 Notebook。
- **结算和徽章**：结算页展示案例反馈、Notebook 条目和本次实际解锁的奖励或地点。新增四张独立徽章插画，分别对应 First Responder、Cool Under Pressure、Game Day Ready 和 School Day Complete。首次获得时播放盖章动效。重玩同一案例不会重复计数或发奖，刷新后可继续查看进度。
- **验收**：在浏览器模拟 MacBook 和 iPad 横竖屏，核对了档案标题、关闭和主操作按钮。逻辑测试覆盖了 0/3 到 3/3、地图锁定、继续存档、重复完成和刷新恢复。

## 版本
| 版本 | 在哪里 | 文件 |
| --- | --- | --- |
| v5（当前开发） | 仓库根目录 | `index.html` |
| v4 | `archive/v4/` | `Just_My_Luck_Prototype_v4.html` |
| v3 | `archive/v3/` | `Just_My_Luck_Prototype_v3.html` |

**在线直接玩（不用下载）：**
- v5：https://sake-inori.github.io/Just-my-luck/
- v4：https://sake-inori.github.io/Just-my-luck/archive/v4/Just_My_Luck_Prototype_v4.html
- v3：https://sake-inori.github.io/Just-my-luck/archive/v3/Just_My_Luck_Prototype_v3.html

这些链接由 GitHub Pages 从 `main` 分支自动发布，push 后约 1–2 分钟更新。第一次打开等 5–10 秒。

**下载到电脑玩：** GitHub 的代码页面只显示代码，点文件不会运行游戏。
1. 先把仓库下载到电脑：VS Code 里 Clone，或在 GitHub 点绿色 **Code → Download ZIP** 再解压。
2. 在电脑的文件夹里找到上表的文件，**右键 → 打开方式 → Chrome 或 Safari**（或者把文件拖进浏览器窗口）。直接双击如果打开的是代码编辑器，就用这个方法。
3. 点击 Begin，确认或修改邮箱，选择角色并输入名字，再从小镇地图进入学校。

存档只读，不要在存档里改代码。

## 分工与文件
- 内容负责人：`cases.js`。人物对白、节点、选项、后果、旁人误区、解释题、结局、care card、自由时段和章末检查都在这里。文件顶部有格式说明。
- 交互负责人：`game.js`。地图、v5 故事引擎（动词、拍、委托、警告与结局、检查点、句子拼接、手账）、存档。
- 视觉负责人：`styles.css`；页面骨架在 `index.html`。文件末尾 “v5 play screen” 一段只做了功能性布局，可以自由改样式，类名不要改。
- `assets/` 包含当前版本的封面、地图、场景图片和角色素材。

## 线索图片怎么替换（视觉组）
`cases.js` 里的 `CLUE_IMAGES` 列出全部图片 ID（例如 `IMG-C1-02`）。现在每张都是灰色占位框，下面显示 alt 文字。
做好图片后，把文件名填进对应的 `file`（图片放进 `assets/` 文件夹），占位框会自动换成图片。alt 文字要继续描述同样的线索。

## 当前试玩流程
从小镇地图进入 School，或在 Player Profile 的 Current Objective 直接开始下一项可玩的案例。Demo 初始开放 Classroom 的 Hot Water Burn、Hand Cut，以及 Gym 的 Ankle Injury，可自由选择；完成进度与 Badge 独立保存。已经完成的案例也可以从校园地图重玩。

## 规则（引擎已实现）
- LOOK / ASK / SAY / CHOOSE 不消耗拍；USE / ACCEPT / DELEGATE / CALL 消耗一拍，并需要再点一次 “Do it” 确认。
- 选项 `safety:"unsafe"`：第一次只警告；警告后同一问题仍未解决又再做一次 → bad ending。安全选项写了 `resolves` 才能清除这个问题。
- `safety:"unsuitable"`：只显示纠正对白，不影响结局。
- 出现过警告但最后完成 → recovered ending，并获得 Course Correct 贴纸；没有警告 → good ending。
- Bad ending 后可查看一条提示，再从最近的 `checkpoint` 节点重试。
- 委托（DELEGATE / ACCEPT 中的 `delegate`）在下一次行动后回报；同伴忙时会出现 “Wait a moment”。
- 带解释节点的案例 `type:"explain"`：玩家用卡片拼出 “I would ___ because I noticed ___”，可选自由输入；最多一次追问，然后显示 care principle。判定只看卡片 ID，不看英文关键词。
- 朋友记忆（`memory`）只在 good / recovered 结局后写入，用来切换后续对白；不影响护理判定。

## 反馈与 API
当前为离线预设反馈，没有 API key、网络模型或服务器账号。邮箱与游戏进度保存在当前浏览器中。

未来如接生成式 AI，应在后端保存 key。前端只发送当前节点、选项和必要解释。后端用审核过的该节点教学内容约束回答；临床正确性、紧急升级和游戏跳转由固定逻辑控制。出错时回退至预设反馈。不要让模型自由生成诊断或决定是否拨打 911。

## 学习记录与限制
行动、解释（首次与修改后）、重试记录只存在本浏览器 localStorage（键名 `just-my-luck-v5`）。现有案例反馈用于即时练习，未测量长期保持或真实急救表现。原型没有物理操作模拟、证书、云同步或多人游戏。

## Git
远程仓库：https://github.com/sake-inori/Just-my-luck（私有）。本文件夹已用 Git 管理。改动前先 `git pull`，改完 `git add -A && git commit -m "说明" && git push`。Live Share 不是版本备份。
