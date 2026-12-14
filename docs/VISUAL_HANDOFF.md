# 美术交接清单：v6 三个 case（Hot Water Burn、Hand Cut、Ankle Injury）

分支：`v6-cases`。这份清单列出 v6 里还在用代码占位的所有图，写清楚现在用什么代替、需要画成什么样、尺寸和文件名。

## 素材交付状态（2026-12-13，main）

已核对 `assets/` 与 `case-engine.js` 的 `ART_READY`：以下 23 张新素材均已上传且已登记，无缺失文件。下方各表的占位说明保留为原始设计参考。

- **Hot Water Burn（6/6）：** `burn-accident.jpg`、`burn-forearm-wristband.png`、`burn-forearm-clean.png`、`burn-item-cotton.png`、`burn-item-adhesive-bandage.png`、`burn-item-elastic-wrap.png`。
- **Hand Cut（17/17，按本次确认范围）：** `cut-jamie-hand.png`、`cut-jamie-hand-clean.png`、`cut-closeup.png`、`cut-gauze-on-hand.png`、`cut-your-hands.png`、`cut-your-hands-gloved.png`、`cut-item-gloves.png`、`cut-item-gauze.png`、`cut-item-sanitizer.png`、`cut-item-tissue.png`、`cut-item-running-water.png`、`cut-item-alcohol-wipe.png`、`cut-item-bandage-small.png`、`cut-item-bandage-medium.png`、`cut-item-bandage-large.png`、`icon-sanitizer.png`、`icon-gauze.png`。
- **有意保留：** `cut-accident.jpg` 未上传、未登记，仍使用原有意外动画及背景。
- **核验范围：** 文件存在及 ART_READY 登记；尚未完成完整游戏试玩。未手动触发 Actions 部署。

核验版本：`7c4b2c6f0193d775c4448c7bf149c6b7aabe7430`。

## 怎么交图

1. 把 PNG 放进 `assets/`，文件名必须和下面完全一样。
2. 在 `case-engine.js` 顶部的 `ART_READY` 列表里加上这个文件名，例如 `"maya-rivera-pain.png",`。
3. 刷新游戏就会自动换上，不用改别的代码。
4. 在网址后面加 `?art=1`（例如 `index.html?art=1`），对话里每个还缺表情图的角色脚下会出现红色标签，写着缺哪个文件。

## 统一风格

- 和现有立绘、`burn-forearm.png`、`burn-sink-sprite.png` 一样的 3D 卡通渲染风格：柔和的棚拍光、圆润的造型、干净的材质。
- 除背景场景外都要透明背景 PNG。
- 伤口要看得出来但不吓人：不画骨头外露、不画大量血、不画血肉细节。目标用户是 9–12 年级学生。
- 同一张图的不同状态（比如手臂“戴腕带”和“没戴腕带”）必须同角度、同裁切、同大小，代码会直接叠在同一个位置。

## 一、表情立绘（共 35 张，另加 1 个新角色）

**规格：**480×720，透明背景，和现有立绘同一画布、同样的人物大小和脚底位置，只换表情和姿势。命名为原立绘文件名加 `-表情`。

**现在用什么代替：**原立绘加一个表情气泡（例如 ❗、？、痛的符号），再加一个动作动画（惊讶时跳一下、痛的时候抖一下并带红光、担心时缩一下、开心时弹一下）。表情图到位后，气泡和动画自动去掉。

