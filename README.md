# 模型拆解台 · MS-06S

以[万代说明书库 834](https://manual.bandai-hobby.net/menus/detail/834) 对应的 MG 1/100 夏亚专用扎古 II Ver.2.0 为例，展示从板件核对、轮廓和轴点设定，到截面放样、分色、实拍校准及装配检查的过程。

| 整机 | 右肩盾牌 B2 |
|:---:|:---:|
| <img src="dist/check/after-hero.png" height="400" alt="夏亚专用扎古 II 的右前方视图"> | <img src="dist/check/after-shield.png" height="400" alt="盾牌上的两行白字、翼徽和两排转印贴"> |

## 快速体验

下载并解压源码，保留 `dist/` 目录结构，用现代桌面浏览器打开 `dist/index.html` 即可体验。要查看盾牌，打开「建模流程」的「分色与贴纸」，选择右肩盾牌，再切换素组和转印贴。

部署时将 `dist/` 内的全部文件复制到静态网站根目录。开发或生成单文件离线版请看[开发与检查](#开发与检查)。[版本记录](CHANGELOG.md)列出了 `0.0.1` 的内容。

## 第二版

主视角偏向右肩，可直接点选盾牌。目录中的「贴纸特写」进入分色与贴纸步骤。「修订对照」在同一取景和光照下展示两版的 7 组渲染。新版共 16 组、243 种板号和 322 个可选单元。I22 经板件与装配图复核，补上左右小腿后方各一枚。

盾牌 B2 的数字 ① 为两行白字和翼徽，⑩ 每排有 5 枚。搜索框支持输入 `#10`、`#み` 或 `ZEON`。选择带贴纸的零件后，点击贴纸编号可查看名称、类别和原册图解。分色步骤共有整机与 16 个部位视图，可切到素组、仅转印贴、仅标记贴或全部图层。盾牌仅使用转印贴，切到「标记贴」时板面留空。

## 操作入口

- **三维拆解**　拖动旋转，滚轮缩放，右键拖动平移。触屏支持单指和双指。选中部件可查看板号、图解、拆下或单独展示。进入分组后，拆解滑杆改为移动组内各件。
- **拼装步骤**　按原册 16 步查看。第 2 步可切换天线，第 14 步可调换弹鼓位置，第 16 步可查看升降台及驾驶舱。并非每个手持方案或整个实体装配轨迹均已建模。
- **建模流程**　第 1 节可从板件索引跳到零件，第 3 节可查看座舱横移，第 4 节展示 B5 的 19 圈截面和放样结果，第 5 节可分层查看标识，第 6 节可切换同机位的修改前后画面。

| 网址参数 | 用途 |
|---|---|
| `?process=5&mark=shield` | 右肩盾牌正对板面 |
| `?process=5&mark=front&decals=transfer` | 右肩正面 A12 |
| `?process=5&mark=back` | 右肩背面 ⑥ 和 ㉓ |
| `?process=5&mark=pack&decals=sticker` | 背包的标记贴 |
| `?process=6&compare=shield` | 打开新旧两版对照，可继续切换机位 |
| `?process=4&section=8` | 选择头盔的第八圈截面 |
| `?process=4&form=parts&explode=62` | 头部拆解 |
| `?process=3&study=seat&seat=75` | 横移座舱特写 |
| `?step=14&drum=rear` | 后裙挂弹鼓 |
| `?view=head&angle=side&motion=50` | 侧视转头 |
| `?part=spikes-b11-1&only=1` | 单独查看前侧肩刺 |
| `?view=rear&decals=plain` | 无贴纸的背面 |
| `?engine=software` | 强制使用软件渲染 |

## 开发与检查

Node.js 22.13 或更新版本。依赖版本固定在 package-lock.json。本次使用 Node.js 24。

```sh
npm ci
npm run check
```

单独执行 `npm run build` 会检查模型、编译界面并刷新缩略图和对照图。静态入口为 `dist/index.html`，其依赖均使用相对路径。`npm run offline` 在构建后生成 `artifacts/viewer.html`，可用浏览器直接打开。说明书、评测及照片原链是外部参考。

- `src/form.js` 处理壳体、放样、旋转成面、钻孔与动力管。头、胸、臂、腰、腿、武装各自建模。
- `src/marks.js` 为印刷位置清单，`src/graphics.js` 生成矢量图形，`src/project-ink.js` 在各零件局部坐标中完成三角面裁切。已包含 `src/type-plates.js` 轮廓字。仅在重新生成字形时需要 Python、fontTools、fontconfig、Liberation Serif Bold 和 DejaVu Sans Bold，使用 `python3 docs/type-plates.py`。
- `src/kit.js` 和 `src/state.js` 处理实例显隐、选装、刚体位姿及网址参数。
- `src/renderer.js`、`src/raster.js` 和 `src/projection.js` 共用模型数据和正交投影，分别以 WebGL 2 或 CPU 绘制。
- `src/content.js` 记录图解说明，`src/scene-ui.js` 从三维坐标投影标注与头盔截面。
- `docs/research.md`、`docs/image-index.json` 和 `docs/revision-refs.json` 是资料依据，`docs/parts.json` 是可选单元清单。每项的运动参数均为示意百分比。分离向量单位与几何坐标相同，专为画面阅读调整。
- `verify-ink.mjs` 核对贴纸落点、附着、分层、正反面、编号和部位链接。详见 `docs/ink-audit.json`。未将照片比例视作实物精度。
- `verify.mjs`、`contacts.mjs` 和 `test-ui.mjs` 分别检查几何与状态、组间三角面接触及模拟交互。交付时的检查结果见 `docs/audit.json` 和 `docs/contacts.json`。最新重跑结果写入 `artifacts/`。
- 在具备 Mesa EGL 的 Linux 上，从项目根目录运行 `python3 docs/glcheck.py` 可离屏编译两组 GLSL 程序。如有 NumPy，可先运行 `node docs/glfixture.mjs`，再执行 `python3 -B docs/drawcheck.py`。报告见 `docs/gles.json`。离屏测试与 DOM 模拟均不覆盖真机布局或完整浏览器渲染链路。
- 已包含重新照明后的上一版图片，正常构建无需历史仓库。原站仓库中具备旧提交时，可执行 `node docs/replay-v1.mjs` 重新生成基准。使用 Inkscape 和 Noto Sans CJK SC 时，构建后可运行 `node revision.mjs` 和 `node sheet.mjs` 输出修订对照和头部拆解图。

说明书版权归万代所有，如有侵权请联系本站删除。模型样例仅供参考，非精准 CAD 建模结果，不可直接用于 3D 打印。
