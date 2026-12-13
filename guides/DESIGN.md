---
name: 湖光来信
description: 可嵌入网站的三维骑行明信片
colors:
  ink: "#113c3d"
  paper: "#fff9ea"
  gold: "#ffdc90"
  sunrise: "#bf481d"
  paper-hover: "#ebe2cc"
  ink-hover: "#245354"
  pressed: "#a33515"
  error: "#772e19"
  sky: "#b0dee4"
typography:
  body:
    fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "15px"
    lineHeight: 1.5
  status:
    fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "14px"
    lineHeight: 1.5
  label:
    fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.075em"
  selected:
    fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "14px"
    fontWeight: 650
    lineHeight: 1.5
    letterSpacing: "0.075em"
rounded:
  panel: "6px"
  button: "5px"
  underline: "1px"
spacing:
  rim: "clamp(12px, 2.15vmin, 28px)"
  target: "44px"
  compact-rim: "10px"
  compact-target: "40px"
  small-rim: "7px"
  small-target: "36px"
components:
  wordmark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    height: "{spacing.target}"
    padding: "0 13px"
  tools:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  tool-button:
    size: "{spacing.target}"
    rounded: "{rounded.button}"
    padding: "0"
  tool-button-hover:
    backgroundColor: "{colors.paper-hover}"
  views:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.panel}"
    padding: "2px 4px"
  view-hover:
    backgroundColor: "{colors.ink-hover}"
  view-selected:
    textColor: "{colors.gold}"
    typography: "{typography.selected}"
  status:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.status}"
    rounded: "{rounded.panel}"
    padding: "8px 16px"
  status-error:
    backgroundColor: "{colors.error}"
  retry:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "{spacing.target}"
---

# 湖光来信 · 晴岚视觉规范