| 角色 | 文件 | 表情说明 | 用在哪里 |
|---|---|---|---|
| 玩家 skate-tee | `skate-tee-surprised.png` | 睁大眼、张嘴、身体后仰 | 三个意外发生的瞬间 |
| | `skate-tee-worried.png` | 皱眉、嘴角往下、手握拳或捂嘴 | 意外前的提醒；失败画面 |
| | `skate-tee-focused.png` | 眼神坚定、身体前倾、像在指挥 | “Sink. Come on.”、“Don't move.” |
| | `skate-tee-happy.png` | 自然笑 | 开场聊天 |
| | `skate-tee-relieved.png` | 松口气、微笑、肩膀放松 | 完成画面 |
| | `skate-tee-calm.png` | 温和、安抚的表情，手掌向下 | 安抚 Leo |
| 玩家 varsity-jacket | `varsity-jacket-surprised.png` 等 6 张 | 同上 6 个表情 | 同上 |
| Maya | `maya-rivera-pain.png` | 咬牙、眯眼、用另一只手托着受伤的前臂 | Burn 受伤后 |
| | `maya-rivera-surprised.png` | 惊吓、后退 | 意外瞬间；Cut 看到血 |
| | `maya-rivera-worried.png` | 皱眉、紧张 | Burn 腕带变紧、想把水调热；Cut 纱布渗透 |
| | `maya-rivera-deadpan.png` | 面无表情、挑眉、双手抱胸 | 吐槽横幅歪了 |
| | `maya-rivera-curious.png` | 歪头、手里举着洗手液 | Cut 的问题 “Shouldn't we kill the germs first?” |
| | `maya-rivera-happy.png` | 笑 | Cut 结尾 “Rule three” |
| | `maya-rivera-relieved.png` | 放松、手臂贴着敷料 | Burn 完成画面 |
| Jamie | `jamie-chen-surprised.png` | 惊吓 | Burn 意外 |
| | `jamie-chen-curious.png` | 举起一杯冰、歪头 | Burn 的问题 “Wouldn't that cool it faster?” |
| | `jamie-chen-worried.png` | 着急、递冰块 | Burn 选 A、“What do I do?” |
| | `jamie-chen-pain.png` | 捂着手、皱眉 | Cut 受伤后 |
| | `jamie-chen-sheepish.png` | 不好意思、挠头 | “I'm basically a pro.”、结尾 “Fair.” |
| | `jamie-chen-happy.png` | 开心比耶 | 开场 |
| Leo | `leo-brooks-pain.png` | 坐在地上、抱着小腿、咬牙 | Ankle 受伤后 |
| | `leo-brooks-stubborn.png` | 逞强、摆手、“没事” | “I'll walk it off.” |
| | `leo-brooks-scared.png` | 害怕、眼睛睁大 | “Broken? Like, actually broken?” |
| | `leo-brooks-surprised.png` | 惊吓 | 意外瞬间 |
| | `leo-brooks-happy.png` | 自信、抱着球 | 开场 |
| | `leo-brooks-relieved.png` | 松口气 | 完成画面 |
| Coach Miller | `coach-miller-alert.png` | 警觉、举手示意大家停 | 意外、打 911、失败画面 |
| | `coach-miller-proud.png` | 点头、竖大拇指 | 完成画面 |
| Ms. Bennett | `ms-bennett-concerned.png` | 担心、快步走来 | Burn 和 Cut 的失败画面 |
| | `ms-bennett-proud.png` | 欣慰 | Burn 最后听汇报 |
| 新角色：队友 | `teammate.png`（以及 `teammate-worried.png`） | 篮球队友，运动服，着急想帮忙 | Ankle 事件 “Let's just carry him to the locker room!” |

**最急的 12 张：**`maya-rivera-pain`、`maya-rivera-surprised`、`maya-rivera-worried`、`jamie-chen-surprised`、`jamie-chen-curious`、`jamie-chen-pain`、`leo-brooks-pain`、`leo-brooks-stubborn`，以及两个玩家各自的 `-surprised` 和 `-worried`。

## 二、Hot Water Burn

