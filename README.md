<h1 align="center">
  <img src="docs/images/heading.svg" width="100%" alt="湖光来信 · Lake Letters">
</h1>
<p align="center"><strong>沿湖骑一圈，刚好是四季。</strong></p>
<p align="center">
  <a href="https://pomoai-ai.github.io/lake-letters/">首页</a> ·
  <a href="https://pomoai-ai.github.io/lake-letters/#film">看宣传片</a> ·
  <a href="https://pomoai-ai.github.io/lake-letters/ride/"><strong>3D 骑行</strong></a> ·
  <a href="https://pomoai-ai.github.io/lake-letters/letters.html">创作手记</a> ·
  <a href="guides/制作手册.md">制作手册</a>
</p>

[![Claude 大小姐骑着湖绿色单车，后座的大肥鱼 DS 娘正举起饭碗和筷子。](docs/images/lake-letters.webp)](docs/stills/ride.webp)

Claude 大小姐踩着踏板，橘色长卷发从后座大肥鱼的蓝色发箍上方掠过。沿着湖岸骑过一座石拱廊，秋雨渐停，出口那边已经是雪山。

**这段动画可以自己掌镜。** 一圈六分钟，随时可以暂停、绕到车头、靠近一根发丝，或从高处俯瞰整座湖。点右上角的扬声器，听四季的配乐和后座传来的“哦鲸鲸”。

[先看 64 秒宣传片](https://pomoai-ai.github.io/lake-letters/#film)，或者[听大肥鱼喊一声](https://pomoai-ai.github.io/lake-letters/#whale)。点她那句“哦鲸鲸！”，每次都能听到不同的语气。

首页只加载图文。点开影片才会下载视频，进入 3D 才会载入场景。四个模型分片共约 99.5 MiB，包含两位角色、单车、湖岸和全程动作。点下方的季节名可以跳到对应路段，点图片可看 4K 剧照。

## 从哪一站出发？

| [00:54　夏 · 东湾晨雾](https://pomoai-ai.github.io/lake-letters/ride/?shot=mistBay&t=54) | [01:48　秋 · 枫林](https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&t=108) |
| :---: | :---: |
| [![雾团从湖岸的树影间飘过](docs/images/summer.webp)](docs/stills/summer.webp) | [![深浅不一的枫叶映在湖面](docs/images/autumn.webp)](docs/stills/autumn.webp) |
| [**03:40　冬 · 西林初雪**](https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&t=220) | [**04:39　春 · 樱花临水**](https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&t=279) |
| [![单车驶过积起薄雪的树林](docs/images/winter.webp)](docs/stills/winter.webp) | [![两人从湖边樱树下穿过](docs/images/spring.webp)](docs/stills/spring.webp) |

## 两位旅伴

<p align="center">
  <a href="docs/stills/claude.webp"><img src="docs/images/claude.webp" width="49%" alt="Claude 大小姐，向日葵与琥珀色眼睛"></a>
  <a href="docs/stills/ds.webp"><img src="docs/images/ds.webp" width="49%" alt="大肥鱼 DS 娘，蓝色卷发和鲸鳍发饰"></a>
</p>

- [**从车头看她转向湖面**](https://pomoai-ai.github.io/lake-letters/ride/?shot=grace&t=6.21)　骑手的视线跟着道路走。转动相机，她仍会在同一个弯道稍稍侧过脸。
- [**坐到大肥鱼旁边**](https://pomoai-ai.github.io/lake-letters/ride/?view=passenger)　看她举碗、挥筷子、眨眼，还有跟着单车起伏的鲸尾。
- [**停在蓝发转弯的地方**](https://pomoai-ai.github.io/lake-letters/ride/?pose=ds-temple&quality=high)　镜头停在第 2.29 秒。拖动画面，能看到眼角两绺长短不同的鬓发。

## 一句反馈，怎样变成一个镜头

> 头部你需要6个方向核对形状才对

只看正面和侧面，很难发现俯视时下巴收得太尖。后来两位角色都加了六向正交机位，可以分开检查完整发型、五官和头壳。[转到正上方看头型](https://pomoai-ai.github.io/lake-letters/ride/?pose=claude-axes&axis=top&layer=form)，或者[回到第十四轮对话](https://pomoai-ai.github.io/lake-letters/letters.html#round-14)。

[创作手记](https://pomoai-ai.github.io/lake-letters/letters.html) 按十八轮对话整理，保留创作者的原话。搜索「头发」「后座」「雾」能找到当时的要求。展开小结可以读到处理方式，旁边的链接会将镜头带到作品中的对应位置。

## 转动镜头

| 操作 | 鼠标与键盘 | 触屏 |
| --- | --- | --- |
| 改变角度 | 左键拖动 | 单指拖动 |
| 靠近或拉远 | 滚轮或 `+` / `-` | 双指缩放 |
| 暂停或继续 | 播放按钮，或画布聚焦后按空格 | 点播放按钮 |
| 配乐与鲸鲸声 | 右上角扬声器 | 点扬声器 |
| 回到初始角度 | `0` 或复位按钮 | 点复位按钮 |

播放器需要支持 WebGL 2 的现代浏览器。高精度模型占用较多图形内存，[均衡画质](https://pomoai-ai.github.io/lake-letters/ride/?quality=balanced) 会降低绘制分辨率与附加发丝密度。

## 听见湖岸

宣传片的《致湖对岸的你》从鸟鸣和钢琴开始。听到车铃时，镜头贴近踏板，等大小姐再睁眼，冬雪已经换成了樱花。影片可在播放器里打开中文字幕，里面也写下了画面外的声音。

[《鲸鲸的四季》](https://pomoai-ai.github.io/lake-letters/ride/lake.m4a) 是随车播放的六分钟原声。打开声音后，拖动进度条或跳到秋雨，车轮声、雨声和后座的呼喊也会一起换到那一站。

## 在本地继续制作

用静态服务器打开 [`docs/`](docs/)，即可查看首页、手记和播放器。发布用的场景已经分成四份，无需先安装 Blender。

```sh
uv run --no-project python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

浏览器访问 `http://127.0.0.1:8080/`。修改三维镜头、着色器或生成可双击的离线网页时，使用 Node.js 24 在仓库根目录运行下面两行。

```sh
npm install --prefix web
npm run build --prefix web
```

构建会更新 [Pages 播放器](docs/ride/)，同时生成本地的 `湖光来信.html` 和可独立嵌入的 `gallery/`。修改首页或手记只需编辑 [`docs/index.html`](docs/index.html)、[`docs/letters.html`](docs/letters.html) 与同目录的样式和脚本。

| 想继续做什么 | 从这里开始 |
| --- | --- |
| 调整人物、单车和湖畔场景 | [Blender 建模源码](source/) · [模型重建与动画导出](guides/制作手册.md) |
| 调整发丝、四季、波光或镜头 | [WebGL 源码](web/) · [画面与取景规范](guides/DESIGN.md) |
| 在自己的网站显示一段骑行 | [嵌入说明与机位参数](guides/嵌入说明.md) |
| 核对六向头型、动作或发丝 | [本地检查工具](proof/) · [检查方法](guides/制作手册.md#本地检查) |

---

<p align="center">
  <a href="https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&amp;t=162">下一站，骑过秋雨中的拱廊 →</a>
</p>