[项目首页](../README.md)　/　[创作手记](https://pomoai-ai.github.io/lake-letters/letters.html)　/　[制作手册](制作手册.md)

## 人物和光线

以骑行原画的橘发、向日葵、珠白褶领、巧克力色束腰和湖绿色车架建立配色。橙色和蓝色分别落在前后座，远景的青绿湖面衬出两个人的轮廓。

用[正面](../docs/images/head.webp)和[侧面](../docs/images/side.webp)两个机位校准同一表情。先固定 887 × 887 的裁框和发顶弧线，再对照瞳心、下睑、鼻尖和唇颏。侧脸的鼻尖高度与眼下的留白同时控制，合嘴时收回下颌。转过四分之一圈后仍要看得见鬓发，眼角上方留出细睫毛的空间。

俯视时额角、面颊到下颌要有厚度和连续的弧度。保留已确认的鼻唇侧影，允许正面五官偏离平面原画以保证转面自然。两人各以完整头发和素头绕一周，并复核仰视和俯视。主角坐姿修长，肩部放松，手掌与握把对齐。正面、朝左和朝右共用同一个头部。微笑时嘴角沿面部曲线收进，抿嘴时仍保留浅弧。眼睑、睫毛、眉弓、面颊和鼻尖由网格定义。皮肤的渐变固定在脸部坐标中，脸颊不接收块状的实时阴影。眼神以道路为参照，前方弯道、花圃和湖面决定她何时转头。相机可自由转动。

发丝沿卷发的曲线生长。大卷确定体积，尖端的细发和间断亮纹随同一个风场变化。鬓发回到耳侧，尽量保持鼻尖、嘴角和耳坠之间的留白。长发在后座上方随重力和侧风起伏。正后方可形成遮挡，从正上方和侧后方复核发梢与饭碗、筷子、头箍的间距。后座蓝发、鲸鳍、发箍和鲸尾保持独立轮廓，举碗时手腕随车身倾斜补偿碗口的方向。

蓝发沿发根、弧面和转折处分层。额发从深靛色逐渐过渡到蓝紫，转向光源时出现间隔不等的小片高光。鬓发沿外眼角拐弯，内层留出眼白，外层在脸颊边收尖。卷发沿每一绺的截面落丝，几根细丝可以暂时脱离母束。橙发强调逆光和飘动，副卷经过主体表面时逐渐变细。检查整束发卷，也要在刘海、抽出的细丝和卷梢分别近看两侧。以网页转面和骑行中同一时刻的实拍为准。

前座白衫的受光面用接近中性的高光，灰粉色只留在泡袖根部、胸前褶皱和花边里。裙身从腰线展开，保留七道主褶。双股金边沿下摆收口，雏菊和枝叶放在裙片外侧。深棕衬边把橘色面料和白裙撑分开。后座用靛蓝、海水蓝与白色形成呼应，白围裙、饭碗和尾鳍上的鲸纹各自有独立的轮廓。

## 取景

- 横屏侧前方跟拍，车轮完整入画，长发伸向画面左边，车篮、白帆和小镇落在右边。竖屏从斜前方跟拍，将两人和前后轮收进窄画幅。
- 迎面车头镜头让两张脸错开。面部特写跟随颈部的微小起伏，鼻尖和眼睛处在清晰的焦平面附近。
- 定妆镜头锁定动作时刻，沿头部局部轴取景。大小姐取第 3.14 秒，大肥鱼取第 2.29 秒。对照人物轮廓时保留相同画幅和倍率。
- 湖面用几何起伏、细波法线、镜像倒影、岸边折射色和船尾波纹表现远近。建筑和岸边拱廊采用米制尺度。山脊以上用全景绘画延展天空。

- 东湾的雾沿水边与路肩分团。每一团有独立的厚度、走向和明暗，团与团之间留出能辨认道路、白帆与山色的空隙。镜头穿过雾边时看近处的车把和远处的水面是否先后变清。
- 一圈六分钟。夏天的蓝绿湖水衔接橙红与金色山林，秋雨驶过拱廊，西林转成雪景。春日嫩绿与粉白樱花交错，开阔水域逐渐恢复夏色。换季时调整山色、湖面、岸边和路面，日漫角色保持原有发色与服装颜色。
- 东湾的低雾沿水面堆积，北岸的雨线和水圈共用落点，西林在树冠、花圃和路面上分配积雪。景物随位置进入不同区域，避免切换时相机里突然跳色。独立人车不受气候影响。

## 控件和排版

墨绿色衬底和象牙白字对应车架和衬衫，金色标记正在播放的镜头和进度。四字字标为内嵌 SVG，按钮使用系统中文黑体。图标使用圆头细线，保留按钮的可访问名称、方向键操作和焦点轮廓。

左上放字标，右上放缩放、复位、全屏和隐藏工具。底部显示播放键、九个镜头和进度条。工具旁边放四季路段入口，选择独立人车后换为定妆和细节菜单。窄屏缩写镜头名，在 409 像素以内排成两行。加载期保留实机封面，资源错误时给出文件名、原因和「重试」。

[创作手记](https://pomoai-ai.github.io/lake-letters/letters.html) 以作者的原话摘录为主，AI 的说明单独折叠。配图使用三维成品定帧，点击可以放大。查看某个修改点时，可从手记跳到对应的三维镜头。

## 修改入口

`source/portrait.py` 与 `web/eyes.js` 共用眼睑、瞳孔、嘴角的局部坐标。调整尺寸时同步检查这两处。`source/fringe.py` 定义刘海和鬓发，`source/wind.py` 定义卷发、飘带、向日葵，`source/groom.py` 负责发束和实体细丝，`web/tresses.js` 和 `web/hair.js` 负责附加发丝的曲线、随风变形和远近切换。`source/passenger.py`、`source/indigo.py` 和 `web/indigo.js` 分别定义大肥鱼的脸部、蓝发模型和着色。衣服使用 `source/wardrobe.py` 和 `web/fabric.js`。`web/weather.js` 和 `web/water.js` 分别负责雨雪和水面。`web/mist.js` 给出空间雾团和漂浮光点，`web/lens.js` 按场景深度截断入雾距离。`web/expression.js` 统一管理两人的表情、转头、风吹和抬臂。`web/viewer.js` 负责常用镜头，`web/studio.js` 负责定妆，`web/shots.json` 保存反馈截图的复现机位。

## 六向取景

在「独立人车」里选两人的六向机位。头部局部坐标中，第一轴向前，第二轴向角色自身左侧，第三轴向上。正交相机锁定在头壳包围盒中心，前、后、左、右的上方始终为颅顶。正上方的鼻尖朝下，正下方的鼻尖朝上。指针拖动时解除方向高亮，点选方向时回到同一表情和固定倍率。

分别看[大小姐六向](https://pomoai-ai.github.io/lake-letters/ride/?pose=claude-axes)和[大肥鱼六向](https://pomoai-ai.github.io/lake-letters/ride/?pose=ds-axes)。网页把完整发型、带五官素头、单材质头壳与发梢全长分为四层。灰模和素头均用 352 毫米方幅，带发近景为 580 毫米。展示发梢全长时，大小姐取 3550 毫米，大肥鱼取 1020 毫米。每一组的六幅图共用中心、表情、取景尺度与头部网格，保留反向投影中自然遮挡的发束。

调整面部形状时，先在[头壳工程](制作手册.md#六向核对与头壳)中逐圈检查面颊到后脑的连接。再从正面和侧面核对眼睑、鼻尖、嘴角和下巴，最后回到骑行动作观察神态和发束方向。

## 画面与来源

- 角色造型参考了 Claude 和 DeepSeek 的拟人创作，以及创作过程中使用的骑行插画与定妆图。两人的网格、衣装、车和场景由 [Blender 脚本](../source/) 生成。远处的山脊和天空使用 [AI 辅助绘制的环景](../assets/alps.webp)。
- 首页、手记和 README 的插图来自浏览器实际渲染。站点图片显示的是当前成品，手记中的修改意见有些针对早期造型。
- 宣传片的 24 个镜头用同一套网页场景渲染。配乐由 Lyria 辅助生成，鲸鲸声采用 Gemini 合成配音。车铃、链条、雨点、风声和邮戳声分别合成，再按镜头与骑行动作混音。
- [播放器](../docs/ride/viewer.js) 的文件头保留了 Three.js 与 meshoptimizer 的许可文本。[解码脚本](../docs/ride/shore.js) 保留了 zstddec 和 Zstandard 的许可文本。