| 文件 | 规格 | 现在用什么代替 | 需要画成什么样 |
|---|---|---|---|
| `burn-forearm-wristband.png` | 520×229，透明 | 把 `burn-wristband.png` 缩小、旋转后叠在 `burn-forearm.png` 的手腕上，看起来像贴上去的（交图后：解开腕带前用这张，解开后换回 `burn-forearm.png`） | 和 `burn-forearm.png` 完全同角度、同裁切，只是在手腕上戴着 Maya 的青绿色腕带（金色搭扣朝上），腕带离烫伤处大约两指宽，戴得略紧 |
| `burn-forearm-clean.png`（可选） | 520×229，透明 | 原图里的红斑一直在，代码只在上面叠一层会变淡的红光 | 同一只手臂但没有红斑。有了它，代码可以让红斑真正从深红褪到浅粉 |
| `burn-item-cotton.png` | 约 520×414，透明 | 代码画的三个白色圆圈 | 一小堆棉球，和 `burn-dressing.png` 同风格同角度 |
| `burn-item-adhesive-bandage.png` | 同上 | 代码画的肉色胶条 | 一片普通创可贴（有胶面的那种） |
| `burn-item-elastic-wrap.png` | 同上 | 代码画的米色方块 | 一卷弹力绷带，尾端松开一点 |
| `burn-accident.jpg`（可选） | 1536×1024 | 教室背景 + “SPLASH!” 大字 + 画面震动 + 红色暗角（交图后作为意外那一句的背景） | 意外瞬间：Maya 一手提水壶一手去扶掉下来的横幅，热水溅到前臂；Jamie 在旁边拿着冰杯吓一跳；玩家伸手。动态感强，但没有伤口特写 |

**已经用代码做出来、不需要画的：**冲水时的水花、伤处上方的热气、伤处的红光跳动和变淡、温度条（冰蓝到红的渐变）、水流颜色随温度变化、按住水龙头的进度圈。

## 三、Hand Cut

| 文件 | 规格 | 现在用什么代替 | 需要画成什么样 |
|---|---|---|---|
| `cut-jamie-hand.png` | 600×680，透明 | 代码画的简笔手掌 | Jamie 的左手，手掌朝向画面，手指朝上，手腕下方露出珊瑚色外套袖口和米色帽衫袖口。小拇指一侧的手掌边缘有一道短而浅的切口（约一个指甲长），边缘合拢，有一点血。伤口位置大约在图宽 32%、图高 63% 处（代码的纱布、血滴、创可贴都对准这个点） |
| `cut-jamie-hand-clean.png`（可选） | 同上 | 冲洗后代码把红色缩小 | 同一只手，冲洗过，伤口干净、不流血 |
| `cut-closeup.png` | 400×400，透明，圆形构图 | 代码画的圆形放大镜画面 | 伤口的放大特写：短、浅、边缘合拢、慢慢渗出一小滴血。玩家要在图上找三个线索：大小、出血方式、边缘 |
| `cut-gauze-on-hand.png` | 160×160，透明 | 代码画的白色方格纱布 | 俯视的一块方形无菌纱布。血渗透的红色由代码叠加，所以纱布本身要干净 |
| `cut-your-hands.png` | 240×140，透明 | 代码画的两只肉色简笔手 | 玩家的两只手，手背朝上，并排 |
| `cut-your-hands-gloved.png` | 同上 | 代码画的两只蓝色手 | 同角度，戴着蓝色一次性丁腈手套 |
| `cut-item-gloves.png` | 240×240，透明 | 代码画的蓝色手套 | 一副叠在一起的蓝色丁腈手套 |
| `cut-item-gauze.png` | 同上 | 代码画的白色方块 | 独立包装的无菌纱布块（可以半撕开） |
| `cut-item-sanitizer.png` | 同上 | 代码画的按压瓶 | 学校常见的免洗洗手液按压瓶 |
| `cut-item-tissue.png` | 同上 | 代码画的纸巾盒 | 抽纸盒，上面露出一张纸巾 |
| `cut-item-running-water.png` | 同上 | 代码画的水龙头图标 | 水龙头流出清水的小图标 |
| `cut-item-alcohol-wipe.png` | 同上 | 代码画的铝箔小包 | 酒精棉片铝箔包装，上面写 ALCOHOL |
| `cut-item-bandage-small.png` | 同上 | 代码画的短胶条 | 小号布质创可贴 |
| `cut-item-bandage-medium.png` | 同上 | 代码画的中号胶条 | 中号布质创可贴（正确答案，长度刚好盖住伤口） |
| `cut-item-bandage-large.png` | 同上 | 代码画的大方块 | 大号方形创可贴 |
| `icon-sanitizer.png`、`icon-gauze.png` | 120×120，透明 | 代码画的小图标 | A/B 选项旁边的小图，风格参考 `burn-choice-props.png` |
| `cut-accident.jpg`（可选） | 1536×1024 | 教室背景 + “SNIP!” 大字 | Jamie 用美工刀切纸板字母，刀滑了一下，他缩手；Maya 和玩家吓一跳。只表现动作，不画伤口 |

