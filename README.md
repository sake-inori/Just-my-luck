# JUST MY LUCK — 三人协作版（v5）

在电脑上用浏览器打开 index.html 即可运行（见下方“怎么玩”）；请保留同目录下的 `assets/` 文件夹，无需 API。也可在 VS Code 安装 Live Share 或 Live Server 后打开。

设计依据：`docs/GAME_DESIGN_v5.md`（以它为准）。早期设计：`docs/README-Game-Design.md`。

## v6 更新（2026-12-13，已合并到 main）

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
从小镇地图进入 School，或在 Player Profile 的 Current Objective 直接开始下一项可玩的案例。新存档依次开放教室热接触烧伤、食堂热饮烫伤、体育馆疑似骨折；三个案例完成后可回看 Notebook。已完成的案例也可以从校园地图重玩。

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
