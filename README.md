<h1 align="center">
  <img src="docs/images/heading.svg" width="100%" alt="湖光来信 · Lake Letters">
</h1>
<p align="center"><strong>沿湖骑一圈，刚好是四季。</strong></p>
<p align="center">
  <a href="https://pomoai-ai.github.io/lake-letters/">首页</a> ·
  <a href="https://pomoai-ai.github.io/lake-letters/ride/"><strong>3D 骑行</strong></a> ·
  <a href="https://pomoai-ai.github.io/lake-letters/letters.html">创作手记</a> ·
  <a href="guides/制作手册.md">制作手册</a>
</p>

[![Claude 大小姐骑着湖绿色单车，后座的大肥鱼 DS 娘正举起饭碗和筷子。](docs/images/lake-letters.jpg)](docs/stills/ride.jpg)

Claude 大小姐踩着踏板，橘色长卷发从后座大肥鱼的蓝色发箍上方掠过。沿着湖岸骑过一座石拱廊，秋雨渐停，出口那边已经是雪山。

**这是一段可以自己掌镜的三维动画。** 一圈六分钟，随时可以暂停、绕到车头、靠近一根发丝，或从高处俯瞰整座湖。首页和手记可以直接阅读，进入 3D 才会载入约 139 MiB 的场景。点下面的季节名从那一站出发，点图查看 4K 实拍。

## 从哪一站出发？

| [00:54　夏 · 东湾晨雾](https://pomoai-ai.github.io/lake-letters/ride/?shot=mistBay&t=54) | [01:48　秋 · 枫林](https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&t=108) |
| :---: | :---: |
| [![雾团从湖岸的树影间飘过](docs/images/summer.jpg)](docs/stills/summer.jpg) | [![深浅不一的枫叶映在湖面](docs/images/autumn.jpg)](docs/stills/autumn.jpg) |
| [**03:40　冬 · 西林初雪**](https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&t=220) | [**04:39　春 · 樱花临水**](https://pomoai-ai.github.io/lake-letters/ride/?shot=wide&t=279) |
| [![单车驶过积起薄雪的树林](docs/images/winter.jpg)](docs/stills/winter.jpg) | [![两人从湖边樱树下穿过](docs/images/spring.jpg)](docs/stills/spring.jpg) |

## 两位旅伴

<p align="center">
  <a href="docs/stills/claude.jpg"><img src="docs/images/claude.jpg" width="49%" alt="Claude 大小姐，向日葵与琥珀色眼睛"></a>
  <a href="docs/stills/ds.jpg"><img src="docs/images/ds.jpg" width="49%" alt="大肥鱼 DS 娘，蓝色卷发和鲸鳍发饰"></a>
</p>

- [**从车头看她转向湖面**](https://pomoai-ai.github.io/lake-letters/ride/?view=front&t=6.2)　骑手的视线跟着道路走。转动相机，她仍会在同一个弯道稍稍侧过脸。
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
| 回到初始角度 | `0` 或复位按钮 | 点复位按钮 |

播放器需要支持 WebGL 2 的现代浏览器。高精度模型占用较多图形内存，[均衡画质](https://pomoai-ai.github.io/lake-letters/ride/?quality=balanced) 会降低绘制分辨率与附加发丝密度。

## 在本地继续制作

用静态服务器打开 [`docs/`](docs/)，即可查看首页、手记和播放器。发布用的场景已经分成四份，无需先安装 Blender。

```sh
uv run --no-project python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

浏览器访问 `http://127.0.0.1:8080/`。如果要改三维镜头、着色器或生成可双击的离线网页，在仓库根目录运行下面两行。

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