**已经用代码做出来的：**血滴动画（按压时变少）、按住纱布时的手指和进度圈、纱布渗透变红、冲水水流、放大镜线索点、快问快答倒计时条。

## 四、Ankle Injury

| 文件 | 规格 | 现在用什么代替 | 需要画成什么样 |
|---|---|---|---|
| `ankle-leo-leg.png` | 840×360，透明 | 代码画的简笔小腿和橙色球鞋 | Leo 的右小腿平放在体育馆木地板上，侧上方视角：左边是深蓝色篮球短裤，深棕色皮肤，白色袜子带橙色条纹，橙色球鞋。脚踝向外歪、明显肿起来、有一点青紫。不画骨头、不画血。脚踝中心大约在图宽 64%、图高 53% 处（毛巾、冰袋都对准这里） |
| `ankle-leo-sitting.png`（可选） | 480×720，透明 | 小游戏左上角用 Leo 原立绘裁出的圆形头像（交图后替换成坐姿全身） | Leo 坐在地上、双手扶着大腿、表情痛苦，用在小游戏画面里 |
| `ankle-basketball.png` | 160×160，透明 | 代码画的篮球 | 一颗篮球，滚动时代码会旋转它 |
| `ankle-classmate-1.png`、`ankle-classmate-2.png` | 300×560，透明 | 代码画的两个蓝色和紫色剪影 | 两个围观的同学，穿体育课衣服，好奇地往前凑 |
| `ankle-item-rolled-towel.png` | 240×240，透明 | 代码画的蓝色卷筒 | 卷起来的浅蓝色毛巾 |
| `ankle-item-thin-towel.png` | 同上 | 代码画的白色长方形 | 平铺折好的白色薄毛巾 |
| `ankle-item-ice-pack.png` | 同上 | 代码画的蓝色冰袋 | 蓝色凝胶冰袋，表面有霜 |
| `ankle-item-wrapped-cold-pack.png` | 同上 | 代码画的白色包裹 | 包在白色薄毛巾里的冰袋，边上露出一点蓝色 |
| `ankle-card-straighten.png`、`ankle-card-lift.png` | 同上 | 代码画的红色箭头 | 两张“错误动作”卡：双手把脚踝扳直；双手把脚抬起来。风格要看得出是动作，不是物品 |
| `icon-walk-it-off.png`、`icon-stay-still.png` | 120×120，透明 | 代码画的小人图标 | A/B 选项小图：一瘸一拐地走；坐着、手掌示意“停” |
| `ankle-accident.jpg`（可选） | 1536×1024 | 体育馆背景 + “THUD.” 大字 | 意外瞬间：Leo 抢篮板落地踩到别人的脚，脚踝往外翻；Coach 和玩家转头看。只表现动作，不画伤口特写 |
| `ankle-ems.png`（可选） | 1536×1024 | 完成画面用体育馆背景 | 结尾：两位急救人员提着装备走进体育馆，Coach 在旁边招手 |

**已经用代码做出来的：**篮球滚动和点击停下、同学被请开、肿胀加深、毛巾和冰袋放上去的弹出动画、救护车倒计时。

## 五、已经有、直接在用的图

`burn-forearm.png`、`burn-sink-sprite.png`、`burn-wristband.png`、`burn-dressing.png`、`burn-choice-props.png`、`scene-classroom.jpg`、`scene-gym.jpg`、六个人物立绘、两个玩家立绘。
