# 统一更新日志

## 汇总说明

- 汇总日期：2026-12-31
- 状态截止：2026-12-31
- 当前 GISAgent 版本：`1.8.10`
- 来源文件：
  - `/home/maptex/Code/xcsmartdatabase/clis` 下各子仓库 Git log
  - `/home/maptex/Code/xcsmartdatabase/gisagent` Git log
  - `/home/maptex/Code/xcsmartdatabase/skills` 下各技能独立仓库 Git log（以 `known-skills.manifest` 为 subgroup 清单）
- 说明：
  - 本文件由 `doc/scripts/generate_skill_update.py` 自动生成。
  - 汇总范围固定为 `clis/`、`gisagent/` 与 `skills/`。
  - 这不是逐个 `SKILL.md` 自动生成的全量 changelog，而是对固定来源 Git 提交的统一汇总。
  - `skills/` 的 subgroup 口径与同步结论以 `config/openspecs/changes/docker-sync-skills/README.md` 索引的 `openspec/changes/sync-skills-from-gitlab/` 记录为准。

## 更新概览

- **`clis/` 持续演进**：`8` 个子仓库新增 `528` 条提交，重点集中在 `geoscan_cli、postgis_service_cli、geoscan_desktop`。
- **`gisagent/` 继续迭代**：累计 `619` 条提交，最近更新到 `2026-12-31`。
- **`skills/` 逐技能仓库持续演进**：`99` 个技能仓库新增 `1458` 条提交，最近更新到 `2026-12-31`。

## GISAgent 版本

- 当前版本：`1.8.10`
- 版本更新记录：文档站 `/docs/gisagent-release-notes`（源文件 `/home/maptex/Code/xcsmartdatabase/doc/docs/gisagent-release-notes.mdx`）。

---

## clis/

### 本轮状态

- 来源：`/home/maptex/Code/xcsmartdatabase/clis` 下各子仓库 Git log
- 统计区间：2026-06-10 至 2026-12-31
- 本轮共有 `8` 个子仓库发生更新，累计 `528` 条提交
- 最近更新日期：`2026-12-31`
- 重点仓库：`geoscan_cli、postgis_service_cli、geoscan_desktop`

### 参与 scripts/build-agents.sh 构建的 CLI

- 这些 CLI 由 `scripts/build-agents.sh` 参与构建；构建完成会刷新本页。
- 文档联动只同步更新日志，不修改各 CLI 自身的版本号。

| CLI 仓库 | 构建组件 | 当前版本 | 本轮提交 | 最近更新 |
| --- | --- | --- | ---: | --- |
| `postgiscli` | postgiscli | `0.1.4` | 38 | 2026-12-15 |
| `postgis_service_cli` | postgis-gateway | `1.9.1` | 90 | 2026-12-31 |
| `knowledge_cli` | knowledge-mcp-http | `2.0.0` | 61 | 2026-12-31 |
| `3dtiles_cli` | 3dtiles_cli / 内嵌 postgiscli | `0.4.22` | 29 | 2026-12-11 |
| `geomoder_cli` | geomoder_cli / 内嵌 postgiscli | `0.1.3` | 19 | 2026-12-11 |
| `geoscan_cli` | 内嵌 postgiscli | `3.0.0.dev0` | 211 | 2026-12-28 |

### `geoscan_desktop`

- 提交数：`70`，区间：`2026-08-07` 至 `2026-12-31`
- `2026-08-07` `b7a30a5` Initial import of GeoScan Desktop 0.7
- `2026-08-11` `6619f1a` fix: align agent workflow and desktop processing
- `2026-08-12` `d9be7d9` fix: harden desktop agent recognition pipeline
- `2026-09-09` `50ef881` feat: improve desktop map editing and processing workflow
- `2026-09-26` `aaa49e1` doc: add openspec & pdf
- `2026-09-27` `5ab9ce1` feat:add user pdf
- `2026-09-27` `9668200` build: package licence assets and cover them with unit tests
- `2026-09-27` `d82ddd1` docs: brand the manual pages with MapGIS
- `2026-09-27` `0124e81` build: stop tracking the rendered manual PDF
- `2026-09-28` `aa331f4` doc: add user manuer html
- `2026-09-28` `c721c58` feat:add new lic mech for offline
- `2026-09-28` `1110ef9` Merge remote-tracking branch 'origin/main'
- `2026-11-09` `ef7a0a9` chore: sync current GeoScan source from geoscan_grok_v2
- `2026-11-09` `9732d8d` feat:update README
- `2026-11-10` `0d41b73` feat: package foliation CNN and add new-workspace flow
- `2026-11-10` `c6ed18a` chore: bundle the upright foliation T-scan ONNX in the desktop spec
- `2026-11-10` `fc349e2` feat: draw _ATTITUDE as a T aligned to dip direction
- `2026-11-10` `cf2a307` fix: draw attitude T in black
- `2026-11-10` `3b86107` feat: always list and centre _ATTITUDE_Anno dip numerals
- `2026-11-10` `a37ae8e` fix: keep dip-angle numerals readable at full-map zoom
- `2026-11-10` `6b50c34` fix: draw dip-angle numerals in plain black
- `2026-11-10` `57dd04d` feat: copy GSL1 license code in issuer and Desktop
- `2026-11-11` `35a1bd6` chore: collect cu_fe hardneg ONNX in the desktop spec
- `2026-11-11` `d47b93d` feat: render MapGIS annotation subscripts on the canvas
- `2026-11-11` `1761cd4` feat: draw copper, iron and gold point symbols at screen size
- `2026-11-11` `ef93d66` fix: draw mineral marks as stock ellipses so Desktop does not fall back to blue dots
- `2026-11-11` `dca3e6d` feat: draw 金(铜) as a yellow-green split disc, not a gold cross
- `2026-11-11` `1b939ef` fix: draw Cu/Fe/Au in the view foreground, never as default blue dots
- `2026-11-11` `5981f13` fix: log mineral-mark counts so a stale Desktop binary is obvious
- `2026-11-11` `c5bda42` feat: add Agent review panel for post-recognition legend fixes
- `2026-11-11` `a1253ea` merge: keep MapGIS annotation scripts on the review-agent canvas
- `2026-11-11` `bcb56f4` fix: draw attitude symbols in black
- `2026-11-12` `506fa0c` test: export MapCanvas for 02 area red-diff
- `2026-11-12` `b19a329` fix: edit legend codes with @ subscript and $ superscript
- `2026-11-13` `fbc902e` fix: log the aligned MapGIS 10 basemap path after export
- `2026-11-15` `528b16e` feat: write the basemap into the MapGIS 10 HDB from the export dialog
- `2026-11-16` `9313dfe` build: package GeoScanDesktopV2 as a single-file executable
- `2026-11-16` `1dd89a1` chore(license): rotate the Ed25519 public key
- `2026-11-16` `9d7b4cb` feat: log georef status when a workspace is opened or finished
- `2026-11-16` `b93389a` build: package the fault-type theme templates
- `2026-11-17` `f328fb2` feat: harden protected release tree
- `2026-11-17` `a368ec9` docs: refine release hardening proposal and design
- `2026-11-17` `0d233d1` docs: update release hardening specs and tasks
- `2026-11-17` `151c052` feat: keep frozen releases machine-bound
- `2026-11-20` `d257a9b` feat: raise frozen-release copy cost through REA hardening
- `2026-11-24` `090990e` feat: hide kine_ribbon and license protocol constants in frozen builds
- `2026-12-07` `87dd6e1` feat: interactive review UI for the Xinjiang bug list
- `2026-12-08` `0d01a3c` feat: fangli grid from control points and annotation rule apply
- `2026-12-09` `bafbb17` feat: inline OCR code editor that does not cover the map
- `2026-12-10` `cd2d95c` fix: bundle PySide6 in protected build and close OCR editor review
- `2026-12-10` `1e6b02f` feat: confirm legend text before locking map-label candidates
- `2026-12-10` `f2d33a8` feat: save and confirm legend rows with map-attribute linkage
- `2026-12-10` `5391d51` feat: mark saved legend layers trusted and improve GCP editing
- `2026-12-10` `e404a1c` docs: mark review.html issues as closed, pending, or deferred
- `2026-12-10` `655f3a7` feat: check and confirm geology lines before the units are cut
- `2026-12-16` `9a975d3` feat: run button with a chain menu: CPU (default), CPU lines first, GPU
- `2026-12-10` `5aeb7b6` feat: preview and switch the printed layers taken off the map
- `2026-12-16` `01fa0b7` docs: openspec for contour rebuild, contour heights and the DEM
- `2026-12-16` `336d9a1` feat: review spot heights, contours and the interval; trusted tags and a DEM layer
- `2026-12-16` `a9c3e9e` ci: test the desktop with geoscan_cli checked out beside it
- `2026-12-21` `258e13f` feat:add contour module
- `2026-12-21` `30586da` Merge remote-tracking branch 'origin/feat/confirm-lines-before-watershed-2'
- `2026-12-22` `ea7a5c1` feat: the geology line table shows the layer that was opened
- `2026-12-22` `e76313e` feat: review contour joins and faint ink against the scan in the desktop queue
- `2026-12-22` `e757732` feat: benchmark PP-OCRv6 and Pix2Text on geological map codes
- `2026-12-23` `f8e8235` feat: 还原高程点原图样式并支持手动定位和等高线注记显隐
- `2026-12-23` `ba0053c` feat: 在桌面复核地质代号的 LaTeX 重读与规则候选
- `2026-12-26` `01764e9` docs: 记录等高线单端追踪、遮挡恢复和 02 图验证结果
- `2026-12-28` `f4f0801` feat: 支持生成和对照文字净化底图，记录 02 图核查结果
- `2026-12-31` `5cafdfa` feat: 结合文字像素、公式排版和本图图例增强地质代号重读

### `knowledge_cli`

- 提交数：`61`，区间：`2026-06-11` 至 `2026-12-31`
- `2026-06-11` `4096016` feat: refine knowledge graph g6 rendering
- `2026-06-14` `6e6c364` chore: sync workspace changes
- `2026-06-14` `1fa1675` chore: sync workspace changes
- `2026-06-23` `7b8c522` Refine knowledge skill trigger rules
- `2026-06-29` `94aa42b` feat: update knowledge-mcp and graph-g6-render
- `2026-07-06` `1f0b91f` ci: add open code review pipeline
- `2026-07-06` `707d57d` ci: retry alpine package install
- `2026-07-08` `3676308` feat:add nautical knowlidge
- `2026-07-20` `779bd86` chore: sync local changes 2026-07-20
- `2026-08-04` `d5922ab` Add GitLab CI pages and knowledge graph jobs
- `2026-08-04` `302b03a` Harden nautical CI validation job
- `2026-08-17` `87f85cb` feat:update skill
- `2026-08-17` `f2d455f` feat:add scripts
- `2026-08-17` `b6da36c` feat:add openspec
- `2026-08-17` `f949453` feat: add agent runtime sources and nautical scripts
- `2026-08-17` `50d24ee` feat:add doc
- `2026-08-17` `bb410e4` chore: ignore generated knowledge outputs
- `2026-08-17` `f5d69a0` feat: add nautical SVG review UI
- `2026-10-26` `ffca420` feat(knowledge): 新增 MapGIS 官方知识库与钴矿区知识库构建链路
- `2026-10-26` `3f59de2` fix(mcp): 增加知识源清单工具并修正检索门禁与构建镜像源
- `2026-10-26` `2eac0fc` data(knowledge): 纳入 MapGIS 官方知识库与钴矿区知识库数据
- `2026-10-26` `c3698f0` ci: 全链路切换国内镜像与源（GitLab 内网无代理）
- `2026-10-26` `351d328` ci(knowledge): 干净 checkout 缺少 nautical 资产时跳过资产用例
- `2026-10-26` `f46de79` ci: 分支推送只审本次 push 区间，避免长分支整包送审
- `2026-10-26` `875991c` ci: 代码审查模型切换为 DeepSeek
- `2026-11-16` `a6b4376` feat(knowledge): add embedded user KB and public knowledge console
- `2026-11-17` `088b3d0` refactor(knowledge): make console an internal ingest service
- `2026-11-17` `6550d2f` feat: update knowledge console and trim generated fonts
- `2026-11-18` `dd0d043` fix(build): 构建前自动补装 npm 依赖并探测 nvm 下的 node
- `2026-12-07` `3fd53d9` fix(mcp): 知识库 HTTP 端点加 Streamable HTTP，opencode 2.x 能连上
- `2026-12-07` `9e6e298` fix(mcp): 改用手写 Streamable HTTP（并入 2026-11-29 补丁），不依赖 SDK 传输
- `2026-12-07` `522e43b` feat(knowledge-mcp): 检索结果带引用、旁路 trigram 索引，可选向量混合检索
- `2026-12-07` `3e9302e` feat(skill): 知识页改成单页图文阅读，新增多源回答页，统一用网站主题蓝
- `2026-12-16` `cbece6d` feat(knowledge-mcp): 加固 HTTP 入口，中文领域词典分词与库外判定，旧检索工具改走索引
- `2026-12-16` `ad2ad77` feat(skill): SKILL.md 精简到 9 KB，新增知识数据体检与 CI 测试作业
- `2026-12-16` `784996f` feat(knowledge): 后台上传的公共文档进入检索索引，支持停用、删除、版本替换（第一阶段）
- `2026-12-16` `1855abf` feat(knowledge): 上传归属与后台新建知识源（第二阶段）
- `2026-12-16` `54401cb` fix(knowledge): 停用 / 删除 / 替换的上传文档在检索中立即生效
- `2026-12-16` `6ba086a` fix(knowledge): 检索结果的来源标签直接标明“后台上传资料”
- `2026-12-16` `d0bff08` docs(openspec): 记录网站全链路端到端结果（上传 → 对话引用 → 停用）
- `2026-12-16` `35fb24b` feat(skill): knowledge-cli 覆盖管理员后台上传的任意主题资料
- `2026-12-16` `8e1d1c1` docs(openspec): 记录技能描述扩展后的复测结果与检索待改进项
- `2026-12-16` `575e590` fix(knowledge): 专名里碰巧含内置词典词时，换用降权方案再检索
- `2026-12-16` `5b1381c` docs(openspec): 记录小锚点检索修复与网站复测结果
- `2026-12-16` `8a1e7bb` docs(openspec): admin-public-knowledge-upload 标记完成；4.3 经核查不适用
- `2026-12-16` `9af43e2` feat(console): 后台公共上传支持图片、CSV、TXT
- `2026-12-16` `76b6496` fix(knowledge): 小锚点补检覆盖“文件里没有专名”和“长残串没检索”两种情况
- `2026-12-16` `a9b7d1b` fix(knowledge): 小锚点补检放大候选池
- `2026-12-16` `e56d120` docs(openspec): 记录后台上传支持图片 / CSV / TXT 与补检改进
- `2026-12-16` `1029986` docs(console): 部署时替换 console/ 后需重启 knowledge-console
- `2026-12-22` `7b10513` feat(knowledge): 支持繁简与词典检索、统一索引更新及混合检索重排
- `2026-12-22` `c993007` fix(build): install node deps when lockfile adds modules
- `2026-12-23` `e6c3d9e` build(node): Node 20 → 22 基线（knowledge-mcp）
- `2026-12-23` `8cf5968` feat(knowledge): 新增国土用地用海分类与三调技术规程知识库
- `2026-12-24` `33f4036` fix(skills): restore knowledge-cli runtime/cli/dependency declarations
- `2026-12-24` `bb3f22b` feat(knowledge): 后台文档优先用 GISAgent 语义分片，失败时整份回退本机规则
- `2026-12-24` `d6ae1be` feat(knowledge): 按文档复用分片会话，保留规则回退及检索结果原始格式
- `2026-12-24` `9bf55a0` test(knowledge): 运行时验证加载部署包的知识源配置
- `2026-12-30` `3c016fb` feat(knowledge): 合并国土资料，按年度和页码索引法规与变更调查原文
- `2026-12-31` `f033064` feat(knowledge): 合并自然资源与国土知识库，补充法规原文及业务问答
- `2026-12-31` `e2b0ed4` feat(knowledge): 扩充国土调查、用地审批与生态修复资料及繁简体检索测试

### `postgis_service_cli`

- 提交数：`90`，区间：`2026-06-10` 至 `2026-12-31`
- `2026-06-10` `61b5899` env:fix docker var
- `2026-06-11` `f235ec9` Refine MapLibre gateway style guidance
- `2026-06-11` `5b774a4` docs: update postgis service skill sprite path
- `2026-06-16` `c55012f` Add 3D Tiles publishing and Cesium preview support
- `2026-06-16` `6ecc556` docs: clarify 3dtiles source boundary
- `2026-06-16` `0b1af57` docs: record 3dtiles publishing smoke test
- `2026-06-16` `2279b67` fix: reject 3dtiles manifest symlink escapes
- `2026-06-16` `8693470` docs: archive 3dtiles openspec changes
- `2026-06-16` `e83c5b5` ci: use precompiled maplibre native by default
- `2026-06-16` `bb8b303` test: align server tests with gateway state
- `2026-06-16` `11b572e` test: restore pg server fixture initialization
- `2026-06-16` `f05e53b` test: align pg table sources with qualified ids
- `2026-06-17` `58700ea` Add repeatable mainland 3dtiles ingest pipeline
- `2026-06-25` `4ef0421` feat: expand 3dtiles support and discovery
- `2026-06-26` `e6ce584` docs: sync postgis service skill with 3dtiles guidance
- `2026-06-26` `b2034ea` Merge branch 'main' into 3dtile
- `2026-06-28` `fcc3c68` Add OSM building materials catalog
- `2026-06-28` `bb15b85` Add material catalog URLs
- `2026-06-29` `a354325` feat: update materials-catalog and postgres-3dtiles-source
- `2026-07-06` `c306763` Merge remote-tracking branch 'origin/3dtile'
- `2026-07-06` `ba8154e` ci: add open code review pipeline
- `2026-07-06` `28b1beb` ci: retry alpine package install
- `2026-12-06` `085aae7` postgis-service-cli 技能：新增 tile-preview 预览页脚本
- `2026-12-06` `11c5f1f` postgis-service-cli 技能 1.1.0：网关不通只告知用户，不自动启动
- `2026-12-06` `2e14e83` postgis-service-cli: 中文字体走 gateway、技能拆分参考文件、修预览页报错
- `2026-07-08` `6ca7f9b` Add hk260702 pipe 3dtiles prepare script
- `2026-07-08` `a4c858a` Align hk260702 valve center offset from model geometry
- `2026-07-08` `838ee56` Revert invalid hk260702 valve offset formula
- `2026-07-08` `c0e2541` Use PostGIS oracle normals for hk260702 valves
- `2026-07-08` `c60e293` Persist hk260702 pipe transparency
- `2026-07-08` `2787cf0` Restore hk260702 valve asset node transforms
- `2026-07-08` `a9e3998` Use baked hk260702 valve instancing asset
- `2026-07-08` `94b73f6` Orient hk260702 valves along pipe tangents
- `2026-07-08` `8a929f7` Fix hk260702 valve local up orientation
- `2026-07-08` `5927ace` Restore hk260702 pipe opacity and halve radius
- `2026-07-08` `2b91d4a` Make hk260702 pipe material visible
- `2026-07-08` `189b811` Lift hk260702 pipe body above terrain
- `2026-07-08` `d419c3e` Strip invalid hk260702 pipe GLB metadata
- `2026-07-08` `acd574f` Expand 3dtiles auto-discovery and catalog tooling
- `2026-07-20` `4c31362` chore: sync local changes 2026-07-20
- `2026-10-26` `c9867d4` feat(gateway): 支持远程上传 style/sprite 资源并持久化网关配置
- `2026-10-26` `2346221` feat(sprites): 新增 tianditu/arcgis/pipeline 精灵包并升级 land-survey
- `2026-10-26` `892ec5b` docs(openspec): 更新 3DTiles 自动发现、精灵与样式目录台账
- `2026-10-26` `cba50cc` build: 增加 reqwest 依赖用于 gateway 远程资源上传
- `2026-10-26` `2d5cd15` ci: 全链路切换国内镜像与源（GitLab 内网无代理）
- `2026-10-26` `41aa143` ci: 分支推送只审本次 push 区间，避免长分支整包送审
- `2026-10-26` `7bf219a` fix(build): 关闭 webui 时 register_services 缺少 usr_cfg
- `2026-10-26` `e2c36ec` test(fonts): 恢复字体资产并标记 sidecar viewer 已知问题
- `2026-10-26` `c2cbf34` ci: 增加 cargo 单元测试作业
- `2026-10-26` `cec6eb0` ci: 代码审查模型切换为 DeepSeek
- `2026-10-27` `48f22c4` feat(tianditu): 铁路版制图综合样式、精灵与 tianditu_1m_carto 入库 SQL
- `2026-10-28` `b07ed94` feat(tianditu): 铁路隧道（GB/T 20257.1 4.4.38）样式与入库 SQL
- `2026-10-28` `9961859` feat(tianditu): 铁路版境界按码义、铁路名与车站、时令／干涸水系样式与车站精灵
- `2026-10-28` `6412af3` feat(tianditu): 两套水系专题单线河渐变线宽与入库 SQL
- `2026-10-28` `26aa802` feat(tianditu): 两套水系专题三档河流门按河长
- `2026-11-17` `bbbccad` feat: update tianditu styles and sprites
- `2026-12-06` `e7f7892` feat(webui): 样式/精灵图上传与重启后发现
- `2026-12-06` `379d94f` feat(demo): 株洲神农湖定向越野图
- `2026-12-06` `b874c63` refactor(demo): 定向越野精灵图改为行业命名
- `2026-12-08` `0c0bffa` feat(gateway): 分省 pgRouting 路网进 /route/v1
- `2026-12-13` `6d8cb17` feat:add upload for style & font & sprite service
- `2026-12-14` `26076ac` fix(routing): snap 只吸附可通行边，修复武汉等城市 no path
- `2026-12-14` `5c74de1` feat(gateway): 静态 Range 提供 /overture/*.pmtiles
- `2026-12-14` `cf3f017` feat(routing): 增加 Valhalla 兼容 POST /isochrone
- `2026-12-22` `90b851a` feat(ogc): 支持 WFS、WMTS、WCS 只读服务及联动地图预览
- `2026-12-24` `96dc69d` feat(gateway): 增强 OGC 瓦片服务与 MapLibre、Cesium 双引擎地图预览
- `2026-12-25` `f53b1a8` feat(webui): 统一 Gateway 与 GisAgent 主题并支持日夜风格切换
- `2026-12-25` `f759e24` feat(ogc): 新增 WMS、OGC API、CQL2 和 STAC 服务及双引擎预览
- `2026-12-25` `ba0da78` feat(gateway): 统一服务发布管理并联动 OGC 服务
- `2026-12-25` `101a25f` docs: 区分服务预览与矢量制图，按实时目录选择图集
- `2026-12-26` `e46b452` fix(gateway): 修复功能组合编译错误并通过完整 just lint 检查
- `2026-12-26` `8ce6926` feat(webui): 新增双引擎多图层地图工作台、图层诊断与视觉回归测试
- `2026-12-26` `f53c75d` feat(gateway): 新增图层监控、后台巡检、服务依赖图与发布版本回滚
- `2026-12-26` `5ec6ff1` feat(gateway): 新增地图工程管理、双引擎空间分析与三维地形分析
- `2026-12-28` `1369c43` feat(gateway): 新增分析工作流、成果发布、要素编辑与双引擎三维地形工具
- `2026-12-28` `0ff3cda` feat(gateway): 新增空间数据库管理、地图工程版本、专题样式与大规模分析任务
- `2026-12-28` `7b68e66` feat(gateway): 新增动态专题制图、大文件导入、事务编辑与用户权限管理
- `2026-12-28` `5ac4517` feat(gateway): 接入官方 Martin 2.1.0，解耦 OGC 服务并修复 3D Tiles 数据隔离
- `2026-12-29` `425049a` feat(webui): 新增三语 OGC 接入指南、图层请求示例和瓦片行列对照
- `2026-12-29` `e427083` feat(gateway): 新增对外 /api 地图服务路由与离线 Swagger UI
- `2026-12-29` `1d8b428` test(gateway): 补充瓦片来源过滤、条件请求与引擎故障回退测试
- `2026-12-29` `be704d0` feat(raster): 增强 PostGIS 多块瓦片渲染、金字塔选层与双引擎像元查询
- `2026-12-29` `d859ab3` fix(terrain): 保留连续点击绘制的开挖和挖填方顶点，覆盖双引擎回归测试
- `2026-12-29` `6a1573b` test(playwright): 稳定快速开挖交互、方法拒绝检查和 PostGIS 测试库初始化
- `2026-12-29` `30e4427` feat(webui): 在瓦片与 OGC 预览中集成 MVT 样式编辑和 Maputnik
- `2026-12-29` `8c30dec` feat(ogc): 在主站支持 WMS 和 OGC API Maps 多图层叠加
- `2026-12-29` `04d9020` feat(ogc): 增加服务目录分页、图层定位、SLD 样式编辑和全量巡检
- `2026-12-29` `9538a40` perf(features): 优化大型 PostGIS 要素分页与 WFS 计数
- `2026-12-31` `7bc222d` fix(ogc): 修复空间查询坐标系并优化大图层首查与栅格金字塔
- `2026-12-31` `c9e2cbe` fix(ogc): 改善大图层取样、海图缩放和跨服务地图预览

### `geoscan_cli`

- 提交数：`211`，区间：`2026-08-07` 至 `2026-12-28`
- `2026-08-07` `da7a461` Initial import of GeoScan CLI 2.1.1
- `2026-08-11` `7a6cf1c` feat: align agent workflow and decouple skill rendering
- `2026-08-12` `344f094` feat: improve staged legend recognition workflow
- `2026-09-09` `5736b91` feat: optimize geologic map workflow and diagnostics
- `2026-08-11` `dbf287e` fix frozen tiled worker process pool startup
- `2026-09-26` `1dfbd6a` feat:add doc and pdf for user
- `2026-11-09` `3d4c2fd` chore: sync current GeoScan source from geoscan_grok_v2
- `2026-11-10` `3d282e2` docs(openspec): record GPU train CPU inference policy and CPU fallbacks
- `2026-11-10` `422874b` docs(openspec): record point symbol label issues and recovery plan
- `2026-11-10` `51cde6b` docs(openspec): record manual point GPKG golden set
- `2026-11-10` `3d0de56` docs(openspec): record manual golden automated detector limits
- `2026-11-10` `9c82c07` docs(openspec): record point template pseudo-label results
- `2026-11-10` `2e2b2ae` docs(openspec): record high-confidence pseudo detector failure
- `2026-11-10` `b64d4dd` docs(openspec): record gold reviewed points and recall
- `2026-11-10` `e12a478` docs(openspec): record per-class point classifier results
- `2026-11-10` `1decaae` docs(openspec): record foliation classifier results
- `2026-11-10` `8c9d2f2` docs(openspec): record foliation delivery package
- `2026-11-10` `2a3ea8f` docs(openspec): correct foliation false negatives and candidate gate
- `2026-11-10` `b97c1e9` docs(openspec): record foliation tightening discrepancy
- `2026-11-10` `92d8a3d` feat: ship GPU-trained foliation CNN for CPU attitude enhancement
- `2026-11-10` `7df3384` fix: correct geopolygon and legend OCR sub/superscripts
- `2026-11-10` `4c6b617` fix: drop red-circle/triangle numbers from attitude layer
- `2026-11-10` `3bdd62c` feat: use T-scan and upright CNN for attitude foliation
- `2026-11-10` `9349619` docs(openspec): make structure-proposal CNN the first principle
- `2026-11-10` `ae45745` feat: write strike, dip direction and dip angle on foliation attitudes
- `2026-11-10` `aa18816` feat: add _ATTITUDE_Anno dip-angle labels at OCR or blank paper
- `2026-11-10` `7af0a0a` docs: draw dip numerals at screen size beside the T
- `2026-11-10` `f457193` docs(openspec): close attitude XYZ change against 07_altitude_8
- `2026-11-10` `1062496` docs(openspec): dip numerals are plain black, no halo
- `2026-11-10` `b850941` docs(openspec): analyze CVAT boundary line reuse
- `2026-11-10` `8457597` docs(openspec): record separate copper iron classifiers
- `2026-11-10` `2d17a85` docs(openspec): split copper and iron point classifiers
- `2026-11-10` `479f668` docs(copper): 01 is scale shift, not missing candidates
- `2026-11-10` `01bb397` docs(iron): 01 recall is unstable, keep provisional
- `2026-11-10` `3bd7166` docs(openspec): record 01 domain augmentation results
- `2026-11-10` `d69f091` docs(openspec): record failed 01 template mining
- `2026-11-10` `f06c4a0` docs(openspec): record bbox-normalized 01 results
- `2026-11-10` `a93e739` docs(openspec): record bbox normalized ensemble success
- `2026-11-10` `c2151f2` feat: CPU bbox-norm ensemble for copper and iron
- `2026-11-10` `8a731aa` docs(openspec): record hard-negative full-map pass
- `2026-11-10` `4559b8c` chore: dump copper/iron full-map FPs at thr 0.5
- `2026-11-10` `b4b38f0` feat: provisional copper/iron CNN on _POINT_SYMBOL
- `2026-11-10` `4b3704c` docs(openspec): record red-line chain workflow and 10w04 pilot
- `2026-11-10` `1d60841` feat: add GSL1 license env and refresh geoscan-cli skill
- `2026-11-11` `4af6c63` feat: ship provisional copper/iron hardneg ONNX in the CLI package
- `2026-11-11` `e94893e` fix: ignore circled OCR digits when reading dip angles
- `2026-11-11` `38fa47c` docs(openspec): record 10w04 final red-line result
- `2026-11-11` `4c46123` docs(openspec): record 10w06 chain pilot
- `2026-11-11` `96d6786` feat: detect inset legend cartouches and render anno scripts
- `2026-11-11` `02011bc` docs(openspec): record 10w06 final red-line result
- `2026-11-11` `a4f0a38` docs(openspec): record 10w06 line layering pilot limits
- `2026-11-11` `40839ae` docs(openspec): record two-class fault candidate pilot
- `2026-11-11` `49810b2` docs(openspec): add gold point classifier change
- `2026-11-11` `8dc1fcb` docs(openspec): default non_fault two-class review
- `2026-11-11` `600cf64` feat: wire copper/iron hardneg and gold07 onto _POINT_SYMBOL
- `2026-11-11` `e16e2b1` docs(openspec): replace all-nonfault task with fault-only review
- `2026-11-11` `573bab2` fix: recover 砂金 circled-cross by clustering yellow quadrants
- `2026-11-11` `2527bb4` fix: score gold circled-cross candidates before NMS
- `2026-11-11` `9fde217` docs(openspec): record cross-sheet line model failure
- `2026-11-11` `f5b7bbc` docs(openspec): split manual line geometry from synthetic fault symbols
- `2026-11-11` `d7b5b38` docs: freeze the mineral-point CPU inference contract
- `2026-11-11` `83584ff` fix: drop dip-angle arrows from iron CPU candidates
- `2026-11-11` `392b863` docs: freeze mineral-point CPU process after iron disc gate
- `2026-11-11` `3ab879f` fix: find packaged licenses under _internal and XDG
- `2026-11-11` `530d494` fix: keep agent assistive so layout and legend OCR stay algorithm-first
- `2026-11-11` `9949ef5` fix: rewrite whole-token Y/γ/1+digits as a leading 1
- `2026-11-11` `a7f97d4` ci: fail the pipeline when the 02 area redline regresses
- `2026-11-12` `7f7f1e6` ci: drop apt-get so python jobs do not hang on Debian mirrors
- `2026-11-12` `5ad5c2f` test: align stale assertions with current layout, MapGIS, and overlay ink
- `2026-11-12` `65fa5a6` ci: skip license check in GitLab e2e jobs
- `2026-11-12` `56fca2a` ci: print 02 count table and compare screenshots at job end
- `2026-11-12` `d627f53` ci: keep expose_as ASCII so GitLab accepts the job
- `2026-11-12` `ddb6588` ci: post 02 e2e screenshot and table on the commit page
- `2026-11-12` `649daaf` ci: send 02 overlay screenshot and table to WeCom
- `2026-11-12` `e5d5092` fix: keep MapGIS shapefile dbf rows aligned with shapes
- `2026-11-12` `f4a9c62` fix: keep typed \$ superscripts on legend codes
- `2026-11-12` `9be8764` ci: send WeCom e2e status as text only
- `2026-11-13` `0e24176` docs(openspec): record MapGIS LinInfo style signatures
- `2026-11-13` `2058ccd` docs(openspec): record LinInfo render blocker
- `2026-11-13` `d452e1f` docs(openspec): record MapGIS Display render blocker
- `2026-11-13` `ea8219b` docs(openspec): exhaust MapGIS SDK render paths
- `2026-11-13` `65333ce` docs(openspec): record MapGIS native color library crash
- `2026-11-13` `438f44a` docs(openspec): record MapGIS color library path issue
- `2026-11-13` `1e08961` docs(openspec): record successful MapGIS render and next GSFA source
- `2026-11-13` `5e29a75` docs(openspec): add synthetic line annotation change
- `2026-11-13` `67eb26f` docs(openspec): correct positive/negative sample definition
- `2026-11-13` `cc32aa1` docs(openspec): record positive negative mask prototype
- `2026-11-13` `5abb1c5` docs(openspec): record first synthetic line dataset and baseline
- `2026-11-13` `9690adf` docs(openspec): record v2 synthetic training and real domain gap
- `2026-11-13` `dfa1a31` fix: skip gold/copper/iron CNN when legend has no such points
- `2026-11-13` `d23d286` docs(openspec): record real red line fine-tune results
- `2026-11-13` `5ce0e0e` revert: always run gold/copper/iron CNN
- `2026-11-13` `4679f29` docs(openspec): record full-sheet red line inference
- `2026-11-13` `ee17682` docs(openspec): record vectorization and CVAT preannotation
- `2026-11-13` `34844b9` feat: export georeferenced basemap with MapGIS 10 vectors
- `2026-11-15` `25b5cb1` docs(openspec): record CVAT task 28 preannotation import
- `2026-11-15` `8c0bab3` docs(openspec): record 10w06 review and 10w04 task
- `2026-11-15` `5fac85a` docs(openspec): record 10w04 review and UI restore
- `2026-11-15` `79ae8dd` docs(openspec): record reviewed-label retraining
- `2026-11-15` `fc32d35` docs(openspec): record reviewed model re-vectorization
- `2026-11-15` `6938af8` docs(openspec): record short-fragment deletion pattern
- `2026-11-15` `c49f1b8` docs(openspec): record length filtering and task31
- `2026-11-15` `d3ac25c` docs(openspec): add CVAT task notes
- `2026-11-15` `b1aa759` docs(openspec): record task31 retention and target ambiguity
- `2026-11-15` `af1abd1` docs(openspec): record final all-red-fault model
- `2026-11-15` `b92dbb2` docs(openspec): record line-level filter and task32
- `2026-11-15` `b7184f8` docs(openspec): record final review and SHP export
- `2026-11-15` `7222e2d` docs(openspec): record encrypted-sheet pixel delivery
- `2026-11-15` `897b7aa` docs(openspec): record MapGIS Java SDK red layers
- `2026-11-15` `92bb265` docs(openspec): record three red fault types
- `2026-11-15` `ffe62a0` docs(openspec): confirm strike-slip type and auto preclassification
- `2026-11-15` `89bcc3c` docs(openspec): add three-type CVAT tasks
- `2026-11-15` `f7e36d6` docs(openspec): record final fault types
- `2026-11-15` `6a5209a` docs(openspec): record typed delivery QA
- `2026-11-15` `c1d2d9c` docs(openspec): record MapGIS SDK typed screenshot
- `2026-11-15` `859adf7` docs(openspec): record explicit arrowheads fallback
- `2026-11-15` `2aee4ec` docs(openspec): record slip zoom screenshot
- `2026-11-15` `51e2f06` docs(openspec): record single-barb slip arrow
- `2026-11-15` `afb17eb` docs(openspec): accept final slip arrow style
- `2026-11-15` `0479e66` docs(openspec): record failed 250 line symbol experiment
- `2026-11-15` `0c04fb0` docs(openspec): record failed point symbol experiment
- `2026-11-15` `a924bf0` docs(openspec): record empty symbol 85
- `2026-11-15` `67683f7` docs(openspec): record symbol85 library mismatch
- `2026-11-15` `affc688` docs(openspec): switch slip class to symbol 85
- `2026-11-15` `b4e5cc4` docs(openspec): record symbol85 class render failure
- `2026-11-15` `07681aa` docs(openspec): verify exact mapgis library path
- `2026-11-15` `e119e6d` docs(openspec): record symbol85 class render failure again
- `2026-11-15` `d030cab` docs(openspec): record docker MapGIS library path and sync
- `2026-11-15` `31eb0ff` docs(openspec): record container color crash after sync
- `2026-11-15` `668fda5` docs(openspec): record docker SDK runner screenshot
- `2026-11-15` `5f0e476` docs(openspec): unify MapGIS SDK to docker runner
- `2026-11-15` `bc1e179` docs(openspec): record symbol85 symbolSpace test
- `2026-11-15` `a28c81f` docs(openspec): record one-item 85 failure
- `2026-11-15` `fc27a5d` docs(openspec): create attribute-based red fault classes
- `2026-11-15` `6d99daa` docs(openspec): generate thematic mapx
- `2026-11-15` `67e4500` docs(openspec): record symbol85 Y scale fix
- `2026-11-15` `2c9cc61` docs(openspec): set symbol85 Y20 single barb
- `2026-11-15` `d2cb387` docs(openspec): close model-mapx-display loop
- `2026-11-15` `3ab6cf3` docs(openspec): package P0 delivery and symbol installer
- `2026-11-15` `8272b3b` docs(openspec): start 10w03 red inference
- `2026-11-15` `853ebc9` docs(openspec): 10w03 vectorization progress
- `2026-11-15` `477cb56` docs(openspec): upload 10w03 CVAT preannotation
- `2026-11-15` `981bd0b` docs(openspec): upload 10w03 color recall v2
- `2026-11-15` `4c82b30` docs(openspec): close 10w03 mapx delivery
- `2026-11-15` `8a11fce` docs(openspec): verify 10w03 desktop preview
- `2026-11-15` `a26ec18` docs(openspec): record 10w01 inference and CVAT block
- `2026-11-15` `468f198` docs(openspec): record CVAT data init block
- `2026-11-15` `d8a6717` docs(openspec): upload 10w01 CVAT task
- `2026-11-15` `a96047b` docs(openspec): codify red line vectorization core rules
- `2026-11-15` `b684243` docs(openspec): add cvat clicktrace compose setup
- `2026-11-15` `2c2c8fa` docs(openspec): close 10w01 mapx delivery
- `2026-11-15` `b6879fd` feat(geoscan): add redline GPU-train CPU-infer validation
- `2026-11-15` `5d1978e` feat: store the basemap raster inside the MapGIS 10 geodatabase
- `2026-11-16` `b923787` docs(openspec): plan the MapGIS 10 raster .NET API lookup
- `2026-11-16` `f88f90c` fix(mapgis10): discover the Windows raster .NET API by capabilities
- `2026-11-16` `b5e18c6` chore(license): rotate the Ed25519 public key
- `2026-11-16` `3323b3c` docs(openspec): validate redline CPU inference on 5w holdout
- `2026-11-16` `73e9b7b` feat: georeference the sheet to EPSG:4326 with GDAL
- `2026-11-16` `5a0fc1e` docs(openspec): add 250w red-only mixed training plan
- `2026-11-16` `0c8f69e` docs(openspec): record final redline CPU and 250w results
- `2026-11-16` `2edd4ce` docs(openspec): add fault type classifier change
- `2026-11-16` `067154b` feat: type red faults from their printed symbols and theme the line layer
- `2026-11-16` `e3eea0b` fix(mapgis10): draw the fault types with the 250 symbol library
- `2026-11-16` `824f2b3` feat(mapgis10): draw compress-torsion faults with self-made paired teeth
- `2026-11-16` `a50e053` fix(mapgis10): compress-torsion is 3 red strokes on one side
- `2026-11-16` `964ecc8` fix(mapgis10): group the compress-torsion strokes at the line midpoint
- `2026-11-16` `3fbc746` fix(mapgis10): scale the compress-torsion strokes down by four
- `2026-11-16` `97194f9` fix(mapgis10): halve the compress-torsion strokes again
- `2026-11-16` `524f3a1` fix(mapgis10): double the strike-slip barb size
- `2026-11-17` `896acc4` feat: draw a red-only GSFA preview of typed faults
- `2026-11-17` `21afaff` feat(mapgis10): draw strike-slip, reverse and compress marks on _FAULT_TEETH
- `2026-11-17` `7dc5719` feat: update license and protected model packaging
- `2026-11-17` `8595111` feat: bind Linux licenses to machine-id
- `2026-11-20` `3b9374c` feat: harden license wrap and MapGIS convert for frozen builds
- `2026-11-20` `fdcad9e` fix: restore point templates when legend kinds are reconciled
- `2026-11-20` `6bdd1ec` docs: require CPU classifiers even when the legend has no point symbols
- `2026-11-22` `771e17b` docs(openspec): hand over redline fault type work 2026-11-22
- `2026-11-22` `db9b862` docs(openspec): mark 2026-11-22 handover as docs-only
- `2026-11-23` `f2e9719` docs(openspec): add normal_fault to redline taxonomy
- `2026-11-23` `c640e78` docs(openspec): add second normal fault
- `2026-11-24` `959eccb` docs(openspec): confirm seed50 review
- `2026-11-24` `226a001` docs(openspec): record symbol detector negative result
- `2026-11-24` `b3ece38` feat: add dual-field fault style without overwriting fault_type
- `2026-11-29` `0c44576` feat:add ocr for text
- `2026-12-07` `23fe447` feat: topology rebuild, veins, contours, georef confirmation and OCR rule packs
- `2026-12-07` `523bc63` docs(openspec): switch 03 area route to vtracer-first
- `2026-12-08` `c13f14a` feat: switch e2e redline CI from 02.jpg to 03.jpg
- `2026-12-10` `296e153` feat: PP-OCRv5 server recogniser and plain unit codes
- `2026-12-10` `fb7f56f` Merge branch 'feat/ocr-server-rec' into main
- `2026-12-10` `6c679d1` docs(openspec): record the CPU OCR engine comparison
- `2026-12-10` `7b3f2ff` docs: correct the OCR comparison with the all-text result
- `2026-12-10` `0dcaa55` feat: lock code candidates to the confirmed legend
- `2026-12-10` `bc82b7d` fix: drop a bad corner OCR and still prefill three GCPs
- `2026-12-11` `c680192` fix: accept signed licenses when the container has no machine id
- `2026-12-10` `4ca7a89` feat: confirm geology lines before the watershed; faults cut and bound units
- `2026-12-16` `8e7224e` feat: let a person pick the chain: original CPU, lines first, or GPU SVG
- `2026-12-10` `ec195aa` feat: take contours, spot heights, green overprint and black frames off the map first
- `2026-12-16` `608a098` feat: rebuild contours into whole lines and read spot heights more fully
- `2026-12-16` `74804f4` feat: a height model from the spot heights, held level along the contours
- `2026-12-16` `5a928cf` feat: a person's check of spot heights and contours, used by the DEM
- `2026-12-21` `c450317` feat:add contour module
- `2026-12-21` `014c2da` Merge remote-tracking branch 'origin/feat/confirm-lines-before-watershed-2'
- `2026-12-21` `ebd1a98` fix: Python-only starred unpacking Cython cannot compile in print_layers
- `2026-12-22` `f20b8e9` fix: judge GPU contacts by colour evidence and stop cut-off tiles early
- `2026-12-22` `050c16c` feat: the GPU step answers with geological lines or not at all
- `2026-12-22` `70da719` feat: trace faint contours at multiple scales and replay human review of joins
- `2026-12-22` `98ed9c5` fix(ci): run sheet 03 redline checks without the dataset mount
- `2026-12-23` `0f640e9` feat: 定位原图高程测点并复核跨注记的等高线接缝
- `2026-12-23` `7382c17` feat: 在图例配对前应用地质 OCR 规则并保留原始读法
- `2026-12-26` `cd74dc1` feat: 沿原图棕墨追踪等高线末段并恢复遮挡处接缝
- `2026-12-28` `b858267` feat: 分割地质图文字笔画并保护线条和符号，另存净化底图

### `postgiscli`

- 提交数：`38`，区间：`2026-06-29` 至 `2026-12-15`
- `2026-06-29` `d4fd258` feat: update Dockerfile and skill documentation
- `2026-07-06` `818e32e` ci: add open code review pipeline
- `2026-07-06` `9da7961` ci: retry alpine package install
- `2026-07-08` `7449ae5` feat:add docker env
- `2026-07-20` `14e33a3` chore: sync local changes 2026-07-20
- `2026-09-02` `02d04df` ci: add validate and docker build stages for postgiscli
- `2026-09-02` `6e29492` ci: use domestic registry mirrors for job images
- `2026-09-02` `1cda9b4` ci: runner pull_policy if-not-present to avoid registry hang
- `2026-09-02` `95d5e3d` ci: switch to domestic apt/pip/npm mirrors for build isolation
- `2026-09-02` `69e1159` ci: retest with domestic mirrors
- `2026-09-02` `5d2513a` ci: probe validate output
- `2026-09-02` `0e2d04d` ci: add --break-system-packages for PEP668 on alpine pip
- `2026-09-02` `8940aec` ci: observation run
- `2026-09-02` `18a57f0` ci: enable ocr review with api key
- `2026-09-02` `32c59a8` ci: install bash in docker build job via domestic apk
- `2026-09-02` `f3a193c` ci: drop docker:build, use compose.ci build recipe for monorepo
- `2026-09-02` `c4719de` ci: re-run pipeline test
- `2026-09-02` `292fd00` ci: demo full pipeline flow
- `2026-10-26` `8a0c619` feat(routing): 新增省级 pgRouting 建图命令与预检台账
- `2026-10-26` `0d2e7ef` build(docker): 镜像内置 MapGIS 10 工具与 vtracer，安装后清理源码树
- `2026-10-26` `9fd7676` docs(openspec): 补充 openspec skills 流程图与配置
- `2026-10-26` `2f95c8f` ci: 全链路切换国内镜像与源（GitLab 内网无代理）
- `2026-10-26` `193e18c` ci: 分支推送只审本次 push 区间，避免长分支整包送审
- `2026-10-26` `2de8da9` ci: 增加 PostGIS 服务连库环境测试
- `2026-10-26` `3ef925d` ci: 代码审查模型切换为 DeepSeek
- `2026-11-17` `3791d24` build: update protected postgiscli image
- `2026-11-19` `bdbbcba` build: remove vtracer dependency from postgiscli
- `2026-12-06` `f13423e` postgis-cli 技能：新增按区统计脚本，不常用内容拆到 references
- `2026-12-06` `b5ac8d7` postgis-cli 技能：去掉本机数据来源，zone-count 按库表自动识别城市
- `2026-12-06` `303b2d5` postgiscli 0.1.4；postgis-cli 技能标记版本 1.1.0
- `2026-12-06` `81f88c2` postgis-cli 技能：只想查看/预览上传文件时交给 upload-data-inspector
- `2026-12-06` `25560b8` 镜像内置 dwg2dxf：多阶段编译 LibreDWG 0.15，只拷贝可执行文件
- `2026-12-07` `9b57fa4` postgis-cli 技能：zone-count 改为显式传表，不再按城市猜表名
- `2026-12-07` `11bdd77` docs(postgis-cli): guide brand/name counts to a SQL query instead of web scraping
- `2026-12-07` `b1fb390` feat:add dockerfile & gitlab ci
- `2026-12-08` `c8425f7` docs(postgis-cli): generic guide for finding admin boundary tables
- `2026-12-11` `7014835` zone-count：按 --city 自动限定统计范围
- `2026-12-15` `7b6a18c` feat: 增加保护版 wheel 构建，镜像不再拷贝源码

### `3dtiles_cli`

- 提交数：`29`，区间：`2026-06-24` 至 `2026-12-11`
- `2026-06-24` `419d211` Initial 3dtiles_cli implementation
- `2026-06-25` `8668da7` feat: improve vector texture export defaults
- `2026-06-25` `aac3aa3` feat:add docker env
- `2026-06-25` `3b634c2` feat:add gitignore
- `2026-06-26` `7373887` feat: use ogr2ogr for shapefile vectors
- `2026-06-26` `14ad61d` env: update docker env
- `2026-07-03` `92b46e9` feat: add OBJ split tiling and geology mesh support
- `2026-07-06` `9904a78` ci: add open code review pipeline
- `2026-07-06` `70aedb8` ci: retry alpine package install
- `2026-07-08` `a480ea9` feat: add docker env
- `2026-07-16` `12ff913` fix: preserve OBJ UV coordinates without textures
- `2026-09-20` `726a5a2` feat: add arnis voxel-city 3D Tiles export
- `2026-09-20` `63b6d36` feat:add docker package
- `2026-09-24` `2e46d69` feat: use arnis voxel LOD meshes instead of box proxies
- `2026-09-25` `22c6d4a` feat: pack multi-LOD arnis leaves and share per-layer atlas
- `2026-09-29` `f78208a` feat: default arnis tiles to coarse LOD packing and Draco compression
- `2026-10-26` `71678ca` chore(vendor): 将 gltf-transform 的 sharp 运行时切换为 Linux x64
- `2026-10-26` `278e7d2` ci: 全链路切换国内镜像与源（GitLab 内网无代理）
- `2026-10-26` `bc22259` ci: 分支推送只审本次 push 区间，避免长分支整包送审
- `2026-10-26` `6acfbcd` test: 接入 pytest 编译/单测作业并修正 convert 返回契约断言
- `2026-10-26` `33a2710` ci: 代码审查模型切换为 DeepSeek
- `2026-10-27` `2b9c844` docs(skill): drop arnis export surface after arnis-cli retirement
- `2026-11-10` `d4d13d8` feat: 无 ifcopenshell 时用 assimp 把 IFC 转 OBJ 再切片
- `2026-11-10` `bef1644` feat(ifc): 纯 Python 提取 IFC 楼层/构件/属性，输出 ifc_metadata.json
- `2026-11-10` `e71e970` feat(ifc): 支持 ifcopenshell 完整切片 + 内核可配置
- `2026-11-17` `4df9632` feat: add protected wheel build pipeline
- `2026-11-19` `2b76fa4` build: include rvt category textures in docker context
- `2026-12-10` `146ae1c` feat(rvt): 支持开源 rvt-rs 转 3D Tiles，并补 OBJ 空间 LOD 与 IFC 显示色
- `2026-12-11` `2d532cb` fix: 命令行输出强制 UTF-8，中文图层名不再让转换报错

### `geomoder_cli`

- 提交数：`19`，区间：`2026-07-03` 至 `2026-12-11`
- `2026-07-03` `0ed380a` Initial geomoder_cli import
- `2026-07-06` `ac74a68` ci: add open code review pipeline
- `2026-07-06` `27d4f0f` ci: retry alpine package install
- `2026-07-08` `d54ae27` feat: add docker env
- `2026-07-16` `1341aca` feat: improve geological volume modeling pipeline
- `2026-07-17` `7559bce` Fix optional Docker dependencies
- `2026-10-26` `e31e718` fix(docker): 把 gempy 运行依赖并入默认依赖并移除 opt extra
- `2026-10-26` `de9938b` ci: 全链路切换国内镜像与源（GitLab 内网无代理）
- `2026-10-26` `24d453e` ci: 分支推送只审本次 push 区间，避免长分支整包送审
- `2026-10-26` `c3ebc6d` test: 接入 pytest 编译/单测作业并同步 voxel writer 断言
- `2026-10-26` `2aa73a7` ci: 代码审查模型切换为 DeepSeek
- `2026-11-17` `7567066` feat: add protected wheel build pipeline
- `2026-12-11` `dc11d01` fix: 钻孔分段底面高于顶面时报错，不再悄悄对调
- `2026-12-11` `7f802eb` feat: geomoder-cli 技能加入三维地质查看器模板和站点脚本
- `2026-12-11` `1e88fac` fix: 中文层名原样写入 OBJ/MTL，命令行输出强制 UTF-8
- `2026-12-11` `a441ca0` fix: 地质查看器透明与剖面显示、按主层分层的数据整理规则
- `2026-12-11` `bd88642` fix: 坐标系未知且没有位置时，build-site 列出全国各中央经线作候选
- `2026-12-11` `202b8da` feat: 新增 inspect table，原样读出钻孔 Excel/CSV 的全部工作表
- `2026-12-11` `1892fb5` docs: 技能推荐流程里先定坐标模式再建模

### `mapgis67_cli`

- 提交数：`10`，区间：`2026-07-29` 至 `2026-11-17`
- `2026-07-29` `63821d0` Add MapGIS67 CLI writers and tests
- `2026-07-29` `5fe3d22` Add specifications, skills, and support scripts
- `2026-07-30` `128320f` feat:add ui control  mapgis67
- `2026-08-11` `654db19` Add WAT to WT conversion workflow
- `2026-09-21` `818fe7a` Record the palette colorNo mapping route so it is reproducible
- `2026-09-21` `54ee26a` Recreate stale GVFS mount symlink
- `2026-09-28` `3cbf41d` feat:add origin data
- `2026-09-28` `2230748` feat:updatae skill
- `2026-10-26` `c8a4bbb` docs(skill): 补充中国 1:250 万与世界 OF5529 配色映射
- `2026-11-17` `997060f` docs: update mapgis67 skill palette


## gisagent/

### 本轮状态

- 来源：`/home/maptex/Code/xcsmartdatabase/gisagent` Git log
- 统计区间：2026-06-10 至 2026-12-31
- 本轮累计 `619` 条提交
- 最近更新日期：`2026-12-31`

### 提交列表

- `2026-06-10` `5725df5` fix: flatten grouped skills in docker user runtimes
- `2026-06-10` `78b6aa5` merge: phase2 user runtime sandbox
- `2026-06-10` `596a4e7` fix:uplaod large file
- `2026-06-10` `0f374fc` 优化对话容易卡死问题
- `2026-06-10` `c67d890` Merge branch 'main' of http://code.maptex.top/xcsmartdatabase/gisagent
- `2026-06-10` `36a9f82` 分享社区时可以选择技能
- `2026-06-10` `ab86583` fix: error url make error
- `2026-06-10` `e3074db` fix: harden web server and sse runtime stability
- `2026-06-11` `a578463` 收藏改成点赞
- `2026-06-11` `d9857bb` Merge branch 'main' of http://code.maptex.top/xcsmartdatabase/gisagent
- `2026-06-11` `1ac9c50` 优化对话和修改解绑逻辑
- `2026-06-14` `ebb9491` feat(gis): configure enterprise wechat community qr
- `2026-06-14` `9fdaf7f` feat:add e2e test for http and https
- `2026-06-15` `b3c2843` 优化对话，添加帮助链接
- `2026-06-15` `2bad330` Merge branch 'main' of http://code.maptex.top/xcsmartdatabase/gisagent
- `2026-06-15` `98022c1` 合并代码
- `2026-06-16` `d270dcd` 优化做同款
- `2026-06-16` `b7c38ef` feat:add e2e test
- `2026-06-16` `20b55aa` 更新社区浏览计数
- `2026-06-16` `da37f63` Merge branch 'main' of http://code.maptex.top/xcsmartdatabase/gisagent
- `2026-06-17` `1d1b3f3` fix: correct help docs link
- `2026-06-17` `d7ed165` 优化对话的效率和状态管理
- `2026-06-17` `e31ff81` Merge branch 'main' of http://code.maptex.top/xcsmartdatabase/gisagent
- `2026-06-18` `a4e71e4` 输入框自适应
- `2026-06-18` `2e183db` fix: redirect webui routes to services path
- `2026-06-23` `b03beb7` Update community QR image
- `2026-06-25` `a092857` chore: sync workspace changes
- `2026-06-28` `f8c518f` feat: add user analysis dashboard exports
- `2026-06-28` `4d59e98` test: add qwen30b regression tooling
- `2026-06-29` `8f0344f` feat: add qwen30b distillation scripts and update tests
- `2026-07-03` `94cadec` Fix auth metadata and tool call display
- `2026-07-03` `6043652` feat:add openspec and test for small llm
- `2026-07-03` `b599eab` fix: restore code to mergetool
- `2026-07-04` `d86e067` feat: 更新用户分析功能
- `2026-07-06` `3abaf5a` Revert "feat: 更新用户分析功能"
- `2026-07-06` `d859863` Add GIS attachments and daily web logs
- `2026-07-06` `7999689` Revert "feat: add user analysis dashboard exports"
- `2026-07-07` `ea1b9ad` feat: add forced password reset flow
- `2026-07-17` `a2d95fe` feat: add session file archive download
- `2026-07-22` `04a339e` feat: add GIS Agent license enforcement and console
- `2026-07-22` `8b0a354` chore: restore agent config
- `2026-07-22` `607eb3d` chore: add license console signing keys
- `2026-07-22` `3f95549` feat:update wechat
- `2026-08-09` `6c73776` feat: update docker license packaging and wechat assets
- `2026-08-17` `5b48149` feat: improve registration and session rename UX
- `2026-08-17` `8de259b` fix: restrict session file downloads
- `2026-08-17` `f1eee5c` feat:add doc for code use right
- `2026-08-21` `2a34a27` feat: allow editing invite code usage limits
- `2026-08-24` `506aa19` fix: localize auth error messages
- `2026-08-25` `fa1627c` feat: remember user session mode and model
- `2026-08-25` `e658546` fix: refresh unavailable preferred model
- `2026-08-25` `cdda881` feat:add docker config replace
- `2026-08-26` `97f5454` fix: update preferences from archived sessions
- `2026-08-26` `a77d274` Expose provider catalog for Claude agent models
- `2026-08-27` `9cba15b` Fix qwen prompt bootstrap for bind mounts
- `2026-08-27` `5746ed3` Clean up failed docker agent startups
- `2026-08-27` `384780d` Clear agent binding after failed session startup
- `2026-08-27` `9ab4c22` Stop runtime after failed web session create
- `2026-08-27` `2db5575` feat:update wechat picture
- `2026-08-27` `3ffb45e` chore: bilingualize user-facing errors
- `2026-08-28` `9afe810` fix: set utf8 charset for error responses
- `2026-08-30` `87fe539` feat: remove  wechat text
- `2026-08-31` `a13f429` feat: pass whitelisted env vars to ACP agents
- `2026-08-31` `2bdafe6` chore: add postgis service cli dir to startup path
- `2026-08-31` `54e17a4` docs: clarify postgis service cli env passthrough
- `2026-09-01` `90dc65e` feat: add admin session HTML preview
- `2026-09-01` `3fd11cb` feat: soft delete sessions with admin purge
- `2026-09-01` `096115c` feat:add dynamic rotate key
- `2026-09-02` `d80f05b` chore: unify concurrent session limit
- `2026-09-03` `777ffc7` feat:add secrets key for agent acp
- `2026-09-09` `38fd1f3` Revert "feat:add secrets key for agent acp"
- `2026-09-09` `9b9ccb9` feat: pass env-backed provider keys to ACP agents
- `2026-09-11` `99aae7e` feat:change gisagent env for precess param
- `2026-09-13` `23f869f` gisagent: finalize agent runtime configuration
- `2026-09-14` `dea4366` merge: sync latest main while preserving local agent config
- `2026-09-14` `d8bf84b` feat:change docker env
- `2026-09-14` `9193617` refactor: remove hardcoded runtime behavior
- `2026-09-14` `61764c0` merge: sync GitLab updates while preserving local runtime logic
- `2026-09-14` `7f841d5` fix: localize file limit messages
- `2026-09-17` `fae1daa` feat:change homepage style
- `2026-09-17` `e9aebeb` feat:add custom skill & mcp code
- `2026-09-17` `14b0d26` revert: restore agent-manager runtime env handling
- `2026-09-20` `6cf221e` feat: extract customizable GIS homepage overlay
- `2026-09-20` `1426f96` feat: raise community publish asset size limits
- `2026-09-22` `9f01df0` feat: add product /lib map engines and admin list paging
- `2026-09-22` `e0c99e9` feat: switch product Cesium engine to 1.122
- `2026-09-22` `4cd0731` env:add wechat readme for qr
- `2026-09-29` `f9746de` feat: add themed GIS homepage showcase cases
- `2026-09-29` `f20b40f` feat: rename homepage hero title to MapGIS Agent时空智能体
- `2026-09-29` `30bc456` feat: add terms and privacy links on login and register
- `2026-09-30` `02315bc` feat: enrich homepage showcase remix prompts
- `2026-09-29` `78b3619` feat:update wechat jpg
- `2026-10-08` `b058c9b` feat:update docker env
- `2026-10-10` `b0fc1df` feat: add website WeChat login and conversation navigation
- `2026-10-10` `ab52ad6` fix: resume WeChat login after top-level callback
- `2026-10-10` `d4b98e1` fix: move WeChat binding form into login column
- `2026-10-10` `57c6414` feat: add WeChat profile and account settings
- `2026-10-12` `8cc0783` fix: polish GIS UI and persist WeChat avatars
- `2026-10-12` `5e09317` feat:update wechat qr
- `2026-10-21` `55a555d` feat: package Atlas Earth and support ranged static assets
- `2026-10-21` `b1c8be9` Merge remote-tracking branch 'origin/main'
- `2026-10-21` `f735733` feat:update qr
- `2026-10-22` `ca87450` fix: range-serve admin previews and add account binding
- `2026-10-22` `6a8ed26` feat: add map style details to fabric and poster prompts
- `2026-10-22` `092c487` feat: update Atlas runtime bundle and context workers
- `2026-10-22` `a3e0b87` fix: reuse registered SMS copy for phone bind
- `2026-10-23` `da34d3b` feat: refresh Atlas bundle and context worker hashes
- `2026-10-23` `8223b6b` chore: drop unused Atlas overture worker hashes
- `2026-10-23` `394169a` feat: update Atlas mesh worker hash
- `2026-10-23` `3918709` feat: refresh Atlas runtime bundle
- `2026-10-26` `6a015e5` chore(wechat): 更新微信群二维码与群链接（2026-10-25）
- `2026-10-26` `68cb704` chore: serve MapLibre 5.24.0 from /lib
- `2026-10-26` `ab1e268` test: add EXPECT_MODEL gate and record MiMo-V2.6-Flash regression
- `2026-10-27` `712f11e` feat: add Arnis lib and drop voxel 3D Tiles prompts
- `2026-10-28` `009c301` feat(lib): update Atlas, Atlas Earth and Arnis runtime bundles
- `2026-10-29` `e0aba44` feat: support account/phone registration and fix GIS login redirect
- `2026-10-30` `aeb1704` feat: 首页案例与典型应用改版、墨刊/霓夜主题、静态路径解码修复
- `2026-10-30` `3bc33ed` perf(skills): 技能市场加速——剪枝扫描、缓存与前端先显示后刷新
- `2026-10-30` `ee8254e` feat(lib): 新增本地 MapLibre 字形 PBF（lib/fonts）
- `2026-10-30` `0766ff7` fix(gis): teleport neon sidebar session menu and restyle it
- `2026-10-30` `fb9ce33` feat:add unit test && download img suffix
- `2026-11-03` `be5f41f` chore(lib): 更新 Atlas Earth / Arnis 构建产物
- `2026-11-03` `455da32` perf+feat(gis): 页面切换与社区加速、浅色/深色主题对照霓夜提升
- `2026-11-03` `71a1594` chore(showcase): 移除代码未引用的 28 张旧案例图
- `2026-11-03` `987aa17` chore(lib): 更新 Atlas Earth / Arnis 构建产物
- `2026-11-03` `5a4228f` feat(gis): 新对话可选模式/模型，聊天页与新对话页选择器统一到输入框工具栏
- `2026-11-04` `7ef451d` feat(gis-home): 首页背景改为中国真实地形三维 + 矢量等高线
- `2026-11-03` `a31a927` test(e2e): 新增 4 个 agent 的用户级用例
- `2026-11-03` `a3ab9ec` test(e2e): 补齐换 agent 的重启要求与最终实测结果
- `2026-11-03` `d1c9a0d` fix(session): 建会话后按 runtime.user 对齐目录属主
- `2026-11-03` `ffcace6` test(e2e): 新增 hello-gis 技能链路用例 + suite:skills 入口
- `2026-11-04` `f3400ab` feat:add wechat qr
- `2026-11-08` `34311b4` feat(provider-connections): add connection catalog with spawn-time materialization
- `2026-11-08` `8de62b6` feat(web-ui): add the 模型连接 page with drag-to-bind
- `2026-11-08` `cee7af7` feat(gis-home): make the new-chat picker follow the bound connection catalog
- `2026-11-08` `0d2b337` test(docs): add the 32-cell agent x provider connection matrix
- `2026-11-09` `2d4a9da` revert: undo commits after 7ef451d and keep wechat assets
- `2026-11-09` `2212d08` feat: split model titles by slash and allow .hdb downloads
- `2026-11-12` `9766e63` fix: persist Agent env edits from the manager UI
- `2026-11-12` `6e2612f` docs: redraw points-module prototype around personal settings
- `2026-11-08` `37248a1` test(e2e): 支持龙芯（loong64）环境
- `2026-11-09` `9fc3b39` feat:update qr code
- `2026-11-10` `025233c` fix(e2e): 助手气泡选择器兼容流式渲染（.message-assistant 容器）
- `2026-11-12` `90f764e` feat:add wechat qr & test
- `2026-11-13` `711f41d` feat(gis-home): 将首页文案改为全时空智能体
- `2026-11-13` `0eebaf2` fix: 窄屏收紧首页与对话输入栏的模式模型控件
- `2026-11-13` `ca0c4d8` test(e2e): 每个技能用例超时统一为 5 分钟（含上传用例，全局兜底同值）
- `2026-11-13` `d821a51` test(e2e): 超时主动点停止按钮 + 留 45s 清理余量（配合 5 分钟超时）
- `2026-11-13` `50fe932` test(e2e): 分级超时——默认 5 分钟，SLD/ui-ux/重任务 10 分钟
- `2026-11-15` `783efe9` test(e2e): ui-ux-pro-max 单独放宽到 15 分钟
- `2026-11-15` `45e1079` feat:add wechat qr code
- `2026-11-16` `c13c564` feat: 新增对话积分计量与积分页面
- `2026-11-16` `360e1a9` feat: GIS 接入积分中心并补齐签到与用量接口
- `2026-11-16` `725c1bb` feat: 社区互动发放积分并补齐管理端总览冻结导出
- `2026-11-16` `750d7f0` feat: 新增会员套餐订单并接入会员中心
- `2026-11-16` `1c86528` feat: 完善积分签到会员体验并重构积分中心
- `2026-11-16` `3ba8a12` feat: 将后台首页重构为运营工作台
- `2026-11-16` `7eadde0` style: 积分会员弹层改走主题变量适配深色模式
- `2026-11-16` `7284444` feat: 下调积分发放默认值并迁移旧配置
- `2026-11-16` `40486a5` feat(manager): add knowledge base view and public ingest tab
- `2026-11-16` `f659166` feat:add agent env
- `2026-11-17` `16eaf4f` docs: 按线上实测下调积分发放默认值
- `2026-11-17` `dbb622c` Revert "feat(manager): add knowledge base view and public ingest tab"
- `2026-11-17` `3a21813` Merge remote-tracking branch 'origin/main'
- `2026-11-17` `8ae3244` docs: 归档阿里云积分试运行分析
- `2026-11-17` `805c92c` feat: 归一化 Qwen/MIMO 残缺 usage 并归档口径
- `2026-11-17` `28134c2` config: sync agent runtime presets (redact local license)
- `2026-11-17` `3dbb60c` feat: 将 Qwen/MIMO 积分口径对齐火山未缓存 input
- `2026-11-18` `4163a77` Revert "feat: 将 Qwen/MIMO 积分口径对齐火山未缓存 input"
- `2026-11-18` `8658fec` Revert "config: sync agent runtime presets (redact local license)"
- `2026-11-18` `2a6838e` Revert "feat: 归一化 Qwen/MIMO 残缺 usage 并归档口径"
- `2026-11-18` `35a6c69` Revert "docs: 归档阿里云积分试运行分析"
- `2026-11-17` `ee5bde2` feat: 会话列表展示生成中与完成状态
- `2026-11-18` `cb46c6b` feat: 采集 ACP usage_update 费用并修正取消轮次全 0 计量
- `2026-11-18` `be72b2b` feat: 恢复积分发放额为注册 500、签到 50、Pro 6000
- `2026-11-18` `0b9c8fb` feat: 修复站点可发现性（robots/sitemap/首页元数据/软 404）
- `2026-11-18` `8579c71` feat(points): 按 agent 取整轮 usage，补 Tokens/成本/次均列并修复取消轮计费
- `2026-11-18` `96f5b0b` feat:add arm64 env & agent config
- `2026-11-18` `f195685` chore: 移除未接线的 opencode 读库计量模块
- `2026-11-18` `238854f` feat: 产品名修正为「MapGIS Agent 全时空智能体」，侧栏改用短名
- `2026-11-19` `956859b` fix(gis): 移动端登录页露出底部注册入口
- `2026-11-19` `9bb05f3` fix(gis): 恢复移动端微信登录二维码原始裁切
- `2026-11-19` `f847c7c` feat: 按官方价计费并上调会员与发放额
- `2026-11-19` `f2dce3b` feat:add geo-discoverablity-p0
- `2026-11-19` `a381b7a` feat: 支持 seo/ 下任意静态文件在站点根级访问（站点验证文件）
- `2026-11-20` `09dd44a` feat(points): 空回复不计费并在切模型前压缩上下文
- `2026-11-20` `6b47913` chore(seo): 更新站点验证文件，新增搜狗，弃用旧百度文件
- `2026-11-20` `ccd5a78` chore(seo): 更新搜狗站点验证文件
- `2026-11-22` `92b09f2` feat:update wechat qr code
- `2026-11-23` `8008b69` fix(gis): 会话处理中禁止切换模式与模型
- `2026-11-23` `c85a49f` fix(points): 修复默认规则被自动补回、Claude 角色按真实模型计费与倍数显示
- `2026-11-23` `21f53d7` fix(gis): 会员权益对比表头补免费版列，修复列错位
- `2026-11-23` `f0ab6f6` fix(gis): 刷新时不再先闪出 SEO 静态页
- `2026-11-23` `e08dd30` fix(seo): 文档站删除 remote-sensing 页面，同步 sitemap 与首页内链
- `2026-11-24` `5e92850` fix(gis): 账户菜单积分与会员入口补齐图标
- `2026-11-24` `6a5c88a` fix: 手机号注册不再带上邮箱，后台支持按手机号搜索
- `2026-11-24` `25fe42d` fix(gis): 积分不足时撤回乐观消息并支持横幅内签到
- `2026-11-24` `1e69141` test: 补充模式/模型切换 Playwright 用例
- `2026-11-26` `9187b01` fix(gis): 删除做同款提示词后不再携带社区参考
- `2026-11-26` `02262b2` fix(gis): 修复账户面板内积分与会员弹层被误关
- `2026-11-26` `94a2cbf` Merge remote-tracking branch 'origin/main'
- `2026-11-26` `1a23cba` fix(gis): 首页按真实模型名显示 Claude/Qoder 倍数
- `2026-11-26` `f8500a5` feat(seo): 首页补充 og:image 与 twitter 卡片
- `2026-11-26` `33ca017` Merge remote-tracking branch 'origin/main'
- `2026-11-26` `0f78723` fix(seo): /gis 下资源型路径不再回落 index.html，未命中直接 404
- `2026-11-26` `9bdc433` fix(gis): 按 Codex 折叠对话执行过程
- `2026-11-26` `24da9c2` chore(agent): 启用 Qoder token usage 上报，Claude 默认模型固定 DeepSeek
- `2026-11-27` `49f9cf3` fix(points): Qoder usage 的 input 已包含 cache_read，归一化后再计费
- `2026-11-27` `0f771da` refactor(points): usage input/cache 归一化改为 Agent 配置项
- `2026-11-27` `ca454b1` fix(gis): HTTP 环境下社区复制链接可用
- `2026-11-27` `016cac0` fix(gis): Fable 现为 Kimi，模型选择器不再隐藏
- `2026-11-27` `64da6e5` fix(gis): 完善 Codex 式思考与工具步骤折叠
- `2026-11-27` `bc1800d` feat(points): Qoder 优先按 credits 计费（1 credit=5 分），无 credits 再回退 token
- `2026-11-27` `e36253c` fix(agent): 非法 mount 不再清空注册表，并移除 hello-mcp
- `2026-11-29` `28dd5cd` feat:add point error & agent.json
- `2026-11-29` `f5d43ac` feat:update qr code
- `2026-11-30` `bce9232` feat(points): 计量 v2，credit 优先、usage 归一化，修复积分计算 bug
- `2026-11-30` `055d068` chore(lib): 同步 arnis、atlas 最新构建产物
- `2026-12-01` `28549f3` feat(points): 优化积分管理界面，修复审查发现的计费与稳定性问题
- `2026-12-01` `c12e66e` feat(points): 按 Agent 上报的真实模型计价，Qoder 开启 token 上报
- `2026-12-02` `a815791` fix(runtime): 会话沙箱默认 8g 内存硬上限
- `2026-12-03` `4030e90` feat(gis-home): 应用案例新增“城市微缩沙盘”（diorama-city-map）
- `2026-12-03` `7b6eb87` fix(gis): 签到领取与会员订单弹窗放到顶层，Esc 只关弹窗
- `2026-12-03` `488a4c5` feat:add meoery limit test
- `2026-12-03` `e548975` fix(points): Claude 角色 id 优先按会话展示名匹配价格
- `2026-12-04` `8309a14` chore(lib): 同步 atlas 最新构建产物与 KTX2 贴图
- `2026-12-04` `530972b` Revert "chore(lib): 同步 atlas 最新构建产物与 KTX2 贴图"
- `2026-12-04` `3e57ea3` fix(web): /lib 只对带版本目录或 hash 文件名的产物长期缓存
- `2026-12-04` `4951b19` chore(lib): 重新同步 atlas 构建产物（修复卡死）与 KTX2 贴图
- `2026-12-04` `c912ea6` chore(lib): 同步 atlas 构建产物（瓦片构建提速、宽窄路交接渐变）
- `2026-12-04` `169db5f` chore(lib): 同步 atlas 构建产物（道路路口高度衔接、瓦片构建再提速）
- `2026-12-04` `111f4d6` feat(gis): 认识产品改为配置式静态画册路由
- `2026-12-04` `106ec45` Add offline skill-data contract tests for compose, package, and resolver.
- `2026-12-05` `b95925b` feat(home): 优化双时相和空间站过境案例提示词；新增技能效率报告
- `2026-12-05` `f6d1598` docs: 效率报告补充案例 6、14、39、41 重跑结果
- `2026-12-05` `da58936` docs: 效率报告补充案例 10 夜光对比重跑结果
- `2026-12-05` `16aa261` docs: 效率报告补充案例 45 地图故事重跑结果
- `2026-12-05` `eb5199e` test(e2e): cap map wait and record local/aliyun playwright reports
- `2026-12-05` `c621777` feat(auth): add external website SSO with Khala adapter
- `2026-12-05` `e8437d5` test(cc-switch): 四平台交付回归脚本与测试记录
- `2026-12-05` `e7d5533` test(cc-switch): --remote 支持 user@host 与 SSH_ASKPASS；补三台实跑结果
- `2026-12-05` `4359290` atlas: 高架层次与桥下物件整理、校园操场
- `2026-12-05` `e0878d0` 报告补第二批技能优化（4.9）：天气、地名纠偏、历史地图、方块城市等 10 个案例重跑，黄鹤楼定位修正，description 压缩
- `2026-12-06` `4036eef` 报告：第三批 7 个案例复测与 biodiversity-map 修复（4.10）
- `2026-12-06` `f34c928` 报告：4.10 补其余 5 个技能修复结果
- `2026-12-06` `3ac271c` skills 编写准则与 skills-lint 移入 docs/skill-dev，新增 G1–G6 调用效率规则；更新效率报告
- `2026-12-06` `91a62b6` 效率报告：P3 完成（29 个技能补齐 G 规则）及核对中修掉的问题
- `2026-12-06` `2bbcb5b` 首页航班卡片改为美国本土（OpenSky 国内内陆无数据），描述去掉未实现的焦点视图；报告记录覆盖实测
- `2026-12-06` `aaad8a9` 首页地图海报案例改为北京（空间库无苏州数据）；报告记录海报优化与 postgis-cli 技能缺失
- `2026-12-06` `d716d1c` feat(sso): 外部站 SSO 身份显示名与绑定管理增强
- `2026-12-06` `d4f9338` 案例 49 提示词改为北京；报告补 postgis 技能优化结果
- `2026-12-06` `f6d8683` 报告：补 postgis 技能后续（进仓库、重装、字体规则、精简、案例 50 复测 26 积分）；还原 puppeteer 残留
- `2026-12-06` `5c7e830` 首页 AIS 卡片改为“全球航运 AIS 示意”（样本数据非实时）；报告记录 AIS 与机场 2025 数据更新
- `2026-12-06` `f553aee` 报告：diorama 武康路案例 39 积分/4 次 → 25 积分/1 次
- `2026-12-06` `72f7b83` 报告：案例 14 等值线平滑与加载速度优化，首页重跑 1 条命令 / 24 积分
- `2026-12-06` `cc03b8b` 报告：案例 14 限流处理与合并后重跑结果
- `2026-12-06` `45a0e0f` 报告：案例 15 海温陆地遮罩与默认网格，65 s → 4 s
- `2026-12-06` `be36e80` 首页新增“15 分钟社区生活圈”案例（community-life-circle-map，望京街道）
- `2026-12-06` `ac2c355` 更新 atlas 三维城市渲染：按 OSM 标签细化地面与街道设施
- `2026-12-06` `447115b` Add offline regression test for net.mjs keyed lookups and internal hosts
- `2026-12-06` `62f1768` Cover Tianditu offline lookups and exact-only recorded answers in net-offline test
- `2026-12-06` `086c742` net-offline test: national Overpass query must not use a city snapshot
- `2026-12-06` `1ee11de` net-offline test: hiking query keeps its own snapshot over a national one
- `2026-12-06` `d5d3182` test(e2e): stop screenshot waits from timing out finished cases; record 175 run
- `2026-12-06` `00c58b4` feat:add wechat qr code
- `2026-12-06` `399a818` 首页新增“零售选址与商圈分析”案例（retail-site-selection-map，望京咖啡店三候选点）
- `2026-12-06` `3ea3582` Merge remote-tracking branch 'origin/main'
- `2026-12-06` `e185821` report: 175 rerun after the offline deploy, 8/8 previously failing cases pass
- `2026-12-06` `ec9c576` feat(home): 首页新增“城市内涝淹没模拟”案例
- `2026-12-06` `927a03a` report: full per-skill time table with rerun column and totals
- `2026-12-06` `ccda127` feat(home): 首页新增“地形分析：坡度坡向视域”案例
- `2026-12-06` `433b901` e2e: browser offline mode, real WebGL, wait for the preview
- `2026-12-06` `fa425ab` 首页新增流域水文分析案例
- `2026-12-06` `0a1bd52` report: 175 browser-offline Playwright screenshots (first 14 cases)
- `2026-12-06` `401e8d5` 修复 atlas 步行广场与公园草坪重叠闪烁（如武汉首义广场）
- `2026-12-06` `97a2896` report: 175 browser-offline Playwright run, 52 screenshots and verdicts
- `2026-12-06` `c15f33d` 首页新增消防站覆盖与选址案例
- `2026-12-06` `06e7bc5` atlas 夜景：路灯打在外墙上的光只照到底层并按楼拉开强弱，低层街区不再整片暖黄
- `2026-12-06` `8c2e13a` test(e2e): 补 6 个新技能集成测试，默认地区用武汉
- `2026-12-06` `fb55af0` report: 175 browser-offline retest after the Open-Meteo and style fixes
- `2026-12-06` `2d86a60` report: Hong Kong upload case renders offline after the check-style fix
- `2026-12-07` `b0e9e1c` fix(gis): 正式站「认识产品」恢复 WorkBuddy 外链
- `2026-12-07` `4cd8616` feat(home): 新增路网空间句法案例卡片
- `2026-12-07` `82c5c21` atlas：拖动时最低渲染分辨率从 0.5 抬到 0.69，减轻拖动中的锯齿和闪烁
- `2026-12-07` `2a8443b` feat(home): 全部案例中新增案例排最前（latest 序号，越新越靠前）
- `2026-12-07` `a7f0b36` feat(home): 新增人口密度三维六边形案例卡片
- `2026-12-07` `6865377` atlas 玻璃幕墙白天：朝下的反射映出街面、行道树和下方屋顶，俯视时玻璃塔不再近乎全黑
- `2026-12-07` `82bf517` fix(home): 新增案例放在所属分类靠前位置，去掉 latest 置顶
- `2026-12-07` `bee4561` feat(home): 新增空气质量实时与预报案例卡片
- `2026-12-07` `9c18929` docs(openspec): record session runtime CPU saturation incident
- `2026-12-07` `7cc612f` fix(community): 发布时复制 .gz/.bin/.spz/.pbf 等技能产物，并提示未带上的文件
- `2026-12-07` `a02910e` feat(home): 新增地质灾害易发性案例卡片
- `2026-12-07` `62e7fa4` fix(community): 发布不再加载超大 tool_calls，502 不再把 nginx HTML 铺进弹窗
- `2026-12-07` `a17fc72` config: 纳入 opencode 全局指令 AGENTS.md，禁止浏览器自验并限制单轮工具调用
- `2026-12-07` `c92257a` Track agent runtime configs and the global test flow.
- `2026-12-07` `8c937fe` docs(config): sync qoder AGENTS.md rules; gate offline-data rule
- `2026-12-07` `908cad9` atlas：拖动降档时画布平滑放大，消除方块锯齿
- `2026-12-07` `ed367cd` atlas：高分屏按物理像素出图，拖动时不再降到 CSS 分辨率以下
- `2026-12-07` `b6cff77` config: enable opencode web search and context compaction
- `2026-12-07` `f27f162` feat(home): 新增建筑日照与阴影案例卡片
- `2026-12-07` `08ea613` atlas：广州塔等电视塔画成白色钢网格，远处玻璃楼提亮
- `2026-12-07` `f39d872` atlas: tower looks from Overture part data, tinted glass curtain walls
- `2026-12-07` `c6cad93` atlas: infer roof colour/shape from labelled neighbours, same-named buildings match
- `2026-12-07` `30f7317` config: fill OpenCode context limits from vendor docs
- `2026-12-07` `68ae653` feat:add wuhan e2e test
- `2026-12-07` `0ef5e19` fix(runtime): 限制超大 assistant 输出并加会话护栏，避免主站 CPU 打满
- `2026-12-07` `54f8ced` fix(runtime): 输出上限改为增量计字节，修掉护栏自身的 O(n²) CPU 热点
- `2026-12-07` `75149b3` test(e2e): 4 用户同时 Qwen3.7 Plus 并发测试，验证主站在并发流式输出下可探活
- `2026-12-07` `37706d9` test(e2e): 修正 4 用户并发用例，本机 Qwen3.7 Plus 实跑通过
- `2026-11-16` `0973013` feat(manager): add knowledge base view and public ingest tab
- `2026-11-17` `0e2e126` feat(manager): move knowledge admin APIs into gisagent
- `2026-12-07` `5026c61` fix(gis): 认识产品默认走站内画册 /brochure/
- `2026-12-07` `3bf3f1e` fix(runtime): 会话上限只限制正在生成的对话；补齐 skills/ 集成测试
- `2026-12-07` `12a84d3` chore(config): keep only the four Docker agent presets
- `2026-12-08` `f20bf0c` fix(config): remove invalid OpenCode thinking overrides
- `2026-12-08` `68bbe93` atlas-earth: regenerate explore case thumbnails with the current renderer
- `2026-12-08` `9cdd620` home: refresh Atlas Earth showcase images with the current renderer
- `2026-12-08` `74af21e` config: cap model context at 200k so long sessions compact early
- `2026-12-08` `05d39e3` atlas: layers API (data vs effect layers), drop legacy query params
- `2026-12-08` `2903f9e` home: 新增屋顶光伏潜力案例，案例分类加“城市规划”
- `2026-12-08` `83df18d` atlas: remove legacy render branches; re-shoot explore scene images without haze
- `2026-12-08` `f67e003` Restore gis/src/lib/theme files moved by mistake in 83df18d
- `2026-12-08` `80d11cf` Add 地铁站 TOD 开发强度 homepage card (tod-station-map)
- `2026-12-08` `132d045` theme: 抽出共享令牌 theme/，前后台令牌统一；修复主色对比度与后台表格横向滚动
- `2026-12-08` `1bbf533` home: 补上 tod-station-map 卡片缺失的 todStationIcon 常量
- `2026-12-08` `85fefbe` theme: 默认浅色/深色主题对比度与状态色合规修复
- `2026-12-08` `3ace9bf` fix(config): default OpenCode to Volces coding endpoint
- `2026-12-08` `7deb291` fix(web): 流式回复收尾拼接改为线性，草稿落盘降频减负
- `2026-12-08` `3182714` theme: 浅色加深底色让卡片浮起、深色改海图蓝、主色蓝加青
- `2026-12-08` `03c9829` gis: 聊天页按主流对话产品重排
- `2026-12-08` `3ce270c` gis: 聊天页加重新生成、编辑后重发与可访问性
- `2026-12-08` `1ecb7e2` feat: add marketplace pending/claim and external SSO
- `2026-12-08` `17dbdb8` fix: define missing TOD station icon so GIS frontend typecheck passes
- `2026-12-08` `9d79776` theme: 字号刻度统一为 --fs-*，后台加面包屑、表头吸顶与 KPI 环比
- `2026-12-08` `8209511` perf(web): 修复 ACP 事件到浏览器热路径的 5 处高影响性能问题
- `2026-12-08` `0a69d0d` test: add Playwright portal simulation for marketplace events
- `2026-12-08` `ad8340c` perf(web): 文件列表回填只做一次、管理后台索引、SSE 背压、原生 CRC32
- `2026-12-08` `90ce19e` gis: 生成步骤改为业务说法，聊天区取消限宽
- `2026-12-08` `b33c34e` test: add Playwright card states for six marketplace events
- `2026-12-08` `ccb1974` gis: 搜索、技能、社区页细化
- `2026-12-08` `38a8672` Home showcase: replace atlas images with haze-free shots
- `2026-12-08` `e26253a` gis: 积分、会员中心与登录注册页细化
- `2026-12-08` `bb4e608` gis: 霓夜聊天页去卡片化，用户气泡改淡色描边
- `2026-12-08` `a15d381` theme: 霓夜首页卡片加深底板，社区筛选只保留分类一处高亮
- `2026-12-08` `ae47247` Merge branch 'theme-tokens-unify'
- `2026-12-08` `1e73dae` docs: require OpenAPI, tests, and docs for Playwright API cases
- `2026-12-08` `b88d2d3` web-ui: 后台页面统一 1180 宽，表格操作列单行不折行
- `2026-12-08` `50b93cd` test: add marketplace session chain and receipt-code contract
- `2026-12-08` `2c7b8ea` test: add session instances for six marketplace events
- `2026-12-08` `8a792c8` fix: cap assistant drafts at 1MB and honor license runtime limits
- `2026-12-08` `3c88c29` Merge branch 'codex/hubeiaihub-marketplace-sso'
- `2026-12-08` `e7ddec5` fix: drop duplicate todStationIcon after main merge
- `2026-12-08` `1a5a75c` test: split marketplace Playwright into Chinese top-level suites
- `2026-12-08` `ca8bae1` test: add protocol section 6 request and signature examples
- `2026-12-09` `60bfa54` feat(config): limit OpenCode model picker to eight approved models
- `2026-12-09` `a5c3ebd` feat(config): finalize eight-model OpenCode picker
- `2026-12-09` `572bf2f` Merge branch 'theme-tokens-unify'
- `2026-12-09` `1c716f9` feat(marketplace): unify app key and ship SSO/provision tests
- `2026-12-09` `4023272` chore(marketplace): keep local AppSecret copy out of git and images
- `2026-12-09` `2ca8c07` fix(upload): 上传文件返回 Agent 容器里能打开的路径
- `2026-12-09` `b5de489` fix(opencode): 禁用 question 工具，提问改为写在回复正文里
- `2026-12-09` `b3a0d9b` feat(sso): enter Hubei marketplace without keeping the old session
- `2026-12-09` `ac499c0` Add 城市热岛与地表温度 homepage card (urban-heat-island-map)
- `2026-12-09` `b4eaca4` Add 公交覆盖与路网密度 homepage card (transit-road-coverage-map)
- `2026-12-09` `2de9638` Add 城市扩张时序 homepage card (urban-expansion-map)
- `2026-12-09` `365726c` fix(sso): redirect Hubei enter to browser login page
- `2026-12-09` `f75a7ba` fix(sso): force cross-site /gis/ entry and real Hubei login page
- `2026-12-09` `00a74ab` fix(sso): parse nested Hubei openId and complete entry flow
- `2026-12-09` `90d9802` fix(sso): include redirect_uri in Hubei browser fallback
- `2026-12-09` `9b1defa` fix(sso): drop redirect_uri from Hubei browser fallback
- `2026-12-10` `0b4b7f5` feat(sso): support Hubei access-guide ticket exchange
- `2026-12-10` `3ddc2aa` docs(openspec): record portal app-management and OAuth2 prerequisites
- `2026-12-10` `007965f` feat(sso): add Hubei access-guide OAuth2 protocol
- `2026-12-10` `707c146` docs(openspec): record Hubei test app token auth failure
- `2026-12-10` `ad14b74` fix(sso): use portal username as Hubei OAuth2 subject
- `2026-12-10` `18576f3` feat(sso): enable JIT for Hubei OAuth2 portal login
- `2026-12-10` `1a1d983` fix(auth): grant register bonus on SSO login
- `2026-12-10` `9eabaf4` fix(auth): preserve SSO session when entering from portal
- `2026-12-10` `c3dd034` fix(auth): let authenticated cross-site /gis/ requests enter
- `2026-12-10` `4f697a7` fix(sso): allow Hubei JIT without portal email
- `2026-12-10` `ab74238` fix(auth): allow portal account switch on SSO enter
- `2026-12-10` `3b32eb6` fix(web): disable GIS index caching to avoid stale SSO loop
- `2026-12-10` `3710f49` fix(gis): check session before portal auto-enter redirect
- `2026-12-10` `6c5ad11` test(e2e): add portal OAuth flow simulation
- `2026-12-10` `26732e8` fix(auth): key Hubei identities by openId with username claim fallback
- `2026-12-10` `5e1053e` docs(openspec): align identity contract with openId key
- `2026-12-10` `c9d5d38` test(sso): pin real Hubei enter redirect and default to hubei-uaa
- `2026-12-10` `468a7c8` 首页新增土壤侵蚀评估案例
- `2026-12-10` `66ba35c` fix(points): 模型名含角色后缀时按最具体的价目规则匹配
- `2026-12-10` `e5d7112` fix(points): 展示名去掉括号角色后缀再匹配价目，角色 id 不再回退旗舰价
- `2026-12-10` `ddb4b33` fix(points): 前端倍率标签与价目提示对齐后端「最长通配规则优先」
- `2026-12-10` `7b3a5d8` gis-home: 首页分类标签栏支持滚轮横滑与悬停箭头
- `2026-12-10` `e4f7869` Merge branch 'theme-tokens-unify'
- `2026-12-10` `32e5f21` atlas: cap shadow coverage, merge far trees into one draw call per group
- `2026-12-10` `da19d8a` atlas: glass reflections follow what the data shows outside each wall
- `2026-12-10` `07541e7` docs(openspec): add Hubei wujie micro-app change for confirmation
- `2026-12-10` `6a2db67` test(sso): 补齐湖北进站契约与 Playwright 流程
- `2026-12-11` `640c996` gis-home: 首页应用案例按分类往下排
- `2026-12-11` `dc05b68` fix(web): 首页新对话模型列表改读当前 OpenCode 配置
- `2026-12-11` `0df19ae` fix(agent): use floating geoscan license in session env
- `2026-12-11` `a1f9741` fix(agent): resolve ${NAME} from secret files when process env is empty
- `2026-12-11` `0e1ec8b` refactor(web): 抽出新对话模型选择，spawn 前重读 agent.json
- `2026-12-12` `8832872` chore(atlas): 同步 atlas 构建（建筑调色板、夜景街灯光连片）
- `2026-12-13` `ae7e365` fix(license-console): encode Content-Disposition for non-ASCII filenames
- `2026-12-13` `ed17010` test(offline-32): r3 核实 + r4 复测，底图离线改写与海流全球网格
- `2026-12-13` `cd450c2` docs(offline-32): 三级离线验收口径 + 分支合并 runbook
- `2026-12-13` `a3458e4` docs(offline): 离线专题数据指引对齐 r4（全球海流网格 / 保护区合并快照 / 徒步时间预算）
- `2026-12-13` `79bcb43` docs(offline-32): 记录 32 个技能仓的合并结果与冲突处理方式
- `2026-12-13` `7a44705` test(offline-32): r5 合并后验收 31/32 + 2 条复测，29 页网关底图
- `2026-12-13` `3622ace` docs(offline-32): r5 报告补打包产物与包内核对
- `2026-12-14` `58a45fd` Merge branch 'theme-tokens-unify'
- `2026-12-14` `c173712` gis: 对话输入框窄时工具栏按钮不再重叠
- `2026-12-14` `b173823` Merge branch 'theme-tokens-unify'
- `2026-12-14` `ffc2cee` web-ui: 后台页头、表格、提示条等公共样式合并到 styles/admin.css
- `2026-12-14` `4219a86` Merge branch 'theme-tokens-unify'
- `2026-12-14` `dac39ae` test(offline-10): 12-14 接线技能断网用例（10 例）
- `2026-12-14` `dad4fa5` test(offline-10): 加 city-isochrone-map 用例（网关 isochrone 实测通过）
- `2026-12-14` `f0240ba` chore(config): switch OpenCode/Claude to Volces plan key/base
- `2026-12-14` `666c740` test(e2e): add Hubei marketplace homepage prototype with SSO demo
- `2026-12-14` `1a70685` feat(community): 后台「社区管理」案例集与卡片接口
- `2026-12-14` `f463270` Merge branch 'feat/community-showcase' into 'main'
- `2026-12-14` `ff1089b` feat:update qr code
- `2026-12-14` `c10ca6c` test(offline-10): 超时可配 + change-detection 提示补地点
- `2026-12-14` `640b1fb` gis: 对话回复里的链接在新窗口打开，不再覆盖当前对话页
- `2026-12-14` `89eded9` Merge branch 'theme-tokens-unify'
- `2026-12-14` `e42c4e9` test(e2e): dock portal prototype to community showcases
- `2026-12-14` `8eed465` feat:add e2e test for offline skills
- `2026-12-15` `ad026e7` 首页新增以图搜地案例
- `2026-12-15` `2c2679c` Merge branch 'theme-tokens-unify'
- `2026-12-15` `ac4a906` Atlas: clear haze near the camera and stop loading buildings far beyond full detail
- `2026-12-15` `df4d026` 首页新增国土空间双评价案例
- `2026-12-15` `26ea7cd` Merge origin/main into main
- `2026-12-15` `1ea0288` test(offline-all): 审计按产物复核 + 断言必须出页
- `2026-12-15` `a154d67` Add Atlas Roam free-roam city case to the home page
- `2026-12-15` `2ab7143` Atlas Roam: drone light show writes Chinese text
- `2026-12-15` `67bc34d` 首页案例：湖泊水体变迁（water-change-map）
- `2026-12-15` `5ca8108` Merge remote-tracking branch 'origin/main'
- `2026-12-15` `9d8cb79` test(offline-all): 记录预览 iframe 的运行时公网请求（L3 证据）
- `2026-12-15` `32b5507` test(offline-all): r9 全量 44 例（43 首轮 + stac 复测）+ 运行时请求只认预览 iframe
- `2026-12-15` `1b8c376` fix(community): send unpaid remix to marketplace product page
- `2026-12-16` `b1bd2d4` 对话步骤显示真实技能名，不再显示技能包目录或「匹配分析技能」
- `2026-12-16` `71ad196` Merge remote-tracking branch 'origin/main'
- `2026-12-16` `e1ddc6d` gis: 新人积分欢迎弹窗标题改为「欢迎加入 MapGIS Agent」
- `2026-12-16` `607b082` gis: 新人积分欢迎弹窗调整排版，按钮与正文拉开间距并撑满整行
- `2026-12-16` `cc50142` feat(knowledge-admin): 后台公共知识库文档管理（停用、删除、编辑、新版本替换、重建索引）
- `2026-12-16` `7a3260c` feat(knowledge-admin): 上传归属选择、改归属、后台知识源管理（第二阶段）
- `2026-12-16` `23097f5` feat(memory): 跨会话用户经验记忆自动附到提示词
- `2026-12-16` `9339647` fix(hello-mcp): 模板支持 Streamable HTTP（裸 POST /mcp），OpenCode 2.x 可连接
- `2026-12-16` `763f1e7` fix(acp): Claude 会话合并种子 .claude.json 的 mcpServers，Web UI 里能加载 MCP
- `2026-12-16` `e9cbdef` Merge branch 'feat/admin-knowledge-upload' into main
- `2026-12-16` `89a95ac` feat(knowledge-admin): 后台公共上传支持图片、CSV、TXT
- `2026-12-17` `8c82259` feat:add e2e test for skill
- `2026-12-17` `09554af` gis-home: 首页案例加「历史叙事」（figure-trajectory-map）
- `2026-12-18` `e4331bb` gis-home: 首页案例加「真实城市三维沙盘」（city-sandbox-map）
- `2026-12-18` `2f7e606` fix(community): keep remix on GIS instead of bouncing to the marketplace
- `2026-12-20` `68d2c71` feat:add wechat qr
- `2026-12-21` `1c18a48` fix(auth): preserve existing admin password across restarts
- `2026-12-21` `3efed6e` fix(marketplace): map portal free/max plans and repair free users
- `2026-12-21` `2afc9f4` docs(openspec): record portal entitlement plan API findings
- `2026-12-21` `ecdb5a7` feat(points): 签到奖励按会员区分：免费 80 / Pro 120 / Max 160
- `2026-12-22` `4522f7a` fix(sso): use production Hubei provider name 中地智能体
- `2026-12-22` `b209bd0` fix(sso): keep Hubei provider display name; app name is 中地智能体
- `2026-12-22` `36a43fc` gis-home: 首页案例加「生态系统碳储量与变化」（carbon-storage-map）
- `2026-12-22` `856c030` Merge remote-tracking branch 'origin/main'
- `2026-12-22` `ab6284b` 首页应用案例新增 CityWalk 城市漫步，更新杭州旅游景点分布示例
- `2026-12-22` `b127aee` gis-home: 首页案例加「风光资源评估与电站选址」（wind-solar-siting-map）
- `2026-12-22` `049fe4f` gis-home: 首页案例加「干旱监测（SPI / SPEI）」，示例采用湖北省 2026 年 10 月
- `2026-12-22` `5081c79` feat(release): GISAgent 1.8.0 使用独立版本号和构建时间戳
- `2026-12-22` `aceea60` merge: 集成 GISAgent 1.8.0 构建版本与镜像标签
- `2026-12-22` `f3d1a1f` feat(extensions): 统一管理 Skill 和 MCP 并接入 Claude 与 OpenCode 用户容器
- `2026-12-22` `7cbcffb` feat(extensions): 支持按租户授权 Skill 和 MCP、版本固定与变更审计
- `2026-12-22` `2a7800c` wip: 保存 main 分支本地未提交改动（SSO、版本显示与构建脚本）
- `2026-12-22` `6d62e00` Merge remote-tracking branch 'origin/main'
- `2026-12-22` `b4c5066` feat(model-switch): 后台支持四内核模型切换与真实新会话集成验收
- `2026-12-22` `af47f85` Merge remote-tracking branch 'origin/main'
- `2026-12-22` `194719e` fix(manager): 后台版本标签使用 GISAgent 版本和统一构建时间
- `2026-12-22` `44408d0` test(e2e): 按 skillpacks 补齐 17 个缺失技能用例
- `2026-12-23` `3b0225d` test(e2e): 双评价与风光选址用例 prompt 改为具体区域
- `2026-12-23` `c6c7ddb` build(node): Node 20 → 22 基线（earth-embedding-search 需 zlib.zstdDecompressSync）
- `2026-12-23` `c08fd19` fix(extensions): 修复技能目录选择和预览卡住，支持取消、重试与拖放
- `2026-12-23` `bf3d4e7` feat(model-switch): 支持四内核服务商配置编辑及 MS6 集成验收
- `2026-12-23` `b15d746` docs(unittest): 更新 cc-switch 四平台远端测试主机地址
- `2026-12-23` `e0d68a1` Merge remote-tracking branch 'origin/main'
- `2026-12-23` `d425b18` fix(model-switch): 缓解适配器连接排队导致的编辑失败并补充 MS6 并发回归
- `2026-12-23` `87f0f4c` docs(model-switch): 补充 192.168.11.24 编辑问题现场排查与 MS6 复验步骤
- `2026-12-23` `7a5503b` docs(model-switch): record 192.168.11.24 adapter/socket fix and verification
- `2026-12-23` `11ee27d` fix(model-switch): support 6-file plan, refresh current model, and switch within provider
- `2026-12-23` `822417c` docs(model-switch): record Qwen Code 401 auth fix
- `2026-12-23` `2e105da` docs(model-switch): record Qwen model catalog cleanup and cross-provider switch
- `2026-12-23` `ba1d316` docs(model-switch): record OpenCode Volces provider fix
- `2026-12-23` `8f65b0c` feat(model-switch): fetch provider models from URL and import with checkboxes
- `2026-12-23` `b4e38e6` fix(model-switch): clarify Volces Agent Plan model catalog requires AK/SK
- `2026-12-23` `065632e` feat(model-switch): read Volces official Agent Plan catalog from OpenClaw docs
- `2026-12-23` `13fa5d0` docs(model-switch): record OpenCode Volces OpenAI-compatible endpoint fix
- `2026-12-23` `8fb5b24` fix(auth): hide Hubei SSO on GIS login and keep inbound hop
- `2026-12-23` `b7c1f64` refactor(model-switch): 移出管理页和适配器，保留站点 API 并接入独立 Web 回归
- `2026-12-23` `3e1de2f` test(ms5): 识别 Claude 同一回答的分行思考块和正文
- `2026-12-23` `97285ad` feat:add package enviroment
- `2026-12-24` `f37ea94` 接入离线数据服务与定时更新，锁定技能版本并交付独立盘点页
- `2026-12-24` `a89f80c` 支持国土调查离线依赖还原并将两项调查纳入 89 项出图验收
- `2026-12-24` `70508bc` 接入钴矿分矿披露与湖北省级边界的定期更新并校验离线出图
- `2026-12-24` `ae99dd1` feat(knowledge): 通过私有通道使用 GISAgent 内网模型判断文档分界
- `2026-12-24` `a22b3b3` Merge GISAgent 内网语义分片支持到最新 main
- `2026-12-24` `382dfb2` 接入 31 个钴矿补充来源，区分矿区指标、样品与设计产能并验证离线出图
- `2026-12-24` `2afd81c` 核对四矿区资源和印尼园区披露口径，扩展定时采集与离线验收
- `2026-12-24` `4e425ae` 每周核验印尼园区钴披露与政府名册，验证单厂实产和离线出图
- `2026-12-24` `f66a6d6` feat(knowledge): 通过独立 OpenCode ACP 会话复用站点模型进行语义分片
- `2026-12-24` `a730b5f` test(knowledge): 增加 PDF 上传、同页语义分片和 MCP 检索的 Playwright 验收
- `2026-12-24` `b3c7a79` 合并知识库 OpenCode 语义分片与 PDF 集成测试到最新 main
- `2026-12-24` `8492af5` 每周核对华飞与 IMIP、IWIP 的年度钴披露并筛选新增公告
- `2026-12-24` `deab3c5` 每周核对印尼官方统计和华友年报，区分集团产量与厂区实产
- `2026-12-24` `f087318` test(knowledge): 按部署包布局验证知识库挂载和部署初始化流程
- `2026-12-24` `419be43` 每周核查印尼园区、企业和地方政府披露并区分华飞与华越
- `2026-12-24` `cb3c681` test(knowledge): 在 Playwright 中验证 PDF、Markdown 和 TXT 的 ACP 分片入库及检索
- `2026-12-24` `dd9e2e3` 每周核查亿纬财报、印尼海关与矿业统计并保留未填报的钴产量空值
- `2026-12-24` `a7aacbd` feat(membership): 接入支付宝电脑网站支付并自动开通和续期 Pro 会员
- `2026-12-24` `644c33e` test(e2e): 新增/更新技能集成测试用例
- `2026-12-24` `14e8be0` test(e2e): 本机全量集成测试报告（112 例全通过）
- `2026-12-24` `f99bcc7` feat(auth): 账号名一年只能修改一次，修改需短信验证
- `2026-12-24` `830ff9a` feat(gis): 窗口小于 700px 时侧栏收缩为图标栏
- `2026-12-24` `ca166a4` feat(release): 打包联动版本、更新记录与文档更新日志
- `2026-12-25` `3274e68` test(e2e): 按 2026-12-24 技能更新对齐 11 条用例 prompt
- `2026-12-25` `c67a9fe` feat(gis): 技能市场归类不动产登记与成果质检，默认简体并支持繁体切换
- `2026-12-25` `5c06bce` feat(offline): 補齊觀測資料自動更新、交付補錄與專案技能離線部署
- `2026-12-25` `a766fa9` fix(offline): 同步 CityWalk 雙線地圖並修正備選路線預報日期
- `2026-12-25` `4865c96` feat(lib): 发布混淆版 Atlas 1.0.0、分城地标及新版探索页，移除旧入口
- `2026-12-25` `eb9a3db` merge: 集成 Atlas 1.0.0 混淆发行库，仅更新 lib
- `2026-12-25` `f9aa377` feat(offline): 每日更新 CityWalk 五城步行路網並驗收通行限制
- `2026-12-25` `3c716a6` fix(atlas): 修复深圳湾体育中心、腾讯滨海大厦表面闪烁和漫游高架通行
- `2026-12-25` `e8334ab` merge: 集成 Atlas 1.0.0 深圳地标和高架漫游修复（混淆版）
- `2026-12-25` `845bbac` fix: 地图生成后中止重复输出，在模型回复异常时保留已验证的成果
- `2026-12-25` `15d3500` feat(gis-home): 更新北上广深制图案例、实测截图和同款提示词
- `2026-12-25` `483a290` feat(atlas): 更新六城首页截图与三维案例提示词，发布含新地标的 Atlas 1.0.0 混淆版
- `2026-12-25` `3e15639` fix(community): 修复案例集卡片操作按钮被裁切
- `2026-12-25` `e5a6bb3` Merge remote-tracking branch 'origin/main'
- `2026-12-25` `fbe1477` chore(release): 发布 1.8.1
- `2026-12-25` `c7c3840` chore(release): 发布 1.8.2
- `2026-12-26` `ec9806f` feat(gis-home): 首页四组地图案例扩至九宫格，换新海报与同款提示词
- `2026-12-26` `85334e1` feat(gis-home): 实景城市展示八城地标，更新截图与做同款提示词
- `2026-12-26` `4515e06` feat(atlas): 发布漫游道路定位、步行双视角与单次无人机表演的 1.0.0 混淆版
- `2026-12-26` `d5d8197` feat(atlas): 发布含电影时间轴和水系调度优化的 1.0.0 混淆版，更新全球探索页和首页提示词
- `2026-12-26` `b9ee00c` perf(atlas): 发布 1.0.0 混淆包，优化公网断连恢复、街区调度与 DEM 下钻画质
- `2026-12-26` `997efdb` fix(atlas-earth): 探索页入口与固定资源每次重新校验，保留哈希资源缓存
- `2026-12-26` `4d37ddf` feat:add skill hash for web
- `2026-12-26` `1ce892d` fix(build): 校验 Atlas Earth 资源时忽略版本查询串
- `2026-12-26` `bd23e35` feat:add new skill e2e test
- `2026-12-26` `ae4ae5a` test(e2e): 新增 atlas-cinema 等 4 个技能用例并同步 6 个更新
- `2026-12-27` `fa09d44` chore(gis-home): 更新广州塔、海心桥和海心沙实景封面并刷新广州预览缓存
- `2026-12-27` `7c3a0b5` perf(atlas): 发布 1.0.0 混淆包，优化 DEM 下钻、GPU 上传及分辨率恢复，校准广州地标与实时水面倒影
- `2026-12-27` `07757a4` feat(gis-home): 新增武汉城市电影案例，统一 89 个案例标题和提示词并支持技能推荐
- `2026-12-27` `5e24b1a` fix(atlas): 发布 1.0.0 混淆包，修复斜擦撞停、DEM 道路接缝和漫游画面跳变
- `2026-12-27` `b1b2761` Merge remote-tracking branch 'origin/main'
- `2026-12-27` `70a9799` feat:updat wechat code
- `2026-12-27` `ccdb2fa` chore(release): 发布 1.8.4
- `2026-12-28` `288eca6` fix(atlas): 发布 1.0.0 混淆包，修复桥头接坡、车辆接地和地下通道通行
- `2026-12-27` `ffe9fd5` test(e2e): 更新 atlas-earth 与 city-sandbox-map 用例
- `2026-12-28` `da1d840` feat(membership): 不支持退款提示与发票申请/开具流程
- `2026-12-28` `59bd43a` feat(extensions): 支持个人 Skill 和 MCP 管理并推荐高德地图连接器
- `2026-12-28` `f871579` feat(connectors): 支持高德个人 Key 管理和双内核网关授权
- `2026-12-28` `afa821a` fix(connectors): 识别高德无效 Key 并显示简繁中文提示
- `2026-12-28` `5b5c7dd` fix(gis): 优化账号弹窗标签栏布局并统一提示文案
- `2026-12-28` `05eafd6` Merge remote-tracking branch 'origin/main'
- `2026-12-28` `7c62a92` feat(connectors): 为高德站点默认服务内置加密凭据并保留个人选择
- `2026-12-28` `9700dbf` feat:update package.json
- `2026-12-28` `afa9409` test(e2e): 同步 6 个技能的 2026-12-28 更新
- `2026-12-29` `c001f86` feat(membership): 提供会员服务协议并验证下单前的阅读与确认流程
- `2026-12-29` `ece2568` test(ms6): 验证火山 Agent Plan 模型清单获取与取消导入
- `2026-12-29` `2c7451d` feat: authorize PLBGFW preview tasks per session and relay result downloads in GIS
- `2026-12-29` `99e85d1` feat(model-switch): 支持四内核目录查询并扩展 MS6 集成测试
- `2026-12-29` `2027ded` feat(membership): 支持支付宝主动查单补偿、每日对账与漏单告警
- `2026-12-29` `7a6b248` feat(home): 新增国土行业分类和五项可直接选用的业务案例
- `2026-12-29` `3b74d13` fix(home): 将国土分类移到应用案例末尾
- `2026-12-29` `96118af` feat(land): 首页模板下载、质检包交接、并发预检与会话成果链接
- `2026-12-29` `dfc942f` ci: 跨仓库验证国土五技能及首页路由
- `2026-12-29` `bdf3412` ci: 将 pip 安装指令作为单一 YAML 字符串
- `2026-12-29` `1cba3eb` test: 覆盖首页会话在绑定前的并发预检
- `2026-12-29` `97830c6` test: 增加面积异常拦截与受控环境的真实首页端到端回归
- `2026-12-29` `e34c7b5` ci: 串行复用国土回归缓存并显示依赖下载进度
- `2026-12-29` `e5b1e8d` test(offline-all): r10 全量 44 例回归（首轮 38/44 → 复测定稿 44/44）
- `2026-12-28` `090a0c9` test(e2e): 同步 6 个技能的 2026-12-28 更新
- `2026-12-29` `61f226d` test(offline-all): r10 全量 44 例回归（首轮 38/44 → 复测定稿 44/44）
- `2026-12-29` `e3214cb` ci: 防止 main 新推送取消排队中的跨仓验收
- `2026-12-29` `34c2c25` docs: 记录多仓并发推送的排队保护与验收步骤
- `2026-12-29` `573a8ff` Merge remote-tracking branch 'origin/main'
- `2026-12-29` `3388499` test(model-switch): 归档四内核 MS4、MS5、MS6 Docker 联合验收结果
- `2026-12-29` `a903b8f` test(offline): Docker 更新后复测历史图 + atlas（2/2，atlas 石家庄 1.1m）
- `2026-12-29` `6364bee` test(offline): Docker 更新后复测历史图 + atlas（2/2，atlas 石家庄 1.1m）
- `2026-12-29` `94003a5` perf(atlas): 发布 1.0.0 混淆包，优化山地街区建模与双端分帧加载
- `2026-12-29` `5d43a40` Merge remote-tracking branch 'origin/main'
- `2026-12-29` `14043a1` fix(gis): 在会话预览中保存国土成果并回归五项实际操作
- `2026-12-29` `1698901` Merge remote-tracking branch 'origin/main'
- `2026-12-29` `db3ba5f` test(land5): 用 5 条国土会话的真实数据做数据驱动集成测试
- `2026-12-30` `805c607` feat(offline): harden portable delivery, refresh coverage and publish graded data reports
- `2026-12-30` `1ee7680` fix(gis): 提高代码窗口可读性并支持高亮选区复制
- `2026-12-30` `b4f4b79` feat(gis): 在现有代码页签按需加载 CodeMirror 6
- `2026-12-30` `cc41843` feat(offline): index city coverage, reconcile observations and package regional data deltas
- `2026-12-30` `91fe26f` docs(offline): record the December coverage delivery and remaining radar gap
- `2026-12-30` `d8a4c33` feat(offline): refresh nationwide life-circle POIs and report city coverage gaps
- `2026-12-30` `3cfc195` fix(web): 区分 Agent 认证与模型连接错误，改善对话失败提示
- `2026-12-30` `b5dc1d7` Merge codex/gis-code-editor into main: 改善代码查看、编辑和选区复制
- `2026-12-30` `5f2b4a0` fix(qwen): 让容器内的读写和编辑使用原生文件服务
- `2026-12-30` `e804ab4` docs(agents): 补充离线 Office 处理、Windows EXE 构建与中文文件写入规范
- `2026-12-30` `399da4f` feat(manager): 增加会话导航和下载限额，分开处理正文与思考记录截断
- `2026-12-30` `0390246` feat(manager): 支持用户会话、工作文件及个人知识库的完整和双向增量迁移
- `2026-12-30` `ac88179` build(manager): 用已验证的管理端源码更新代理部署静态资源
- `2026-12-30` `9c9fb66` Merge remote-tracking branch 'origin/main'
- `2026-12-30` `9be37f8` fix(gis): 修复报告预览无法打印导出 PDF
- `2026-12-30` `1d0d550` chore(release): 发布 1.8.7
- `2026-12-30` `8d8a161` feat:add e2e test for offline test
- `2026-12-30` `450c7e2` chore(release): 发布 1.8.9
- `2026-12-30` `7f2b62a` feat(release): 自动提交并推送版本与文档更新
- `2026-12-31` `277b07a` gis-home: 商圈案例改为 POI 三维热力图，首屏突出彩色热力峰
- `2026-12-31` `5edce04` gis-home: 精简应用案例、精选作品和备用首页的提示词
- `2026-12-31` `53139ac` gis-home: 突出三维通勤等时圈，精简杭州武林广场案例提示词
- `2026-12-31` `88bfeab` gis-home: 三维通勤等时圈提示词改为 5、10、15 分钟三档
- `2026-12-31` `9f41a6f` gis-home: 新增中国历史时空地图案例，以秦朝时间轴联动疆域与战役推演
- `2026-12-31` `2c582b2` feat(atlas): 发布 1.0.0 混淆包，更新双端材质、山地路网、桥隧通行和单轨支撑
- `2026-12-31` `75b5004` gis-home: 用饼图、堆叠柱和三维专题图展示统计案例，精简两条提示词
- `2026-12-31` `e189215` chore(release): 发布 1.8.10


## skills/

### 本轮状态

- 来源：`/home/maptex/Code/xcsmartdatabase/skills` 下各技能独立仓库 Git log（GitLab `xcsmartdatabase/skills` subgroup 清单：`known-skills.manifest`）
- 统计区间：2026-06-10 至 2026-12-31
- 本轮共有 `99` 个技能仓库发生更新，累计 `1458` 条提交
- subgroup 清单共 `99` 个技能，其余 `0` 个在区间内无提交
- 最近更新日期：`2026-12-31`
- 重点仓库：`maplibre-common、tianditu-1m-atlas、gaussian-earth`
- 不在 subgroup 清单内的本地缓存目录（不计入统计，不参与 `skillpacks/mapviz-skills/` 提升）：`agent-orchestration-improve-agent`、`evolution`、`mapgis10-java-skills`、`postgis-3dtiles`、`ui-ux-pro-max-skill`

### 全部技能更新索引

- subgroup 清单共 `99` 个技能，以下全部列出；逐提交明细见各技能小节。

| 技能 | 本轮提交 | 最近更新 | 更新日志 |
| --- | ---: | --- | --- |
| `3d-building-map` | 28 | 2026-12-31 | 见下文 |
| `air-quality-map` | 4 | 2026-12-31 | 见下文 |
| `atlas-earth` | 32 | 2026-12-31 | 见下文 |
| `atlas-roam` | 7 | 2026-12-31 | 见下文 |
| `biodiversity-map` | 19 | 2026-12-31 | 见下文 |
| `cesium-common` | 22 | 2026-12-31 | 见下文 |
| `change-detection-map` | 20 | 2026-12-31 | 见下文 |
| `china-historical-map` | 15 | 2026-12-31 | 见下文 |
| `chinese-history-atlas` | 1 | 2026-12-31 | 见下文 |
| `chinese-painting-map` | 32 | 2026-12-31 | 见下文 |
| `city-isochrone-map` | 20 | 2026-12-31 | 见下文 |
| `classic-hiking-route-map` | 25 | 2026-12-31 | 见下文 |
| `community-life-circle-map` | 6 | 2026-12-31 | 见下文 |
| `disaster-event-brief-map` | 4 | 2026-12-31 | 见下文 |
| `earthquake-realtime-map` | 20 | 2026-12-31 | 见下文 |
| `emergency-coverage-map` | 7 | 2026-12-31 | 见下文 |
| `eonet-event-map` | 23 | 2026-12-31 | 见下文 |
| `flight-tracker-map` | 24 | 2026-12-31 | 见下文 |
| `geohazard-susceptibility-map` | 4 | 2026-12-31 | 见下文 |
| `maplibre-common` | 77 | 2026-12-31 | 见下文 |
| `nightlight-map` | 17 | 2026-12-31 | 见下文 |
| `nowcasting-map` | 16 | 2026-12-31 | 见下文 |
| `openmeteo-contour-forecast-map` | 29 | 2026-12-31 | 见下文 |
| `osint-command-dashboard` | 17 | 2026-12-31 | 见下文 |
| `poi-heatmap-map` | 19 | 2026-12-31 | 见下文 |
| `protected-area-map` | 26 | 2026-12-31 | 见下文 |
| `retail-site-selection-map` | 8 | 2026-12-31 | 见下文 |
| `route-navigation` | 17 | 2026-12-31 | 见下文 |
| `satellite-tracker-map` | 13 | 2026-12-31 | 见下文 |
| `sea-level-rise-map` | 12 | 2026-12-31 | 见下文 |
| `self-driving-escape-map` | 17 | 2026-12-31 | 见下文 |
| `shipping-ais-map` | 20 | 2026-12-31 | 见下文 |
| `space-weather-aurora-map` | 12 | 2026-12-31 | 见下文 |
| `stac-browser-map` | 21 | 2026-12-31 | 见下文 |
| `statistical-thematic-map` | 25 | 2026-12-31 | 见下文 |
| `storymap-template` | 18 | 2026-12-31 | 见下文 |
| `tide-gauge-map` | 22 | 2026-12-31 | 见下文 |
| `tourist-attraction-map` | 21 | 2026-12-31 | 见下文 |
| `typhoon-track-map` | 18 | 2026-12-31 | 见下文 |
| `urban-flood-map` | 5 | 2026-12-31 | 见下文 |
| `watershed-hydrology-map` | 5 | 2026-12-31 | 见下文 |
| `weather-visualization-map` | 15 | 2026-12-31 | 见下文 |
| `urban-spatial-monitoring` | 1 | 2026-12-30 | 见下文 |
| `bdc-registration-tables` | 8 | 2026-12-29 | 见下文 |
| `mapgis-land-change-batch` | 37 | 2026-12-29 | 见下文 |
| `sld-admin-boundary` | 2 | 2026-12-29 | 见下文 |
| `sld-dem-terrain` | 3 | 2026-12-29 | 见下文 |
| `sld-municipal-facilities` | 14 | 2026-12-29 | 见下文 |
| `sld-natural-resources` | 18 | 2026-12-29 | 见下文 |
| `sld-poi-icons` | 3 | 2026-12-29 | 见下文 |
| `sld-public-security` | 14 | 2026-12-29 | 见下文 |
| `sld-realtime-alert` | 9 | 2026-12-29 | 见下文 |
| `sld-utility-pipeline` | 11 | 2026-12-29 | 见下文 |
| `territorial-survey-map` | 17 | 2026-12-29 | 见下文 |
| `upload-data-inspector` | 23 | 2026-12-29 | 见下文 |
| `zongditu-image-check` | 8 | 2026-12-29 | 见下文 |
| `zongditu-ownership-map` | 18 | 2026-12-29 | 见下文 |
| `atlas-cinema` | 2 | 2026-12-27 | 见下文 |
| `city-sandbox-map` | 5 | 2026-12-27 | 见下文 |
| `citywalk-route-map` | 9 | 2026-12-25 | 见下文 |
| `map-poster-maker` | 23 | 2026-12-25 | 见下文 |
| `stylized-3d-city-map` | 23 | 2026-12-25 | 见下文 |
| `tianditu-1m-atlas` | 66 | 2026-12-25 | 见下文 |
| `tianditu-geocoder` | 18 | 2026-12-25 | 见下文 |
| `vector-map-designer` | 2 | 2026-12-25 | 见下文 |
| `cobalt-mine-map` | 31 | 2026-12-24 | 见下文 |
| `transit-road-coverage-map` | 3 | 2026-12-24 | 见下文 |
| `carbon-storage-map` | 1 | 2026-12-22 | 见下文 |
| `drought-monitor-map` | 1 | 2026-12-22 | 见下文 |
| `wind-solar-siting-map` | 1 | 2026-12-22 | 见下文 |
| `figure-trajectory-map` | 3 | 2026-12-17 | 见下文 |
| `diorama-city-map` | 25 | 2026-12-16 | 见下文 |
| `population-hex-3d-map` | 4 | 2026-12-16 | 见下文 |
| `arnis-earth` | 18 | 2026-12-15 | 见下文 |
| `dual-evaluation-map` | 2 | 2026-12-15 | 见下文 |
| `earth-embedding-search` | 1 | 2026-12-15 | 见下文 |
| `water-change-map` | 1 | 2026-12-15 | 见下文 |
| `3d-terrain-map` | 21 | 2026-12-14 | 见下文 |
| `ndvi-vegetation-map` | 16 | 2026-12-14 | 见下文 |
| `postgis-poi-address` | 10 | 2026-12-14 | 见下文 |
| `china-airport-map` | 15 | 2026-12-13 | 见下文 |
| `china-metro-map` | 14 | 2026-12-13 | 见下文 |
| `coral-reef-map` | 19 | 2026-12-13 | 见下文 |
| `energy-facility-map` | 12 | 2026-12-13 | 见下文 |
| `fishing-zone-map` | 19 | 2026-12-13 | 见下文 |
| `ocean-current-map` | 18 | 2026-12-13 | 见下文 |
| `personal-footprint-map` | 19 | 2026-12-13 | 见下文 |
| `submarine-cable-map` | 10 | 2026-12-13 | 见下文 |
| `tourism-heatmap` | 17 | 2026-12-13 | 见下文 |
| `soil-erosion-map` | 3 | 2026-12-11 | 见下文 |
| `gaussian-earth` | 56 | 2026-12-10 | 见下文 |
| `rooftop-pv-map` | 2 | 2026-12-10 | 见下文 |
| `space-syntax-map` | 3 | 2026-12-10 | 见下文 |
| `sunlight-shadow-map` | 3 | 2026-12-10 | 见下文 |
| `tod-station-map` | 4 | 2026-12-10 | 见下文 |
| `urban-expansion-map` | 2 | 2026-12-10 | 见下文 |
| `urban-heat-island-map` | 3 | 2026-12-10 | 见下文 |
| `self-improving-agent` | 1 | 2026-12-04 | 见下文 |
| `spatial-analysis` | 3 | 2026-12-04 | 见下文 |

### `3d-building-map`

- 提交数：`28`，区间：`2026-06-17` 至 `2026-12-31`
- `2026-06-17` `076a97f` 避免路径错误
- `2026-06-17` `474cd4c` Merge branch 'main' of http://code.maptex.top/xcsmartdatabase/skills/3d-building-map
- `2026-06-18` `45de01a` 从maplibre-common获取脚本
- `2026-09-22` `12ed03b` feat: load map engines from GIS Agent /lib
- `2026-10-21` `5f12df1` Improve building parts and roof rendering
- `2026-10-22` `1b35724` feat: sculpt WFC landmark and color/query by parent building
- `2026-10-26` `412c810` chore: use MapLibre 5.24.0
- `2026-10-27` `5aa3dc6` Match Atlas building shapes with real roof meshes
- `2026-10-27` `6a7c4a2` Merge origin/main: adopt MapLibre 5.24.0, keep Atlas-aligned modeling
- `2026-10-30` `d7ec4d0` fix: harden network, escaping
- `2026-11-20` `df18219` sync: unify Tianditu tk source and docs for 3d-building-map
- `2026-12-04` `e151ca2` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `6a9540f` chore: align with the skill authoring standard
- `2026-12-04` `a44b719` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `8281e15` Overpass 全部失败时自动改用 Overture 建筑；去掉嵌套重试
- `2026-12-05` `0376ebd` 改用 maplibre-common 的 overpassQuery 与 Overture 转换
- `2026-12-05` `bf9323f` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `8ca5e12` 压缩 description 到 420 字节内
- `2026-12-06` `249c0d6` 3d-building-map：--place 一步完成定位、取建筑、出页
- `2026-12-06` `5cc656a` fix(offline): no empty page on 0 buildings; Overpass snapshot via net.mjs
- `2026-12-10` `a100206` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-11` `be20767` 离线优先从库内 overture_cn_city.buildings 取建筑
- `2026-12-13` `0a76fa2` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `fdd454a` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-16` `a4d21b6` --source auto 改为先 Overture 建筑，取不到再 Overpass
- `2026-12-31` `3a9e3eb` feat(offline): resolve building footprints locally and label height estimates
- `2026-12-31` `31ce5f6` feat(offline): use graded building heights for Shenzhen Futian and label estimates
- `2026-12-31` `0a5cd8a` feat(offline): validate building archive pairs and label Shenzhen floor estimates

### `air-quality-map`

- 提交数：`4`，区间：`2026-12-07` 至 `2026-12-31`
- `2026-12-07` `825ceb9` feat: 空气质量实时与预报地图（CAMS / Open-Meteo，按 HJ 633—2026 实时报算 AQI）
- `2026-12-10` `53f9707` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-31` `9bf8dbb` fix(offline): use matching CAMS snapshots and local administrative boundaries
- `2026-12-31` `e1586e5` fix(offline): select a complete CAMS batch and label its time window

### `atlas-earth`

- 提交数：`32`，区间：`2026-10-21` 至 `2026-12-31`
- `2026-10-21` `9e8765f` Initial commit
- `2026-10-21` `ebf8438` Add atlas-earth skill
- `2026-10-22` `131db87` Simplify atlas-earth skill wording.
- `2026-10-22` `5c87c5c` Add polygon clip support for atlas-earth skill.
- `2026-10-23` `467dde7` Add building replacement, atlas-style GLB notes, and clip vendor.
- `2026-10-28` `0bb4106` fix: refresh explorer bundle with corrected Tiananmen Square coordinates
- `2026-11-20` `3f917a6` sync: unify Tianditu tk source and docs for atlas-earth
- `2026-11-30` `67f54ae` fix: resolve Overture release at runtime instead of hardcoding 2026-09-23.1
- `2026-11-30` `a21bd00` fix: let the atlas engine resolve the Overture release, drop page-level workarounds
- `2026-12-04` `b7c88eb` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-05` `f714f04` 探索页会自动加载广州塔城市场景：未指定城市时只交付 atlas.html，不自选城市、不读打包 JS
- `2026-12-05` `fb30bb0` publish-explorer 经软链接调用时也能识别为主程序
- `2026-12-06` `3e76431` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `791a10a` 新增 --place：内置城市表（含中文别名）优先，再用天地图定位；城市表移到 place.mjs 供两个脚本共用
- `2026-12-07` `9ced54a` atlas-render：--place 与 --bbox 同给时相机不再落到陆家嘴
- `2026-12-08` `ad5f1ea` api.md：补充 atlas 图层接口（data.* 真实数据建模 / effect.* 附加效果）与 setSeason
- `2026-12-08` `0928911` Explorer: replace scene card images with haze-free shots
- `2026-12-10` `7da6ebb` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `d36dd1a` feat: GISAGENT_OFFLINE_DATA 时走网关河北 Overture PMTiles
- `2026-12-14` `68b8366` docs: 离线河北 PMTiles，内置石家庄城市点
- `2026-12-15` `018bef4` fix(offline): 离线锁（/proc/1 兜底），子进程改 env 仍走 local:hebei
- `2026-12-15` `f28a0c0` feat(offline): Cesium 底图离线走网关 gaode_vec
- `2026-12-25` `fda2dfe` feat: 接入 Atlas 1.0.0 双后端与离线城市数据，保留区域网关和地球探索
- `2026-12-25` `a559da4` feat(ui): 统一 Atlas 环境面板与昼夜演示，优化地球多尺度浏览和城市工具
- `2026-12-26` `429cb24` feat(atlas-earth): 更新八城地标探索卡片实景截图
- `2026-12-26` `8cc8a7d` feat(atlas-earth): 全球探索起步，重整环境、图层、镜头工具及分档加载诊断
- `2026-12-26` `b20d6d2` feat(atlas-earth): 接入 23.8 实时探索页，更新天地图配置和自适应加载诊断
- `2026-12-27` `c483c08` chore(atlas-earth): 更新广州塔与海心桥夕照探索卡片
- `2026-12-27` `d9da214` feat(atlas-earth): 适配 23.9 探索页，校准广州塔全景并增加海心桥与海心沙搜索镜头
- `2026-12-27` `94d902b` feat(atlas-earth): 支持电影画质与离线街区 DEM 平滑插值
- `2026-12-31` `d7bcb11` fix(offline): select Atlas city archives by shared PMTiles coverage
- `2026-12-31` `82bdd65` feat(atlas-earth): 离线街区合并 Overture 商户与 OSM 补充数据，保留网关选包

### `atlas-roam`

- 提交数：`7`，区间：`2026-12-15` 至 `2026-12-31`
- `2026-12-15` `c14895d` 新增 atlas-roam 技能：真实城市自由漫游
- `2026-12-15` `9240bcc` 灯光秀文字从用户提示词里取，支持中文；修正页面配置的 < 转义
- `2026-12-25` `ae93480` feat: 使用 Atlas 1.0.0 统一离线漫游、驾驶、飞行与灯光秀
- `2026-12-25` `a8a70e8` feat(ui): 优化漫游模式切换、驾驶仪表、高架高度提示和操作指南
- `2026-12-26` `5492aea` feat(roam): 城市总览与道路落点、步行双视角、二维导航及单次无人机灯光秀
- `2026-12-27` `1aa7cea` feat(atlas-roam): 接入驾驶舱、漫游模式快捷切换与楼梯定位
- `2026-12-31` `377b6dc` feat(roam): 更新驾驶导航、动态车道导引和立交隧道高程提示

### `biodiversity-map`

- 提交数：`19`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `85acdd3` 从maplibre-common获取脚本
- `2026-09-22` `413822e` feat: load map engines from GIS Agent /lib
- `2026-09-22` `1a5bfb3` feat: switch Cesium product lib to 1.122
- `2026-09-24` `743c232` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `150f661` chore: use MapLibre 5.24.0
- `2026-10-27` `c91d8df` sync: update biodiversity-map from local skills
- `2026-10-27` `fb8205a` Revert "sync: update biodiversity-map from local skills"
- `2026-10-27` `a4bf6aa` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `1a80bf9` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `0ef6fe9` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `94ef948` sync: unify Tianditu tk source and docs for biodiversity-map
- `2026-12-04` `44175b2` chore: align with the skill authoring standard
- `2026-12-04` `a3b28ca` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `bdc913b` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `03a3281` biodiversity-map：中文名直查、自动标题视角、修复 3D、打印摘要
- `2026-12-10` `53eee80` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `194d173` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `d996773` merge: 合并离线底图与 GBIF 快照（offline-r4-20261213）
- `2026-12-31` `5d7bbb6` feat(offline): add species from paired GBIF snapshot records

### `cesium-common`

- 提交数：`22`，区间：`2026-06-24` 至 `2026-12-31`
- `2026-06-24` `2ce08a7` Add cesium common skill
- `2026-06-24` `e9735ae` Fix Cesium Tianditu subdomain guidance
- `2026-06-24` `e903288` Refine Tianditu guidance wording
- `2026-06-24` `db48cd0` Document IFC EPSG4547 heading alignment
- `2026-06-25` `ebc17f7` Document Cesium mouse move handler
- `2026-07-03` `ccbfde3` Refine Cesium 3D Tiles guidance
- `2026-09-22` `774135c` feat: load map engines from GIS Agent /lib
- `2026-09-22` `ab375f1` feat: switch Cesium product lib to 1.122
- `2026-09-23` `18c3cf5` docs: filter 3D Tiles layers with Cesium3DTileStyle in 1.122
- `2026-09-23` `049ef99` docs: require Cesium 1.122 APIs in generated pages
- `2026-09-23` `c8bafc6` feat:add logo css visible
- `2026-10-27` `d4ad243` sync: update cesium-common from local skills
- `2026-10-27` `034d640` Revert "sync: update cesium-common from local skills"
- `2026-11-20` `32e0ef0` sync: unify Tianditu tk source and docs for cesium-common
- `2026-12-04` `5e53106` feat: no forced tianditu.md read; inline template and tk injection
- `2026-12-04` `0c8f6a6` chore: align with the skill authoring standard
- `2026-12-05` `196b8e2` Reuse maplibre-common net.mjs for Cesium skill fetches.
- `2026-12-05` `38140bc` tianditu.mjs 经软链接调用时也能识别为主程序；压缩 description
- `2026-12-10` `31bc9b7` SKILL.md：补样式表达式踩坑（color() 只收 CSS 字符串、rgba 用 0–255、比较只能 ===、conditions 要兜底）
- `2026-12-10` `c28478c` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-29` `7591e94` feat: 为 SLD 专题提供 Cesium 联动场景、政区浮雕与动态泛光
- `2026-12-31` `8ca16e9` feat(offline): provide Cesium imagery from the configured GIS gateway

### `change-detection-map`

- 提交数：`20`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `43b8a38` 从maplibre-common获取脚本
- `2026-09-22` `db6ec1b` feat: load map engines from GIS Agent /lib
- `2026-10-26` `00448e1` chore: use MapLibre 5.24.0
- `2026-10-27` `7528703` sync: update change-detection-map from local skills
- `2026-10-30` `857e77b` fix: harden startup; use MapLibre 5.24.0
- `2026-11-20` `0a9b586` sync: unify Tianditu tk source and docs for change-detection-map
- `2026-12-04` `5ef35b5` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `a4d5783` chore: align with the skill authoring standard
- `2026-12-04` `fd710cd` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `59aae3f` feat: 内置 Esri Wayback 期次，按当地拍摄日期选两期影像
- `2026-12-05` `5bfaf1f` 压缩 description 到 420 字节内
- `2026-12-06` `d006a55` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-07` `edf6849` fix: 期次目录移出 assets/data，缺失时联网读 Esri 配置兜底
- `2026-12-10` `03aa5a8` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `46a53ab` feat(offline): 双时相影像改走网关 Wayback 河北快照
- `2026-12-26` `d7fc44e` 支持 Sentinel-2、NASA GIBS 免密钥双时相对比及国内影像源配置
- `2026-12-26` `a2e3664` 默认使用 Sentinel-2 对比两期影像，仅显式选择时使用 Wayback
- `2026-12-31` `0fb967f` feat(offline): render matching Sentinel-2 clips for two-date comparisons
- `2026-12-31` `7e49f99` fix(offline): pair Shijiazhuang Sentinel-2 clips and mask invalid pixels across dates
- `2026-12-31` `070c977` feat(offline): pair Sentinel clips by data root and add Shijiazhuang Landsat indices

### `china-historical-map`

- 提交数：`15`，区间：`2026-08-07` 至 `2026-12-31`
- `2026-08-07` `4eceb0d` Initial china historical map skill
- `2026-09-22` `36fa7db` feat: load map engines from GIS Agent /lib
- `2026-10-26` `860c8db` chore: use MapLibre 5.24.0
- `2026-10-27` `f8a6f0f` sync: update china-historical-map from local skills
- `2026-10-30` `5d33d15` fix: harden network, startup; use MapLibre 5.24.0
- `2026-12-04` `993e41e` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `f43c150` chore: align with the skill authoring standard
- `2026-12-04` `7fce507` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `e2898a2` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `c2e6b8e` 多个朝代按“或”匹配，支持明清/唐宋连写，省份+朝代退回全国图；摘要与规则
- `2026-12-06` `26fa893` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-10` `9ece0d6` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `0b41317` feat(offline): 历史地图改走网关 hist_* 朝代瓦片，不再请求复旦/中研院
- `2026-12-31` `3e4f7fd` fix(offline): resolve historical map layers and detail zooms from installed tiles
- `2026-12-31` `a8c63c0` feat(offline): expose dated historical boundaries and searchable place aliases

### `chinese-history-atlas`

- 提交数：`1`，区间：`2026-12-31` 至 `2026-12-31`
- `2026-12-31` `63d7780` feat(atlas): 新增中国历史时空地图技能，联动历代疆域、地名、纪事与战役推演

### `chinese-painting-map`

- 提交数：`32`，区间：`2026-10-28` 至 `2026-12-31`
- `2026-10-28` `367a3c6` feat: 新增国画长卷地图技能 chinese-painting-map
- `2026-10-29` `4dbfacb` fix: 补建建筑与原画对应，只落在原画房屋区
- `2026-10-29` `150442c` feat: 对照原画逐棵补种树木
- `2026-10-29` `d8f55e6` feat: 补种城内、城门与城外街市的树木
- `2026-10-29` `87001dd` feat: 逐段细看原画补齐漏标树木
- `2026-10-29` `7c97594` feat: 补齐郊野树木，柳枝收拢并加干皴
- `2026-10-29` `212eccc` feat: 树木扩成树丛，新增杏花、槐榆、竹
- `2026-10-29` `bcf7b3f` docs: 校正树木总数为 251 棵
- `2026-10-29` `756ff92` feat: 新增坡岸、块石、立石、烟霭与元素映射表
- `2026-10-29` `74b711d` feat: 画卷上缘外加一道可开关的远山
- `2026-10-29` `271fa03` feat: 立石按山水画石法精细化
- `2026-10-29` `b2b6e28` feat: 立石再精细化，近看不糊
- `2026-10-29` `3eec634` feat: 坡岸、块石精细化，立石旁配树石小景
- `2026-10-29` `99d408a` feat: 国画长卷地图通用化，任意画卷可复现完整效果
- `2026-10-29` `4b6bcbd` feat: 新增 ambientScale、--source 署名与水域掩膜脚本
- `2026-10-29` `f529f8c` feat: 据八幅传世长卷验证补齐通用能力
- `2026-10-29` `5465bcd` feat: 模型画风协调与标注校验
- `2026-10-29` `fb7415d` fix: 元素模型按元素框铺放，水墨调色跟随绢色
- `2026-10-29` `21401d0` feat: 远山重画为峰头簇聚的叠嶂并随画风配色
- `2026-10-29` `73c4946` docs: 通用能力收尾：能力边界、截图自检脚本与脚本一览
- `2026-10-29` `dd94699` fix: 内置示范通过标注校验；zones 与元素重叠降为提示
- `2026-10-29` `6671128` fix: 内置示范汴河南岸路径移到岸上，全部通过标注校验
- `2026-10-29` `841f95b` fix: 删去落在河面上的汴河南岸路径，内置示范通过标注校验
- `2026-12-04` `aa01acd` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `6b90f8e` chore: align with the skill authoring standard
- `2026-12-04` `b79412d` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `390b10c` 压缩 description 到 420 字节内
- `2026-12-06` `8cb8615` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `8fca595` 新增 --place/--city：预设别名优先，再用天地图定位锚点
- `2026-12-10` `fc784f1` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-25` `e12cd1a` docs: 明确专用制图请求与二维矢量地图设计的触发边界
- `2026-12-31` `a2c4382` fix(offline): skip basemap and terrain preloading in painting mode

### `city-isochrone-map`

- 提交数：`20`，区间：`2026-06-15` 至 `2026-12-31`
- `2026-06-15` `7ef55d7` 换会Valhalla接口
- `2026-06-18` `bf6b719` 从maplibre-common获取脚本
- `2026-09-22` `d359f7f` feat: load map engines from GIS Agent /lib
- `2026-10-26` `a02dbb2` chore: use MapLibre 5.24.0
- `2026-10-27` `1874af7` sync: update city-isochrone-map from local skills
- `2026-10-30` `f98315a` fix: harden glyphs; use MapLibre 5.24.0
- `2026-11-20` `30ef052` sync: unify Tianditu tk source and docs for city-isochrone-map
- `2026-12-04` `639cc74` chore: align with the skill authoring standard
- `2026-12-04` `c7022ca` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-06` `539ea30` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `f8e4fb9` 新增 --place/--city：内置城市表移进脚本，表外地名用天地图定位，不再用 Nominatim
- `2026-12-10` `6cf3eda` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-11` `2e5e757` 离线跳过 Valhalla，等时圈改走本机网关采样
- `2026-12-14` `a6fe974` feat(offline): 等时圈走网关 /isochrone + gaode 底图
- `2026-12-29` `9f03496` feat: 重设计等时圈地图，新增暖色 3D 夜景与飞越演示
- `2026-12-31` `393b166` feat: 内置街网计算等时圈，取消路由失败时自动画圆
- `2026-12-31` `18545ca` feat: 支持通勤等时圈二三维切换、Gateway 设施和人口统计及多起点对比
- `2026-12-31` `156e6f3` merge: 整合三维通勤分析与街网夜景，兼容离线网关和原有 GeoJSON 导入
- `2026-12-31` `22bbd49` docs: 三维通勤等时圈示例改为 5、10、15 分钟三档
- `2026-12-31` `52c99fb` fix: 多档三维通勤分析默认显示等时台阶

### `classic-hiking-route-map`

- 提交数：`25`，区间：`2026-06-15` 至 `2026-12-31`
- `2026-06-15` `a7d4d94` Initial classic hiking route map skill
- `2026-06-18` `31f96b0` 从maplibre-common获取脚本
- `2026-09-22` `d71dc57` feat: load map engines from GIS Agent /lib
- `2026-10-26` `7d56838` chore: use MapLibre 5.24.0
- `2026-10-27` `df2a0e8` sync: update classic-hiking-route-map from local skills
- `2026-10-27` `cc1d326` Revert "sync: update classic-hiking-route-map from local skills"
- `2026-10-27` `58b99e4` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-30` `e2083d9` feat: rewrite hiking route map v2 (OSM points, BRouter trails, 3D flythrough)
- `2026-11-20` `266ed41` sync: unify Tianditu tk source and docs for classic-hiking-route-map
- `2026-12-04` `8aefb7c` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `c771af0` chore: align with the skill authoring standard
- `2026-12-04` `f8c6e48` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `c90d75b` 改用 maplibre-common 的 overpassQuery（节点轮换、坏镜像跳过）
- `2026-12-05` `2f46f85` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `4d8412f` --route 黄山 内置路线，修正鳌鱼峰关键词；未知参数退出；压缩 description
- `2026-12-06` `85d4887` 写明调用目标；摘要提示不需要再读或修改（skills-lint G1/G2/G5）
- `2026-12-06` `40a0ee4` 徒步路线图加等高线开关（dem-contour.js）
- `2026-12-06` `49c528d` Load net.mjs so offline runs use the skill-data snapshots
- `2026-12-10` `36e3b87` Overpass 不可用时改用 Overture 中的 OSM 命名要素定点
- `2026-12-10` `3e78a47` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-11` `b88e45a` 离线路线走网关 /route/v1/foot，不打 BRouter 和高程补全
- `2026-12-13` `0dfe658` feat(offline): 离线底图改写与海流/快照支持（r4 实测）
- `2026-12-16` `c6e79fd` 命名要素先读 Overture，取不到再 Overpass
- `2026-12-31` `64de97b` fix(offline): sample local trail elevations and hide incomplete profile estimates
- `2026-12-31` `c1cde6e` fix(offline): match Huangshan trail legs in route order and preserve elevations

### `community-life-circle-map`

- 提交数：`6`，区间：`2026-12-06` 至 `2026-12-31`
- `2026-12-06` `a3d70a2` 新增 community-life-circle-map：15 分钟社区生活圈评估（GB 50180-2018，路网步行距离，天地图 POI 补充，地名经天地图纠偏）
- `2026-12-06` `0fc0bef` docs: 空间库说明改为通用表述，不写本机只有哪些城市
- `2026-12-09` `e3a7e45` community-life-circle-map: 不再写死 public.<城市>_* 表，支持 --schema / --prefix
- `2026-12-10` `6cbdbe6` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-24` `8c72daf` 将标注入口和步行路网边界交点接入离线生活圈分析
- `2026-12-31` `f860d97` feat(offline): merge verified POI shards and separate inventories from life-circle assessments

### `disaster-event-brief-map`

- 提交数：`4`，区间：`2026-12-17` 至 `2026-12-31`
- `2026-12-17` `bbd436a` 新增 disaster-event-brief-map：灾害事件速报图
- `2026-12-17` `ed409b0` 取稿脚本、地形选项、来源链接弹窗
- `2026-12-18` `040620a` 取稿补位、非地震示例与三维等高线
- `2026-12-31` `4b9026b` feat(offline): build disaster briefs from local events, boundaries and map layers

### `earthquake-realtime-map`

- 提交数：`20`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `f43d598` 从maplibre-common获取脚本
- `2026-09-22` `ce9ffdc` feat: load map engines from GIS Agent /lib
- `2026-09-22` `ae8b53a` feat: switch Cesium product lib to 1.122
- `2026-09-24` `9988553` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `de26928` chore: use MapLibre 5.24.0
- `2026-10-27` `6e1dd7f` sync: update earthquake-realtime-map from local skills
- `2026-10-27` `1adf56b` Revert "sync: update earthquake-realtime-map from local skills"
- `2026-10-27` `c9b1dd1` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `3b16c53` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `de66a92` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `b222588` sync: unify Tianditu tk source and docs for earthquake-realtime-map
- `2026-12-04` `098a7fb` chore: align with the skill authoring standard
- `2026-12-04` `57344e2` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `b9be820` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `d87b288` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-10` `c4b1a15` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `f5a1637` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `5900cae` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-14` `79d2362` 修复三维模式报错 VEC is not defined
- `2026-12-31` `dc50eb5` fix(offline): select USGS snapshots by magnitude and time window

### `emergency-coverage-map`

- 提交数：`7`，区间：`2026-12-06` 至 `2026-12-31`
- `2026-12-06` `2eab634` 新增应急设施覆盖与选址技能：消防站 5 分钟 / 急救站 5 公里路网覆盖，人口覆盖率与最大覆盖选址
- `2026-12-06` `6276d18` docs: 空间库说明改为通用表述，不写本机只有哪些城市
- `2026-12-09` `05314fd` emergency-coverage-map: 不再写死 public.<城市>_* 表，支持 --schema / --prefix
- `2026-12-10` `7ace295` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-24` `f0eb787` 在离线覆盖分析中关联消防调派案例与院前急救统计
- `2026-12-31` `9ea44e9` feat(offline): filter local emergency station candidates by service type
- `2026-12-31` `2f6adf8` feat(offline): distinguish Wuchang fire and EMS candidates from medical facilities

### `eonet-event-map`

- 提交数：`23`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `3891999` 从maplibre-common获取脚本
- `2026-09-22` `e9cfab9` feat: load map engines from GIS Agent /lib
- `2026-09-22` `182fe76` feat: switch Cesium product lib to 1.122
- `2026-09-24` `492e802` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `b0e4951` chore: use MapLibre 5.24.0
- `2026-10-27` `d0e6873` sync: update eonet-event-map from local skills
- `2026-10-27` `529b831` Revert "sync: update eonet-event-map from local skills"
- `2026-10-27` `2f4ce84` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `fea1156` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `9bf3e19` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `c2348b4` sync: unify Tianditu tk source and docs for eonet-event-map
- `2026-12-04` `ae0edc3` chore: align with the skill authoring standard
- `2026-12-04` `024ff17` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `5c3defb` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `6127a46` fix: 修复 import 语法错误（tianditu import 被插进了 fs import 的花括号里，脚本无法运行）
- `2026-12-05` `032d230` 结尾打印事件清单；未知参数退出；记录数据来源
- `2026-12-06` `3a9afe0` fix: repair import and skip auto NASA fetch when offline snapshot missing
- `2026-12-10` `013cafc` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `dc9966e` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `a58420f` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-14` `2c84fc3` 修复三维模式报错 VEC is not defined
- `2026-12-31` `e056993` feat(offline): deduplicate EONET and local hazard feeds with source filters
- `2026-12-31` `271e812` fix(offline): deduplicate GDACS bulletins and retain their validity and status

### `flight-tracker-map`

- 提交数：`24`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `158e107` 从maplibre-common获取脚本
- `2026-09-22` `3fb7de7` feat: load map engines from GIS Agent /lib
- `2026-09-22` `16f8b8a` feat: switch Cesium product lib to 1.122
- `2026-09-24` `71bd4bb` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `2c50dcc` chore: use MapLibre 5.24.0
- `2026-10-27` `2c90056` sync: update flight-tracker-map from local skills
- `2026-10-27` `6b989a0` Revert "sync: update flight-tracker-map from local skills"
- `2026-10-27` `9537252` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `ea5afb4` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `ef643df` fix: harden network, startup, glyphs, escaping; use MapLibre 5.24.0
- `2026-11-20` `d94465d` sync: unify Tianditu tk source and docs for flight-tracker-map
- `2026-12-04` `5219c5e` chore: align with the skill authoring standard
- `2026-12-04` `c4022f1` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `c6eeb3d` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `b5945ad` 压缩 description 到 420 字节内
- `2026-12-06` `7f77a2c` 删掉未实现的单航班焦点模式与 --icao24/--callsign；补 skills-lint G1–G5
- `2026-12-06` `ed06729` OpenSky 覆盖按区域实测写入；“全球”请求默认用美国本土框，内陆城市如实说明可能为空
- `2026-12-06` `f49b915` fix: do not auto-fetch OpenSky when local snapshot is missing
- `2026-12-10` `928a8f7` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `5d00948` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `bd692f4` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-14` `d770155` 修复三维模式报错 VEC is not defined
- `2026-12-16` `0ad6143` 三维飞机图标 SVG 补宽高并整串编码，同色复用
- `2026-12-31` `0078a8d` feat(offline): normalize flight snapshots and use local imagery without live polling

### `geohazard-susceptibility-map`

- 提交数：`4`，区间：`2026-12-07` 至 `2026-12-31`
- `2026-12-07` `557c897` feat: 地质灾害易发性分区地图技能
- `2026-12-10` `56b0db7` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-31` `662bcea` feat(offline): read hazard inputs from local terrain and recorded datasets
- `2026-12-31` `80bbddb` feat(offline): use local terrain and Wuhan land cover for hazard screening

### `maplibre-common`

- 提交数：`77`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `7c31a2c` Add maplibre common skill
- `2026-06-24` `16159b2` 更新
- `2026-07-09` `08270cf` feat:fix tiantitu submains bug
- `2026-09-22` `2547fae` feat: load map engines from GIS Agent /lib
- `2026-09-23` `1621538` docs: require glyphs before text-field and sprite before icon-image
- `2026-10-26` `7ad45af` chore: upgrade vendored MapLibre to 5.24.0
- `2026-10-27` `314ddf9` sync: update maplibre-common from local skills
- `2026-10-30` `910ca1e` feat: add shared net layer and skill conventions; MapLibre 5.24.0 vendor
- `2026-11-03` `2037316` docs: require native symbol layers for map labels
- `2026-11-04` `056a506` docs: slim SKILL.md and add style validation rules
- `2026-11-04` `e7babb8` docs: merge tianditu basemap notes with geocoder guidance
- `2026-11-10` `2d0a3a0` docs(route): defer standard atlas/railway/road maps to tianditu-1m-atlas
- `2026-11-10` `de80757` Revert "docs(route): defer standard atlas/railway/road maps to tianditu-1m-atlas"
- `2026-11-20` `5e15651` sync: unify Tianditu tk source and docs for maplibre-common
- `2026-12-03` `c52c853` docs: add offline Tianditu deployment note
- `2026-12-04` `0f5534b` feat: no forced tianditu.md read; inline template and tk injection
- `2026-12-04` `9baca6b` chore: align with the skill authoring standard
- `2026-12-04` `d2ca05d` 规范：章节顺序/名称、参数表表头、代码块语言（S8–S11）并加入 skills-lint 检查
- `2026-12-05` `b2025a6` 共用 Overture 建筑读取：overture.mjs / overture-buildings.mjs 移入 scripts
- `2026-12-05` `38445cc` 共用 Overpass 查询与 Overture→OSM 转换
- `2026-12-05` `ec755e3` Serve prefetch snapshots from net.mjs when offline.
- `2026-12-05` `5438a04` skills-lint 新增 C8（node --check）；tianditu.mjs 经软链接调用时也能识别为主程序；压缩 description
- `2026-12-06` `091c3dc` 编写准则与 skills-lint 移到 gisagent docs/skill-dev（开发侧工具不随技能分发）
- `2026-12-06` `8b23f5c` feat(offline): match catalog by canonical URL, pathname, GBIF and Amap
- `2026-12-06` `868a186` fix(offline): match Overpass requests by query content, not URL
- `2026-12-06` `19a45fb` vendor 新增 dem-contour.js（Terrarium 实时等高线）和 field-smooth.js（粗网格平滑加密），供渲染脚本内联
- `2026-12-06` `f4cd901` fix(offline): stop keyed lookups falling back by path; let in-cluster hosts through
- `2026-12-06` `98b4d32` net.mjs: offline Tianditu lookups and exact-only recorded answers
- `2026-12-06` `5c18ec4` net.mjs: pick the Overpass snapshot that covers more of the query
- `2026-12-06` `54e4fd4` net.mjs: rank Overpass snapshots by shared tag keys before coverage
- `2026-12-06` `a49c68e` net.mjs: match Open-Meteo snapshots by coordinate, variable and unit
- `2026-12-06` `fa5d96b` check-style.mjs: catch invalid MapLibre styles before a page is delivered
- `2026-12-06` `2e773fd` check-style.mjs: validate the style as passed to new Map / setStyle
- `2026-12-06` `2a15cce` check-style.mjs: no false errors from values the sandbox cannot compute
- `2026-12-09` `25fd9cc` maplibre-common: 禁止页面运行时请求第三方数据接口，补行政区划图做法
- `2026-12-09` `3fa7bc5` maplibre-common: 新增 osm-tables.mjs，按 schema / 前缀查找 OSM 图层表
- `2026-12-10` `428f8f5` Persistent cache dir for Overture tiles (cache-dir.mjs)
- `2026-12-10` `fc8d0c4` 新增免费数据源清单；overture-osm 增加 overtureNamedElements
- `2026-12-10` `3945c9f` 数据源清单：加入按需查内部空间库与空间服务的规则；改名为“数据源清单”；去掉日期
- `2026-12-10` `2b9ebda` overtureSceneElements：base 主题取不到时照常返回道路
- `2026-12-11` `083d2b3` 离线时从 PostGIS 网关读 Overture 建筑，不再打公网 PMTiles
- `2026-12-11` `f0c62bd` 新增「图面 / 图纸坐标」：MapGIS、CAD 无地理位置数据画不叠底图的平面图
- `2026-12-13` `a8a78cb` feat(offline): applyOfflineBasemap 重写 + restampHtmlFile（天地图/CARTO/OSM/高德统一走网关）
- `2026-12-13` `77192cc` fix(net): Overpass 点状快照（山峰/景点）城市级查询命中
- `2026-12-15` `422ba60` fix(offline): /proc/1/environ 兜底，子进程把 GISAGENT_OFFLINE_DATA 改 0 也绕不过断网
- `2026-12-15` `3c02cc2` feat(offline): 共享 overture.mjs 支持 local:<region>（网关 PMTiles）
- `2026-12-15` `27c70a8` fix(offline): 本地 Overture 包按 OSM 结构读取道路（subtype 缺失时用 highway/class）
- `2026-12-16` `0f4e33c` 不要用 setTimeout + !isStyleLoaded() 判断样式未加载
- `2026-12-16` `2f8524a` check-style：页面漏写 maplibre-gl.js 的 script 标签时报错
- `2026-12-16` `8538f71` Overpass 被封或返回空时换节点；Overture 作城市/省市范围首选数据源；whenStyleReady 改判 style._loaded
- `2026-12-24` `bebf8ba` 提供离线区域查询、站点匹配与 WorldPop 网格读取工具
- `2026-12-26` `3ca77ea` feat: generate restorable offline PLBGFW scenes with a shared local engine
- `2026-12-26` `cff6e6e` feat: add offline PLBGFW scene export, restore and verified local recalculation
- `2026-12-26` `3344ccd` Merge portable PLBGFW scene export and replay while preserving installed pack and serve
- `2026-12-26` `c0bf857` feat: deliver V2.2 coverage evidence, map layers and acceptance reports in both offline scenes
- `2026-12-26` `72a3e33` feat: separate private PLBGFW delivery from clean scenes and verify offline replays
- `2026-12-26` `7d1e75c` fix: link GISAgent scene downloads and document offline Python startup
- `2026-12-26` `435bb5a` feat: enable bounded in-session PLBGFW recalculation and filter linked quality findings
- `2026-12-26` `5317a68` feat: expose PLBGFW area and supplement evidence in both offline scene profiles
- `2026-12-26` `a9105bc` fix: preserve portable PLBGFW preflight checks across delivery and replay
- `2026-12-26` `ddf7d47` fix: bundle PLBGFW governance modules and expose residual evidence in both scene profiles
- `2026-12-26` `02968ba` feat: review PLBGFW geometry and export verified evidence in both offline profiles
- `2026-12-26` `e206c1a` feat: inspect source replacement evidence and residual geometry in both PLBGFW scenes
- `2026-12-26` `6f9e9ff` fix: include PLBGFW 2.4.2 calculation and review dependencies in offline scenes
- `2026-12-28` `76a9ee1` fix: verify V2.5 PLBGFW offline exports in isolation and test all three skills
- `2026-12-28` `22e3683` ci: use the shared Docker runner mirrors for PLBGFW integration
- `2026-12-28` `9c2620d` feat(ui): align both offline PLBGFW scenes with parcel publishing
- `2026-12-28` `d4ee555` feat: 在地图复核中展示签发处置路径与写零证据并验证离线重算
- `2026-12-29` `ede4f3d` fix: 离线场景包纳入 V2.6 复检依赖
- `2026-12-29` `d87a6b9` feat: 在场景中核对裁切分件和未取整缺口并打包对照模块
- `2026-12-29` `f5b6dcf` feat: connect PLBGFW previews to session compute and exercise browser round trips in CI
- `2026-12-29` `7a5ddd2` feat: expose primary downloads and verify both GISAgent scene generators in Chromium
- `2026-12-29` `e74ef53` fix: forward filtered parcel review JSON through the preview host and test unsigned exports
- `2026-12-29` `7e09344` feat: 统一 SLD 生成校验、行业图例和二三维交互分析
- `2026-12-29` `7225e14` feat: 在 PLBGFW 上传重算地图内集成质检与验收
- `2026-12-31` `58456b0` feat(offline): separate basemap sources and share local terrain, places and PMTiles readers
- `2026-12-31` `a6df68c` feat(offline): resolve local data across primary and supplemental roots

### `nightlight-map`

- 提交数：`17`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `fd8e205` 从maplibre-common获取脚本
- `2026-09-22` `b86d508` feat: load map engines from GIS Agent /lib
- `2026-09-22` `f6b9df4` feat: switch Cesium product lib to 1.122
- `2026-09-24` `bd1142f` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `80e9596` chore: use MapLibre 5.24.0
- `2026-10-27` `cf72bd1` sync: update nightlight-map from local skills
- `2026-10-27` `6e369b3` Revert "sync: update nightlight-map from local skills"
- `2026-10-27` `48c2d30` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `15b8444` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-11-20` `2918eda` sync: unify Tianditu tk source and docs for nightlight-map
- `2026-12-04` `bba523d` chore: align with the skill authoring standard
- `2026-12-04` `dd1bd05` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `57fafed` feat: 夜光对比一次出图——双时相卷帘、标题参数、可用日期检查
- `2026-12-06` `22a0cef` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-10` `82ced62` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `2c10550` feat(offline): 夜光影像改走网关预抓（Black Marble 2012/2016、VIIRS N20 两期）
- `2026-12-31` `3eddc3f` fix(offline): select available Black Marble and NOAA-20 layers by date and extent

### `nowcasting-map`

- 提交数：`16`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `0c3ce4a` 从maplibre-common获取脚本
- `2026-09-22` `2bf031b` feat: load map engines from GIS Agent /lib
- `2026-10-26` `d1980ea` chore: use MapLibre 5.24.0
- `2026-10-27` `7632f84` sync: update nowcasting-map from local skills
- `2026-10-30` `527acbf` fix: harden network, startup; use MapLibre 5.24.0
- `2026-11-20` `5a94c3c` sync: unify Tianditu tk source and docs for nowcasting-map
- `2026-12-04` `9c0a43f` chore: align with the skill authoring standard
- `2026-12-04` `ea480d5` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `2e0cf0a` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `0227228` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `4e60057` fix: prefer local weather-maps.json before RainViewer
- `2026-12-10` `8e67c46` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `d034c4e` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `72e45c2` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-14` `44c31bf` feat(offline): 雷达 13 帧改走网关 rainviewer_00..12，不再打 RainViewer
- `2026-12-31` `2a02aca` fix(offline): match radar tiles by observation time and limit replay to valid zooms

### `openmeteo-contour-forecast-map`

- 提交数：`29`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `f2319e5` 从maplibre-common获取脚本
- `2026-09-22` `fefd5ba` feat: load map engines from GIS Agent /lib
- `2026-09-22` `b722bb2` feat: switch Cesium product lib to 1.122
- `2026-09-24` `41fa57a` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `617ba76` chore: use MapLibre 5.24.0
- `2026-10-27` `9fcc42d` sync: update openmeteo-contour-forecast-map from local skills
- `2026-10-27` `4d447bc` Revert "sync: update openmeteo-contour-forecast-map from local skills"
- `2026-10-27` `7c286e4` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `6c2dd44` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `7cc6ae1` fix: harden network, startup, glyphs; use MapLibre 5.24.0
- `2026-11-20` `772a971` sync: unify Tianditu tk source and docs for openmeteo-contour-forecast-map
- `2026-12-04` `29589b1` chore: align with the skill authoring standard
- `2026-12-04` `2244db6` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `d3917e0` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `1618854` fix: 修复 import 语法错误；多要素一次抓取、按配额分批、限流自动重试
- `2026-12-06` `522bdd7` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-06` `95b423e` fix: repair import; skip live grid fetch without a local snapshot
- `2026-12-06` `5fe95d8` 等值线先在网格上平滑加密（高斯 + 双三次，同 MetPy zoom_xarray）再画，去掉边框线；Cesium 点 3D 才加载，数据时间轴只存一份
- `2026-12-06` `facaf09` 配额用完立即停并说明原因（不经 net.mjs 的 429 重试，避免误报超时），全部失败退出码 3；抓取失败的点保留占位，不再错位
- `2026-12-06` `dec3b34` 海洋要素按有无数据划平滑海岸线，陆地不着色不画线；海洋要素和风场默认 22×22（一分钟配额内抓完，海温 65 s → 4 s）
- `2026-12-06` `39c9445` 填色默认连续渐变、矢量要素加流动粒子；海流方向按“流向”换算，浪高 / 海流按自身量级着色
- `2026-12-06` `869c4b4` offline: 无预取快照时页面提示「无离线数据」；SKILL.md 说明覆盖区域并要求停止
- `2026-12-06` `3205562` SKILL.md：预抓覆盖按现在的默认网格写（风场与海洋要素 22×22）
- `2026-12-10` `af9a55d` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `62308e8` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `90dba1f` merge: 合并离线河北快照（offline-r4-20261213）
- `2026-12-14` `295c41f` 修复三维模式报错 VEC is not defined
- `2026-12-31` `623d2c3` feat(offline): load available Hebei temperature grids and their original time steps
- `2026-12-31` `4a1bb40` fix(offline): resolve Hebei temperature grids within a single forecast batch

### `osint-command-dashboard`

- 提交数：`17`，区间：`2026-10-29` 至 `2026-12-31`
- `2026-10-29` `126506e` feat: add OSINT command dashboard skill
- `2026-11-20` `25a3db5` sync: unify Tianditu tk source and docs for osint-command-dashboard
- `2026-11-30` `71f42ca` feat: fall back to satvisor-data mirror for satellite ephemeris
- `2026-12-04` `65ea047` chore: align with the skill authoring standard
- `2026-12-04` `56b7ad9` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `86dc6aa` 核电站图层改用 maplibre-common 的 overpassQuery
- `2026-12-05` `61b6111` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `745299b` 压缩 description 到 420 字节内
- `2026-12-06` `49b5536` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `2cad193` 按实测修正 OpenSky 国内覆盖说明
- `2026-12-06` `ea3ca99` Load net.mjs so offline runs use the skill-data snapshots
- `2026-12-10` `4c29b4f` 前台运行构建并加总时限 --deadline，避免回复里没有地图
- `2026-12-10` `1b73af4` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `c01f8cd` feat(offline): 离线底图改写与海流/快照支持（r4 实测）
- `2026-12-31` `2b6fc04` feat(offline): load dashboard snapshots and disable unavailable live layers
- `2026-12-31` `1c23bfe` feat(offline): use OSM nuclear facility snapshots with a WRI fallback
- `2026-12-31` `c443bbd` feat(offline): select dashboard snapshots by source time and normalize flight data

### `poi-heatmap-map`

- 提交数：`19`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `6e28cec` 从maplibre-common获取脚本
- `2026-09-22` `e357a30` feat: load map engines from GIS Agent /lib
- `2026-10-26` `1c964c9` chore: use MapLibre 5.24.0
- `2026-10-27` `082bcc8` sync: update poi-heatmap-map from local skills
- `2026-10-30` `aa51e1c` fix: harden network, startup, glyphs, escaping; use MapLibre 5.24.0
- `2026-11-20` `670e4f3` sync: unify Tianditu tk source and docs for poi-heatmap-map
- `2026-12-04` `61a0f66` chore: align with the skill authoring standard
- `2026-12-04` `c570abe` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `ac38c8b` Overpass 不可用时改用 Overture places；全部失败退出码 3，不生成空页面
- `2026-12-05` `cb6a4db` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `42cb183` 范围按地名走天地图：新增 --place/--city/--radius/--geo-bbox/--title
- `2026-12-05` `bb99b86` --no-fetch 时沿用工作空间 data/poi.json 的范围，不访问天地图
- `2026-12-06` `b3a98d6` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-10` `8a13328` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `9094cea` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `a49b3ed` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-16` `19f9d49` 先读 Overture places，类型对不上或取不到时再查 Overpass
- `2026-12-31` `795a7ce` feat(offline): filter local facilities by extent and improve heatmap context
- `2026-12-31` `aad3989` feat(poi): 接入 Gateway，增加三维热力峰、蜂窝柱与建筑热力视图

### `protected-area-map`

- 提交数：`26`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `be74026` 从maplibre-common获取脚本
- `2026-09-22` `1dd8f82` feat: load map engines from GIS Agent /lib
- `2026-09-22` `6c0b596` feat: switch Cesium product lib to 1.122
- `2026-09-24` `a43ba46` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `33e91da` chore: use MapLibre 5.24.0
- `2026-10-27` `0e49004` sync: update protected-area-map from local skills
- `2026-10-27` `4607086` Revert "sync: update protected-area-map from local skills"
- `2026-10-27` `cdabea8` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `1acf85e` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `9fa5b6f` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `33296db` sync: unify Tianditu tk source and docs for protected-area-map
- `2026-12-04` `895e83d` chore: align with the skill authoring standard
- `2026-12-04` `9c8d826` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `ee315e2` Overpass 全部节点失败时退出码 3，不再生成空地图；改用共用节点轮换
- `2026-12-05` `debe14c` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `ac8f7cc` 压缩 description 到 420 字节内
- `2026-12-06` `e14fac3` protected-area-map：--region/--adcode 取 DataV 边界并裁剪、打印摘要
- `2026-12-06` `453debe` 保护区地图：Overpass 不可用时改用 Overture 兜底
- `2026-12-10` `25030fd` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `a7e3ed8` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `cffa2c3` merge: 合并离线快照支持（offline-r4-20261213）
- `2026-12-14` `c55f6aa` 修复三维模式报错 VEC is not defined
- `2026-12-16` `5adf3d8` 省市范围先读 Overture 保护区，取不到再查 Overpass
- `2026-12-31` `d4d79c2` feat(offline): read regional protected areas from indexed GeoPackages
- `2026-12-31` `5ad828d` feat(offline): combine protected area packages and report missing coverage
- `2026-12-31` `9c7598d` feat(offline): distinguish protected area reference points from boundaries

### `retail-site-selection-map`

- 提交数：`8`，区间：`2026-12-06` 至 `2026-12-31`
- `2026-12-06` `f7271bd` 新增 retail-site-selection-map：零售选址与商圈分析（步行商圈、WorldPop 2020 人口、Huff 模型、竞品 / 交通 / 配套打分，天地图 POI 补充，地名经天地图纠偏）
- `2026-12-06` `84c140b` SKILL.md：回复要点去掉开发时的竞品数，并说明不要预估天地图补充数量
- `2026-12-06` `9413400` docs: 空间库说明改为通用表述，不写本机只有哪些城市
- `2026-12-09` `d05ddd6` retail-site-selection-map: 不再写死 public.<城市>_* 表，支持 --schema / --prefix
- `2026-12-10` `72cc342` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-31` `3e2e210` feat(offline): use local competitor, amenity and population data for site selection
- `2026-12-31` `0bb0a33` feat(offline): deduplicate Jianghan convenience stores and flag walking data limits
- `2026-12-31` `dcf96d7` feat(offline): map Jianghan walking reach and WorldPop population grids

### `route-navigation`

- 提交数：`17`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `d6b632c` 从maplibre-common获取脚本
- `2026-09-22` `70db3ae` feat: load map engines from GIS Agent /lib
- `2026-10-26` `cd7cac8` chore: use MapLibre 5.24.0
- `2026-10-27` `a19ea91` sync: update route-navigation from local skills
- `2026-10-30` `32a7e35` fix: harden startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `f0fe2f5` sync: unify Tianditu tk source and docs for route-navigation
- `2026-12-04` `bf45a8e` chore: align with the skill authoring standard
- `2026-12-04` `515ffe2` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `f01718b` 压缩 description 到 420 字节内
- `2026-12-06` `62db1f1` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `0b53013` 新增 --city/--place/--from/--to/--via 起终点经天地图定位并预置路线；页面搜索先在视野附近搜天地图 POI；fitBounds 内边距按地图尺寸自适应
- `2026-12-10` `4fd07ff` 默认在线走公网 OSRM，GISAGENT_OFFLINE_DATA=1 才用库内 pgRouting
- `2026-12-10` `bb15f1f` 路径失败提示中文化；只采用最后一次路径请求的结果；安全写入路由地址
- `2026-12-10` `ecb1fe2` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-11` `af936bb` 离线路由地址改走公共 offline.mjs / 网关 pgRouting
- `2026-12-14` `9cccd56` feat(offline): 路由页底图走网关 gaode_vec，路由走内网 pgRouting
- `2026-12-31` `ce0c84d` fix(offline): preserve route tile helpers and search the local place index

### `satellite-tracker-map`

- 提交数：`13`，区间：`2026-10-29` 至 `2026-12-31`
- `2026-10-29` `6bf2de0` feat: add satellite tracker skill (CelesTrak GP + SGP4, globe, passes)
- `2026-11-20` `5424938` sync: unify Tianditu tk source and docs for satellite-tracker-map
- `2026-11-30` `683a86d` feat: fall back to satvisor-data mirror when CelesTrak fails
- `2026-12-04` `9c25aaa` chore: align with the skill authoring standard
- `2026-12-04` `9eebbed` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `7e340ef` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `00ef8b0` 压缩 description 到 420 字节内
- `2026-12-06` `f11b431` satellite-tracker-map：--focus 支持多颗，摘要直接列过境预报
- `2026-12-06` `f552455` 新增 --observer-place：观测点经天地图定位，国外地名退出 3
- `2026-12-06` `8328e7b` Load net.mjs so offline runs use the skill-data snapshots
- `2026-12-10` `401e4a8` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `18a7c63` feat(offline): 离线底图改写与海流/快照支持（r4 实测）
- `2026-12-31` `91a170c` feat(offline): select local orbit groups by epoch and deduplicate NORAD IDs

### `sea-level-rise-map`

- 提交数：`12`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `bcf7224` 从maplibre-common获取脚本
- `2026-09-22` `33cfa5d` feat: load map engines from GIS Agent /lib
- `2026-10-26` `b38c910` chore: use MapLibre 5.24.0
- `2026-10-27` `c3515d9` sync: update sea-level-rise-map from local skills
- `2026-10-30` `3c6f701` fix: harden network, startup; use MapLibre 5.24.0
- `2026-11-20` `aebc47f` sync: unify Tianditu tk source and docs for sea-level-rise-map
- `2026-12-04` `e877c95` fix: name per-grid GeoJSON after the resolved output path
- `2026-12-04` `c79796a` chore: align with the skill authoring standard
- `2026-12-04` `90e798f` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `a3821e5` --region 内置 13 个沿海区域、--adcode 取 DataV 外包框；GeoJSON 写 data/；打印淹没比例
- `2026-12-10` `93febcb` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-31` `112f8d6` feat(offline): load coastal DSM grids and separate terrain reference cells

### `self-driving-escape-map`

- 提交数：`17`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `0f6ab92` 从maplibre-common获取脚本
- `2026-09-22` `62f36cc` feat: load map engines from GIS Agent /lib
- `2026-10-26` `289b9d7` chore: use MapLibre 5.24.0
- `2026-10-27` `8f91503` sync: update self-driving-escape-map from local skills
- `2026-10-30` `76b0b5a` fix: harden network, glyphs, escaping; use MapLibre 5.24.0
- `2026-11-20` `331ac35` sync: unify Tianditu tk source and docs for self-driving-escape-map
- `2026-12-04` `4bec777` chore: align with the skill authoring standard
- `2026-12-04` `e21c17b` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `33ca7ce` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `6266394` 压缩 description 到 420 字节内
- `2026-12-06` `d65a09b` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `e93b061` 新增 --place/--city：出发地经天地图定位，不再需要 agent 填 --center
- `2026-12-10` `247fc07` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-11` `44eba38` 离线路线走网关 pgRouting，兼容 MultiLineString
- `2026-12-13` `98130da` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `d2e98be` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-31` `ce4b91a` feat(offline): match directional driving routes to verified endpoint pairs

### `shipping-ais-map`

- 提交数：`20`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `be17c9e` 从maplibre-common获取脚本
- `2026-09-22` `6257e2a` feat: load map engines from GIS Agent /lib
- `2026-09-22` `bf8011d` feat: switch Cesium product lib to 1.122
- `2026-09-24` `70c66a0` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `3383d62` chore: use MapLibre 5.24.0
- `2026-10-27` `f12a1e4` sync: update shipping-ais-map from local skills
- `2026-10-27` `5360060` Revert "sync: update shipping-ais-map from local skills"
- `2026-10-27` `082793d` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `22f76a4` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `2d661af` fix: harden startup, glyphs, escaping; use MapLibre 5.24.0
- `2026-11-20` `b2b440d` sync: unify Tianditu tk source and docs for shipping-ais-map
- `2026-12-04` `2e8feb6` chore: align with the skill authoring standard
- `2026-12-04` `626aa44` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `a369b38` 压缩 description 到 420 字节内
- `2026-12-06` `23d6e70` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `4e01138` 船舶 AIS 改为示意图：去掉“实时”，页面注明样本数据非实时；记录 Digitraffic 免 key 来源
- `2026-12-10` `c4e6908` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `34ab66e` 修复三维模式报错 VEC is not defined
- `2026-12-31` `1cdc01e` fix(offline): use local shipping basemaps and identify simulated AIS positions
- `2026-12-31` `e7e07f0` feat(offline): overlay local ocean currents separately from simulated AIS positions

### `space-weather-aurora-map`

- 提交数：`12`，区间：`2026-10-29` 至 `2026-12-31`
- `2026-10-29` `a98bb7b` feat: add space weather and aurora skill
- `2026-11-20` `7207455` sync: unify Tianditu tk source and docs for space-weather-aurora-map
- `2026-12-04` `15c5102` chore: align with the skill authoring standard
- `2026-12-04` `b917a00` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `d54c955` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `99f908d` 压缩 description 到 420 字节内
- `2026-12-06` `746627d` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `2117220` 新增 --observer-place：观测点经天地图定位，排在观测点列表最前
- `2026-12-06` `21bbbd1` Load net.mjs so offline runs use the skill-data snapshots
- `2026-12-10` `953edc5` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `83ed815` feat(offline): 离线底图改写与海流/快照支持（r4 实测）
- `2026-12-31` `c1b9ca9` feat(offline): assemble SWPC snapshots with per-product timestamps

### `stac-browser-map`

- 提交数：`21`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `894200d` 从maplibre-common获取脚本
- `2026-09-22` `ef1bc36` feat: load map engines from GIS Agent /lib
- `2026-09-22` `18639ea` feat: switch Cesium product lib to 1.122
- `2026-09-24` `45ac968` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `6dd0a7f` chore: use MapLibre 5.24.0
- `2026-10-27` `19e1511` sync: update stac-browser-map from local skills
- `2026-10-27` `41abc41` Revert "sync: update stac-browser-map from local skills"
- `2026-10-27` `cc31e43` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `91c9cda` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `e0d86bc` fix: harden network, startup; use MapLibre 5.24.0
- `2026-11-20` `abb0547` sync: unify Tianditu tk source and docs for stac-browser-map
- `2026-12-04` `0c37ac6` chore: align with the skill authoring standard
- `2026-12-04` `df64ed6` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `fd9edd8` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `3ae4480` 压缩 description 到 420 字节内
- `2026-12-06` `316c7a8` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-10` `f6284b4` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `e92c1d8` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `49af985` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-14` `460045c` 修复三维模式报错 VEC is not defined
- `2026-12-31` `f3aa5ae` feat(offline): search local Sentinel-2 items and bundle previews and clips

### `statistical-thematic-map`

- 提交数：`25`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `df3e46b` 从maplibre-common获取脚本
- `2026-09-22` `c50b962` feat: load map engines from GIS Agent /lib
- `2026-10-26` `f853f73` chore: use MapLibre 5.24.0
- `2026-10-27` `8b50d0e` sync: update statistical-thematic-map from local skills
- `2026-10-30` `12558c3` docs: add GB/T 18317 basis and 17797 erratum
- `2026-10-30` `3e83185` Revert "docs: add GB/T 18317 basis and 17797 erratum"
- `2026-10-30` `db4f6f0` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `547cd95` sync: unify Tianditu tk source and docs for statistical-thematic-map
- `2026-12-04` `d06bd8f` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `6aab89b` chore: align with the skill authoring standard
- `2026-12-04` `e8c0be4` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `4fbf73a` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `1a0e696` statistical-thematic-map: 内置官方统计快照，一次调用出图
- `2026-12-05` `054403e` docs: 数据缺失时按官方来源联网取数，写清来源、搜索词和预算
- `2026-12-06` `be6246f` 补数据来源小节；摘要提示不需要再读或修改 HTML（skills-lint G3/G5）
- `2026-12-07` `0e24e79` fix: 内置统计数据移出 assets/data；离线 seed 说明只在离线部署时适用
- `2026-12-07` `96815c2` merge: 合并 statistical-thematic-map 分支（离线说明已按在线/离线限定改写进 main）
- `2026-12-07` `73f6b66` docs: route place/brand counts to postgis-cli before web scraping
- `2026-12-09` `2e8ee7c` fetch-boundary: 内置表查不到时用 DataV 全国区划清单查编码
- `2026-12-10` `733cf20` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `1b300a4` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `41019ae` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-24` `e473b19` 离线湖北统计图使用完整省级边界并校验 17 个地区
- `2026-12-31` `ad77259` feat: 统计专题图支持分区图表、三维堆叠柱、多期联动和 A4 报告导出
- `2026-12-31` `a43d00b` merge: 保留湖北离线全量边界校验，关联首页多图表和三维堆叠柱示例

### `storymap-template`

- 提交数：`18`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `b1b4068` 从maplibre-common获取脚本
- `2026-09-22` `8db9909` feat: load map engines from GIS Agent /lib
- `2026-10-26` `e3d530a` chore: use MapLibre 5.24.0
- `2026-10-27` `cedbf01` sync: update storymap-template from local skills
- `2026-10-30` `2bfc9df` fix: harden network, glyphs, escaping; use MapLibre 5.24.0
- `2026-11-20` `883ac1c` sync: unify Tianditu tk source and docs for storymap-template
- `2026-12-04` `bc2faa8` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `cadfb42` chore: align with the skill authoring standard
- `2026-12-04` `601f4a6` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `05aa714` feat: 地图故事一次出图——内置示例固化坐标、编码越界自动重试、去掉抓图流程
- `2026-12-05` `69ad9ac` 江汉关改用江汉关大楼坐标
- `2026-12-06` `0b7c7f5` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-06` `82552f8` 地名定位改用 resolve-place（含 POI 兜底和 bound 校验），去掉伪装 User-Agent 的直连代码
- `2026-12-10` `53dc713` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-23` `06febe7` 升级故事地图的卡片演示、地形地物动画和飞行底图预加载
- `2026-12-31` `6dda00e` fix(offline): keep story chapters and local media without external image requests
- `2026-12-31` `bedf531` feat(offline): load Chongqing story layers from local Atlas and metro data
- `2026-12-31` `c12c3f0` feat(offline): select matching Chongqing Atlas layers for each story location

### `tide-gauge-map`

- 提交数：`22`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `cdb80b3` 从maplibre-common获取脚本
- `2026-09-22` `2c6b7f4` feat: load map engines from GIS Agent /lib
- `2026-09-22` `544fcfa` feat: switch Cesium product lib to 1.122
- `2026-09-24` `bca992c` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `97fac79` chore: use MapLibre 5.24.0
- `2026-10-27` `9b040d6` sync: update tide-gauge-map from local skills
- `2026-10-27` `3d71c5e` Revert "sync: update tide-gauge-map from local skills"
- `2026-10-27` `63925f4` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `f0f98f8` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `d37d32d` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `f9400ab` sync: unify Tianditu tk source and docs for tide-gauge-map
- `2026-12-04` `a74d827` chore: align with the skill authoring standard
- `2026-12-04` `7ffbf3e` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `9da78bb` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `bccf898` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-10` `ef4587d` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `b74dd5d` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `31fdcea` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-14` `577d515` 修复三维模式报错 VEC is not defined
- `2026-12-24` `48826f1` 展示离线潮位、基准面及历史观测的邻站参考
- `2026-12-31` `14c6ee0` fix(offline): join tide gauges to observations and distinguish archived values
- `2026-12-31` `96f1259` feat(offline): merge tide snapshots by station and flag stale readings

### `tourist-attraction-map`

- 提交数：`21`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `e03d847` 从maplibre-common获取脚本
- `2026-09-22` `0936344` feat: load map engines from GIS Agent /lib
- `2026-10-26` `3aefc1b` chore: use MapLibre 5.24.0
- `2026-10-27` `92d5335` sync: update tourist-attraction-map from local skills
- `2026-10-30` `aa400a8` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-12-04` `5bfd16a` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `8965ad2` chore: align with the skill authoring standard
- `2026-12-04` `f3db104` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `4868e4c` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `300d104` 内置杭州 26 个景点；--places 脚本编码；未知参数退出；摘要
- `2026-12-06` `b05d3d7` 规则补“不要改 HTML”（skills-lint G2）
- `2026-12-10` `8890ffb` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `1dd7da9` feat(offline): 离线底图改写与海流/快照支持（r4 实测）
- `2026-12-16` `160f975` 景点分布图：五套风格、真实水系路网底图、浮雕沙盘、地标插画
- `2026-12-16` `328f99d` 景点分布图：知名景点专属插画，重点景点缺图时提示检索或生成
- `2026-12-16` `7397b4a` 景点分布图：插画按清单顺序占位；坐标待核实的提示写明原因和处理办法
- `2026-12-16` `a878669` SKILL.md：说明脚本会核对天地图匹配结果，带“?”的点怎么处理
- `2026-12-16` `c288c79` 景点分布图：外缘投影改用错开叠放的面，去掉毛刺；数据文件名带风格
- `2026-12-16` `eec2fae` 景点分布图：景点按区县均衡分布，内置杭州清单补齐 13 个区县
- `2026-12-22` `219829b` 区分景点分布总览与 CityWalk 步行路线规划的适用场景
- `2026-12-31` `418a9e8` feat(offline): match Hubei attraction listings to local place candidates

### `typhoon-track-map`

- 提交数：`18`，区间：`2026-09-22` 至 `2026-12-31`
- `2026-09-22` `6d22d3c` feat: load map engines from GIS Agent /lib
- `2026-09-22` `895a496` feat: switch Cesium product lib to 1.122
- `2026-09-24` `cf94fd7` fix: keep Cesium logo and imagery credits visible
- `2026-10-27` `2e25795` sync: update typhoon-track-map from local skills
- `2026-10-27` `4a27875` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `6a662d3` fix: harden escaping
- `2026-11-20` `a05d8e1` sync: unify Tianditu tk source and docs for typhoon-track-map
- `2026-12-04` `e752765` chore: align with the skill authoring standard
- `2026-12-04` `b784e63` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `02d85d2` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `370a428` 压缩 description 到 420 字节内
- `2026-12-06` `abe6c53` typhoon-track-map：自动预选最新台风、视角对准路径、打印摘要
- `2026-12-06` `c6be230` feat: copy prefetch Typhoon JSON next to HTML and prefer local files
- `2026-12-06` `39d0d66` Import the fs/path helpers the offline copy uses
- `2026-12-10` `a5705db` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `6d589a1` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `8609bcb` merge: 合并离线底图与快照支持（offline-r4-20261213）
- `2026-12-31` `ad94dcc` feat(offline): load local typhoon tracks and distinguish missing and empty lists

### `urban-flood-map`

- 提交数：`5`，区间：`2026-12-06` 至 `2026-12-31`
- `2026-12-06` `497fc1c` feat: 新增 urban-flood-map 内涝淹没模拟技能（二维 / 三维）
- `2026-12-06` `cf50bd5` docs: 空间库说明改为通用表述，不写本机只有哪些城市
- `2026-12-09` `a004598` urban-flood-map: 不再写死 public.<城市>_* 表，支持 --schema / --prefix
- `2026-12-10` `5aa21bd` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-31` `14f954c` feat(offline): use local terrain and population grids for flood scenarios

### `watershed-hydrology-map`

- 提交数：`5`，区间：`2026-12-06` 至 `2026-12-31`
- `2026-12-06` `0d6e54e` 新增流域水文分析技能：填洼、D8 流向、汇流累积、Strahler 河网、流域划分，页面单击提取集水区
- `2026-12-10` `4f68991` 数据文件按页面文件名命名，同一工作区生成多张流域图不再互相覆盖
- `2026-12-10` `71c4ac0` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-31` `70e1517` feat(offline): use local terrain tiles for watershed analysis and display
- `2026-12-31` `975f985` feat(offline): preview Mulan Mountain terrain and water features when fine DEM coverage is incomplete

### `weather-visualization-map`

- 提交数：`15`，区间：`2026-06-18` 至 `2026-12-31`
- `2026-06-18` `8d85ce7` 从maplibre-common获取脚本
- `2026-09-22` `498b2e6` feat: load map engines from GIS Agent /lib
- `2026-09-22` `886ebd9` feat: switch Cesium product lib to 1.122
- `2026-10-30` `554fa2f` fix: harden escaping
- `2026-11-20` `e236b09` sync: unify Tianditu tk source and docs for weather-visualization-map
- `2026-12-04` `f693a8f` chore: align with the skill authoring standard
- `2026-12-04` `23c6601` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `e59cd54` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `cf008f2` --region 浙江 内置视角和 11 个地市快速定位，--places 编码；雷达缺象限/过期时提示不报错
- `2026-12-06` `c522b57` feat: copy radar/cloud/rain snapshots next to HTML and prefer local files
- `2026-12-10` `05cceed` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `214acea` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `d18f530` merge: 合并离线天气快照（offline-r4-20261213）
- `2026-12-31` `5d3e52f` feat(offline): distinguish Zhejiang radar mosaics and Hangzhou station observations
- `2026-12-31` `7c184c7` feat(offline): expose Zhejiang station radar archives and flag rainfall timestamps

### `urban-spatial-monitoring`

- 提交数：`1`，区间：`2026-12-30` 至 `2026-12-30`
- `2026-12-30` `a14dddc` feat: 新增城市国土空间监测质检与三维漫游技能

### `bdc-registration-tables`

- 提交数：`8`，区间：`2026-12-24` 至 `2026-12-29`
- `2026-12-24` `771c9fd` feat: add BDC registration table validation and multi-village merge for GISAgent Docker sessions
- `2026-12-24` `962c8b8` feat: generate and validate five BDC registration sheets from template rules in GISAgent V2.0
- `2026-12-24` `02a474f` feat: support Simplified and Traditional Chinese in BDC extraction, merge and reports (V2.1)
- `2026-12-24` `5bd4a47` test: compare Chinese report modes across check, merge and extraction in isolated sessions
- `2026-12-25` `e27b6eb` feat: 更新不动产入库表自动生成与核查的简繁名称与分类
- `2026-12-29` `ea5d9a3` feat: 提供标准五表模板、缺房屋提示及实测面积格式检查
- `2026-12-29` `21f234b` ci: 自动触发国土五技能跨仓回归并等待验收结果
- `2026-12-29` `4cda893` ci: 隔离上游默认变量，仅传入技能名与提交 SHA

### `mapgis-land-change-batch`

- 提交数：`37`，区间：`2026-12-23` 至 `2026-12-29`
- `2026-12-23` `cad552f` chore: import existing land-change batch skill v1.3
- `2026-12-23` `79ae61d` feat: add confirmed code imports and live vertex topology checks in v1.4
- `2026-12-24` `40d7504` 使用离线 GIS 依赖和当前 Python 解释器生成、复核并重算国土变更成果
- `2026-12-24` `359fe3c` feat: add v1.5 land-change diagnostics, ranked repairs and reviewed workbench proposals
- `2026-12-24` `11434ec` feat: add shared boundaries, snapping and audited parcel editing in v1.6
- `2026-12-24` `e5c1543` feat: add v1.7 topology repair, linked rebuilding and transactional GIS editing
- `2026-12-24` `e345f39` feat: release V1.8 intelligent land survey assistant and verified review packages
- `2026-12-24` `3989b0b` feat: release V1.9 intelligent GIS production and autonomous workflows
- `2026-12-24` `d6bbd74` feat: release V2.0 enterprise GIS Agent platform for land change surveys
- `2026-12-26` `6617b1e` feat: enforce traced PLBGFW geometry, parcel balance and 47-field SHP round trips
- `2026-12-26` `61360f2` feat: improve V2.1 PLBGFW production, topology checks and verified SHP export
- `2026-12-26` `1be6e26` Merge PLBGFW production, geometry checks and SHP verification into the shared build workflow
- `2026-12-26` `08b22e8` feat: add V2.2 precision governance, guarded repairs and PLBGFW acceptance workbench
- `2026-12-26` `9f9ecb8` feat: trace exterior gaps and internal DLTB seams without changing PLBGFW geometry
- `2026-12-26` `7cf7d89` fix: stabilize projected overlays and track unsigned PLBGFW review decisions
- `2026-12-26` `8c1dd72` fix: reuse exact DLTB archive members during audit and clarify GISAgent handoff
- `2026-12-26` `1624c80` feat: reconcile PLBGFW production and independent QC by source and report both coverage scopes
- `2026-12-26` `c7b49ea` feat: trace zero-area fragments, verify individual merges and plan DLTB supplements (2.3.1)
- `2026-12-26` `4c79cd7` feat: deliver V2.3.2 case review, topology trials and verifiable PLBGFW acceptance
- `2026-12-26` `d2bd19c` fix: verify masked residuals and protect last-source and precision-node decisions (2.3.3)
- `2026-12-26` `f70bc31` feat: add source-level snap and coverage evidence to verified PLBGFW builds (2.4.0)
- `2026-12-26` `fe42792` feat: verify last-component coverage against native sources and preserve zero-area holds (2.4.1)
- `2026-12-26` `98861cb` feat: deliver V2.4.2 geometry reconstruction and controlled case resolution
- `2026-12-28` `4f9621f` feat: deliver V2.5 pre-change topology checks and bounded boundary reconstruction
- `2026-12-28` `c19eda2` feat: add illustrated GIS business rules and scenario management
- `2026-12-28` `0f9ecd3` ci: run PLBGFW offline integration checks against the updated engine
- `2026-12-28` `6736d8a` ci: verify PLBGFW cross-skill checks on mapgis-land-change-batch main push
- `2026-12-28` `ed541f4` feat(ui): align batch review, map workbench and rule guides with parcel publishing
- `2026-12-28` `4709df2` feat(deploy): package Simplified Chinese PLBGFW views and local Docker SaaS review
- `2026-12-28` `ce43b79` fix: V2.5.1 复核擦除重复残面，增加写零联合试算和签发阻断处置清单
- `2026-12-29` `f926022` feat: V2.6 逐面核准归并、只读补库匹配、面积副本与版本化复检
- `2026-12-29` `9438d60` feat: V2.6.1 核对异位同名面、导出索图范围和写零末件缺口，复测面积口径
- `2026-12-29` `dbc2507` feat: route in-preview land change uploads and reruns to the session scene
- `2026-12-29` `15f1f75` docs: 明确变更场景与离线包的简体交付链接
- `2026-12-29` `d4111ae` ci: 自动触发国土五技能跨仓回归并等待验收结果
- `2026-12-29` `ac42399` ci: 隔离上游默认变量，仅传入技能名与提交 SHA
- `2026-12-29` `74645ad` feat: 整合批量变更地图、原始质检与成果验收工作台

### `sld-admin-boundary`

- 提交数：`2`，区间：`2026-10-26` 至 `2026-12-29`
- `2026-10-26` `37fcae4` chore: pin MapLibre to 5.24.0
- `2026-12-29` `60bbef6` feat: 增加行政区界图式、三维浮雕、邻区共边与泛光交互

### `sld-dem-terrain`

- 提交数：`3`，区间：`2026-10-26` 至 `2026-12-29`
- `2026-10-26` `c8c5835` chore: pin MapLibre to 5.24.0
- `2026-10-30` `b8035e1` docs: correct DEM standards basis (GB/T 20257, GEBCO note)
- `2026-12-29` `7e4d58b` feat: 扩展 DEM 等高线图式、三维地形与空间分析工具

### `sld-municipal-facilities`

- 提交数：`14`，区间：`2026-10-30` 至 `2026-12-29`
- `2026-10-30` `a26d3aa` feat: add sld-municipal-facilities skill
- `2026-10-30` `37f81d4` feat: add real Beijing OSM dataset and zoom-aware labels
- `2026-10-30` `1cc1f70` docs: use real OSM dataset in demo workflow
- `2026-10-30` `64a2265` style: follow GB/GA cartographic colors and symbols
- `2026-10-30` `96d7564` feat: use GB-style icon sprites and standard legend
- `2026-10-30` `9f6b89d` feat: extend point and line symbols
- `2026-10-30` `d87fba7` fix: align boundary/river symbols with GB/T 20257.1
- `2026-10-30` `5bd6f0e` fix: update municipal standards to GB/T 47678.3/.5-2026
- `2026-10-30` `2c4bb08` feat: add GB/T 47678 official symbol SVGs
- `2026-10-30` `31a6bd0` feat: add Maki-style colored variants of GB 47678 symbols
- `2026-12-04` `9895eff` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `0435764` chore: align with the skill authoring standard
- `2026-12-05` `d71c864` 压缩 description 到 420 字节内
- `2026-12-29` `573daf7` feat: 对齐市政设施图式并联动设施圈层与状态分析

### `sld-natural-resources`

- 提交数：`18`，区间：`2026-10-30` 至 `2026-12-29`
- `2026-10-30` `d730abb` feat: add sld-natural-resources skill
- `2026-10-30` `014bc6a` feat: add real Beijing OSM dataset and zoom-aware labels
- `2026-10-30` `3a7e830` docs: use real OSM dataset in demo workflow
- `2026-10-30` `349ce09` style: follow GB/GA cartographic colors and symbols
- `2026-10-30` `eae0047` feat: extend point and line symbols
- `2026-10-30` `075f635` fix: align boundary/river symbols with GB/T 20257.1
- `2026-10-30` `342ce7b` feat: add GB/T 47678 official symbol SVGs
- `2026-10-30` `4dfec6c` feat: add GA/T 492 SVG sources and land-survey data docs
- `2026-10-30` `819614a` docs: use ESA WorldCover 2021 test data for land survey styles
- `2026-10-30` `8639132` docs: label land-survey data as OSM test, not 三调 results
- `2026-10-30` `daac208` feat: add Paris CLC 2018 foreign sample mapped to land-survey fields
- `2026-10-30` `e3a3660` feat: expand Paris CLC sample to 624 polygons / 15 land classes
- `2026-12-04` `b0491f5` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `de73ce2` chore: align with the skill authoring standard
- `2026-12-04` `dc22c05` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `de114ba` 压缩 description 到 420 字节内
- `2026-12-10` `492ebef` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-29` `c175b72` feat: 结合地类图斑图式展示权属构成与面积排行

### `sld-poi-icons`

- 提交数：`3`，区间：`2026-10-26` 至 `2026-12-29`
- `2026-10-26` `8e32b11` chore: use MapLibre 5.24.0
- `2026-10-30` `9a5d5c4` docs: use GB/T 35648 for POI classification; icon shapes self-defined
- `2026-12-29` `ab8d8f9` feat: 支持透明可配色 POI 图标与周边业态分析

### `sld-public-security`

- 提交数：`14`，区间：`2026-10-30` 至 `2026-12-29`
- `2026-10-30` `b836321` feat: add sld-public-security skill
- `2026-10-30` `79515cb` feat: add real Beijing OSM dataset and zoom-aware labels
- `2026-10-30` `ab371eb` docs: use real OSM dataset in demo workflow
- `2026-10-30` `eaf7231` style: follow GB/GA cartographic colors and symbols
- `2026-10-30` `cc916e6` feat: use GB-style icon sprites and standard legend
- `2026-10-30` `83d1486` feat: extend point and line symbols
- `2026-10-30` `ac8be79` fix: align boundary/river symbols with GB/T 20257.1
- `2026-10-30` `6b9916b` feat: add GB/T 47678 official symbol SVGs
- `2026-10-30` `a899944` feat: add Maki-style colored variants of GB 47678 symbols
- `2026-10-30` `3b6246b` feat: add GA/T 492 SVG sources and land-survey data docs
- `2026-12-04` `2034e8c` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `a2de4b9` chore: align with the skill authoring standard
- `2026-12-05` `1e3c664` 压缩 description 到 420 字节内
- `2026-12-29` `311beda` feat: 更新公安符号图例与便民站点二三维联动

### `sld-realtime-alert`

- 提交数：`9`，区间：`2026-10-26` 至 `2026-12-29`
- `2026-10-26` `1163c4e` chore: use MapLibre 5.24.0
- `2026-10-30` `5aa3fb1` docs: correct warning levels to GB/T 27962 + order 16, not six-level
- `2026-12-04` `fe76863` chore: align with the skill authoring standard
- `2026-12-04` `8d36a30` chore: remove development history and CDN preview pages
- `2026-12-04` `df70a48` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `d207dde` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-13` `673374d` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `f77173e` merge: 合并离线网关底图与时间预算（offline-r4-20261213）
- `2026-12-29` `626b1f0` feat: 联动地震深度、气象信号时效和三维预警回放

### `sld-utility-pipeline`

- 提交数：`11`，区间：`2026-10-26` 至 `2026-12-29`
- `2026-10-26` `5352160` chore: use MapLibre 5.24.0
- `2026-10-29` `6b79255` feat: rework utility pipeline style workflow
- `2026-10-29` `f74e230` fix: ship pipeline sample under assets so runtime sync includes it
- `2026-10-30` `37e2b8f` docs: use GB 50289 for pipeline classification; palette note
- `2026-12-04` `f622a5e` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `01e2a9b` chore: align with the skill authoring standard
- `2026-12-04` `27e1316` chore: remove development history
- `2026-12-04` `a98e8e5` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `1c28e4d` 压缩 description 到 420 字节内
- `2026-12-06` `bb1bf3b` 写明不要启动、注册或修改本机服务和数据库（skills-lint G6）
- `2026-12-29` `ba70a79` feat: 升级管网技能至 V2.9.3，支持地下模式与地面剖切

### `territorial-survey-map`

- 提交数：`17`，区间：`2026-12-23` 至 `2026-12-29`
- `2026-12-23` `ad5bcd2` feat: add territorial survey maps with linked MapLibre and Cesium views
- `2026-12-23` `2919769` feat: add 2D and 3D land-use symbols with adjustable sparse fills
- `2026-12-23` `0c2f461` feat: fit complete land-use symbols to visible plots in 2D and 3D
- `2026-12-23` `ce1be13` feat: fit survey plot numbers and land-use codes in 2D and 3D
- `2026-12-23` `dc2b569` feat: clear repeating map patterns beneath survey labels in 2D and 3D
- `2026-12-24` `fbe2127` 支持从 GIS Agent 离线依赖目录转换国土调查图斑
- `2026-12-24` `26e3060` 增強國土調查二三維沿線標註、比例尺分級及圖式微調方案（V1.1、V1.2）
- `2026-12-24` `d2153d0` 新增二三維宗地疊加與範圍統計、Excel 匯出及資料質檢核查（V1.3、V1.4）
- `2026-12-24` `09a902c` feat: implement V1.5 survey change and imagery comparison and V2.0 terrain, MVT and map publishing
- `2026-12-24` `2ecdba9` fix: register translated survey layers against map sheets and satellite imagery before 2D and 3D rendering
- `2026-12-24` `9a6c148` feat: refine registered surveys with paired controls and add optional Google satellite viewing
- `2026-12-24` `9e376b7` feat: load keyless open imagery for 2D and 3D survey control points
- `2026-12-24` `d3e08b4` feat: discover metre-resolution satellite imagery for 2D and 3D survey registration
- `2026-12-29` `3ee1a06` feat: 支持国土调查简体成果和会话内交付
- `2026-12-29` `72e6399` ci: 自动触发国土五技能跨仓回归并等待验收结果
- `2026-12-29` `5b5472e` ci: 隔离上游默认变量，仅传入技能名与提交 SHA
- `2026-12-29` `55a6d13` fix(survey): 支持 GISAgent 沙箱内导入图斑和导出筛选成果

### `upload-data-inspector`

- 提交数：`23`，区间：`2026-12-06` 至 `2026-12-29`
- `2026-12-06` `7ff4ec8` feat: upload-data-inspector 上传数据解读与快速预览
- `2026-12-06` `8a3d4da` fix: 识别 GDAL 透传的 GBK 乱码（U+FFFD），无字段图层不打空列表
- `2026-12-06` `0b55079` fix: 面积改用 CGCS2000 椭球并优先面积字段；图例显示各类面积；SKILL 禁止读改生成页面
- `2026-12-06` `aeaa458` feat: 栅格报告给出值域/NoData/调色板，预览页加值域色带
- `2026-12-06` `015957a` Add CAD (DXF/DWG) support: layer inventory, symbol blocks, loss report
- `2026-12-06` `e2ab350` CAD: harden DWG conversion after testing real dwg2dxf 0.15
- `2026-12-09` `fdb71f1` feat: read MapGIS 6.x point/line/area files (.wt/.wl/.wp)
- `2026-12-11` `3f9f99a` 多个文件一次处理；图面坐标数据另存原坐标 GeoJSON，出图交给 maplibre-common
- `2026-12-14` `44c2d2a` 新增 convert.mjs：上传数据格式转换（KML/KMZ/shp/GPKG/DXF/MapGIS → shp/dxf/gpkg/geojson/kml/csv）
- `2026-12-26` `372b4fc` feat: add offline two-layer PLBGFW preflight and role-aware input digest
- `2026-12-26` `15e3441` feat: validate PLBGFW inputs and track role-specific layer digests
- `2026-12-26` `b225bde` Merge PLBGFW input checks and align dates across both preflight commands
- `2026-12-26` `cdf96a1` feat: distinguish disjoint and boundary-only inputs in both PLBGFW preflight profiles
- `2026-12-26` `97eddb9` fix: normalize cross-platform PLBGFW inputs and check offline preflight runtimes
- `2026-12-26` `78c8786` fix: return session-scoped GISAgent links for saved preflight reports
- `2026-12-26` `e152b24` feat: bind GISAgent rechecks to verified PLBGFW session uploads
- `2026-12-26` `fa84b0c` feat: flag DLTB area and perimeter scale discrepancies in both offline preflights
- `2026-12-26` `5a42baa` fix: recheck pinned PLBGFW inputs with their original preflight profile
- `2026-12-26` `0be41dd` feat: align PLBGFW preflight coverage and compare logical inputs across profiles
- `2026-12-28` `63e8542` ci: verify updated PLBGFW preflight against the engine and offline bundle
- `2026-12-28` `c6eb8c3` ci: verify PLBGFW cross-skill checks on upload-data-inspector main push
- `2026-12-28` `ba5d753` feat: 预检逐斑比对底图面积与周长比例，区分几何字段和台账口径
- `2026-12-29` `f84ee7e` feat: guide PLBGFW layer selection and fresh preflight in GISAgent previews

### `zongditu-image-check`

- 提交数：`8`，区间：`2026-12-24` 至 `2026-12-29`
- `2026-12-24` `91da6b8` feat: add zongditu-image-check V1.0 for WP and SHP parcel map image review in GISAgent
- `2026-12-24` `479635a` feat: support Simplified and Traditional Chinese in parcel image checks and reports (V1.1)
- `2026-12-24` `948a3cb` test: verify bilingual OCR and annotation parity for GBK WP and CP950 SHP
- `2026-12-24` `584a20e` feat: auto-register parcel maps and check multi-segment leaders, misplaced and missing labels (V2.0)
- `2026-12-25` `3efff0c` feat: 更新宗地图智能质检的简繁名称与分类
- `2026-12-29` `7fa706e` feat: 校验宗地图质检包并复用配准矩阵
- `2026-12-29` `b48c25c` ci: 自动触发国土五技能跨仓回归并等待验收结果
- `2026-12-29` `1f71692` ci: 隔离上游默认变量，仅传入技能名与提交 SHA

### `zongditu-ownership-map`

- 提交数：`18`，区间：`2026-12-21` 至 `2026-12-29`
- `2026-12-21` `91d2ddf` feat: add zongditu-ownership-map skill
- `2026-12-21` `57cb730` fix: bundle CJK serif font and HTML preview for GIS Agent
- `2026-12-21` `38bc777` fix: single-bar fraction callouts and lower-right legend
- `2026-12-21` `c168907` fix: legend lower-left, edge table lower-right, always callout empty notes
- `2026-12-21` `8bdd534` fix: park neighbor fractions in empty paper, leader back to parcel
- `2026-12-21` `5c9a5d9` fix: keep lower-right edge table off the parcel
- `2026-12-21` `cc78d81` fix: keep land-use codes off gray boundary lines
- `2026-12-21` `923ce6c` feat: add post-layout tune overlay for annotation tweaks
- `2026-12-22` `9086a8a` feat: add interactive parcel map proofing and versioned local publication
- `2026-12-24` `ed331e4` feat: add V2 precision parcel editing and V3 layout repair and proof checks
- `2026-12-24` `0cbcf28` feat: add V4 parcel production workbench, review history and verified archives
- `2026-12-24` `f3a1102` feat: add V4.1 preflight, V5 publication tools and V7 incremental parcel updates
- `2026-12-24` `8377bcf` feat: add V6 map standards, V8 enterprise collaboration and V9 production delivery
- `2026-12-24` `1b66d6d` feat: add V9.1 production safeguards, V10 precision editing and V12 cadastral reconciliation
- `2026-12-24` `a45ad5b` feat: implement V11 smart parcel layout and V13 production acceptance
- `2026-12-29` `18d96ff` feat: 导出带配准信息的宗地图质检包及简体复核页
- `2026-12-29` `70f03d0` ci: 自动触发国土五技能跨仓回归并等待验收结果
- `2026-12-29` `0ec6516` ci: 隔离上游默认变量，仅传入技能名与提交 SHA

### `atlas-cinema`

- 提交数：`2`，区间：`2026-12-26` 至 `2026-12-27`
- `2026-12-26` `082bc35` feat(atlas-cinema): 新增三维城市分镜、实时预览与逐帧导出，提供武汉 90 秒样例
- `2026-12-27` `5f09ace` feat(atlas-cinema): 支持电影画质预览与逐帧导出

### `city-sandbox-map`

- 提交数：`5`，区间：`2026-12-18` 至 `2026-12-27`
- `2026-12-18` `9d15063` 新增 city-sandbox-map：真实城市三维沙盘
- `2026-12-25` `8a2eb39` feat: 迁移至 Atlas 1.0.0 城市沙盘，按城市管理地标并移除旧渲染链路
- `2026-12-25` `95ce746` feat(ui): 优化沙盘布局，新增地标直达栏并接入共享环境面板
- `2026-12-25` `57bc41b` feat(landmarks): 补齐京渝西安成都 37 个地标，优化广州塔和东方明珠
- `2026-12-27` `16f7252` feat(landmarks): 重建广州海心桥曲线桥面和海心沙看台风帆，更新 Blender 工程与模型清单

### `citywalk-route-map`

- 提交数：`9`，区间：`2026-12-22` 至 `2026-12-25`
- `2026-12-22` `72ff497` 新增 CityWalk 步行路线规划、天地图地名纠偏与旅游地图导出
- `2026-12-22` `c2a43cf` 按 GISAgent 技能仓库规范忽略本地测试产物
- `2026-12-22` `86bf92b` CityWalk 改为单张全屏交互地图，支持提示词选风格、四种主题切换和离线浏览
- `2026-12-23` `d383b1e` Revert "CityWalk 改为单张全屏交互地图，支持提示词选风格、四种主题切换和离线浏览"
- `2026-12-23` `086381f` Reapply "CityWalk 改为单张全屏交互地图，支持提示词选风格、四种主题切换和离线浏览"
- `2026-12-23` `113bf7d` CityWalk 恢复街区图版式，保留地图交互并折叠风格和导出工具
- `2026-12-23` `bc9a4b1` 优化 CityWalk 街区制图，增加沿河注记、分级地标和手机避让
- `2026-12-23` `22cb262` CityWalk 支持多线同屏、点选聚焦与独立导出，保留逐日和单线模式
- `2026-12-25` `7aca1da` feat(citywalk): 支援五城街區離線步行算路與地圖

### `map-poster-maker`

- 提交数：`23`，区间：`2026-06-10` 至 `2026-12-25`
- `2026-06-10` `28b7c69` 优化脚本位置
- `2026-06-15` `ccdd42e` 优化300dpi输出
- `2026-06-18` `19d4be2` 从maplibre-common获取脚本
- `2026-06-24` `b561c2f` 更新
- `2026-09-22` `2e04906` feat: load map engines from GIS Agent /lib
- `2026-10-26` `b31b53d` chore: use MapLibre 5.24.0
- `2026-10-27` `7e00adc` sync: update map-poster-maker from local skills
- `2026-10-27` `5f8e94a` Revert "sync: update map-poster-maker from local skills"
- `2026-10-27` `54d13e1` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-30` `d796633` fix: harden network, startup; use MapLibre 5.24.0
- `2026-12-04` `c6579cb` chore: align with the skill authoring standard
- `2026-12-04` `ec706f3` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `ba98892` 压缩 description 到 420 字节内
- `2026-12-06` `f642a7f` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `6b51d3d` 网关地址自动取本机；按城市拼音选路网/水系/铁路等多图层；已知城市用城区范围；标题取提示词「」；无数据或网关未启动时 exit 3 说明
- `2026-12-06` `120a1df` 新增 --place/--radius：内置城市优先，表外地名经天地图定位后取 ±radius km 作海报范围
- `2026-12-06` `97f00e1` docs: 空间库说明改为通用表述，不写本机只有哪些城市
- `2026-12-09` `188187d` fix: use city OSM sources and zoom-aware roads/buildings
- `2026-12-10` `252da46` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-23` `e7bf7df` feat: 升级地图海报画法、取景分析与印刷导出
- `2026-12-23` `0a4ae2b` 合并 main 到 master，保留城市 OSM 选源与缩放分级
- `2026-12-24` `a402806` feat: 地图海报默认支持交互取景、地物点选和高清导出
- `2026-12-25` `15558f8` refactor: 共享海报配色与城市取景，区分艺术地图和印刷海报

### `stylized-3d-city-map`

- 提交数：`23`，区间：`2026-10-30` 至 `2026-12-25`
- `2026-10-30` `6c95dff` feat: 新增风格化 3D 城市地图技能
- `2026-10-30` `4c2f469` chore: 使用本地 MapLibre 5.24.0
- `2026-10-30` `f598f4e` perf: 降低拖拽卡顿
- `2026-10-30` `a185d56` fix: 远景只剩建筑、缺道路绿地的断层视角
- `2026-10-30` `03f7d35` feat: 数据库端 LOD 分级瓦片，替代抬高最小缩放
- `2026-10-30` `4dc4a5e` fix: 取消最小缩放锁定，LOD 规则扩展到低级别
- `2026-10-30` `2f3e703` feat: 新增清晨/现在/黄昏/夜晚四种时段风格切换
- `2026-10-30` `6a7e3c1` feat: 增强黄昏灯光效果
- `2026-10-30` `9aaedac` fix: 高倾角时远景缺建筑
- `2026-10-30` `5d53687` feat: 夜晚主题改为紫色风格
- `2026-10-30` `1a6c97b` feat: 新增深圳 sz 预设与 LOD 函数源
- `2026-10-30` `23ca9f2` feat: 支持 Geofabrik shapefile 结构的 OSM 数据
- `2026-11-02` `a083840` feat: 底部目的地卡片默认收起，点击 Drop-off 标记弹出
- `2026-11-02` `257ebd7` feat: 去掉左上角无功能的返回按钮
- `2026-12-04` `eee360e` fix: accept a relative --out path instead of failing
- `2026-12-04` `2e4d4a3` chore: align with the skill authoring standard
- `2026-12-04` `bbfdca1` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `0011a48` 压缩 description 到 420 字节内
- `2026-12-06` `9e7348d` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `b1ea57f` --place 在没给 --center 时用于定位中心：预设别名优先，再用天地图定位
- `2026-12-09` `4649d7c` feat: 改用 diorama-city-map 手绘沙盘风格，加 3D 小车、五树种四季与信息卡
- `2026-12-10` `097dd34` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-25` `c0c580e` docs: 明确专用制图请求与二维矢量地图设计的触发边界

### `tianditu-1m-atlas`

- 提交数：`66`，区间：`2026-10-18` 至 `2026-12-25`
- `2026-10-18` `c4b928e` feat:init version
- `2026-10-19` `7c324c6` feat:hydro charts bind to province stats ledger
- `2026-10-19` `9364c17` feat: align hydro charts between skill and product template
- `2026-10-19` `1a3aa41` feat: align hydro charts between skill and product template
- `2026-10-19` `e5be16d` feat: add province mask selector and zoom
- `2026-10-19` `b6e02ae` fix: sync geology module and chart controls
- `2026-10-21` `90a5665` fix: pack hydro brief and size table cards by row count
- `2026-10-21` `b011b15` feat: add geology overlay as sixth mode in product template
- `2026-10-21` `3ed1630` feat: atlas layout for geology statistics cards
- `2026-10-21` `7f1b655` style: paper sheet chrome for the product template
- `2026-10-21` `945ce0a` style: sheet chrome follows the active mode
- `2026-10-21` `07ff105` fix: guard map remount against double remove on rapid mode switching
- `2026-10-21` `c31fb92` perf: limit vector tile requests to the masked province
- `2026-10-22` `a919f25` feat: geologic time table and fault cross-section for geology mode
- `2026-10-22` `833d719` feat: stratigraphic column and sheet index for geology mode
- `2026-10-22` `337bb56` docs: consolidate SKILL.md for the template atlas round
- `2026-10-22` `a907c0a` feat: digital/print layout switch for geology mode
- `2026-10-22` `9a95753` feat: atlas column layout for qianhu/dajiang hydro themes
- `2026-10-22` `853ef30` style: hydro chart colors from each theme's map palette
- `2026-10-22` `7dc7d26` feat: linked ledger between hydro tables and map
- `2026-10-22` `f1b82d2` fix: move hydro entrance/relink lines out of renderGgwTable
- `2026-10-22` `918d58a` feat: digital/print layout switch for std, print per GB/T 20257.1 fig C.1
- `2026-10-22` `6e0a831` fix: single C.1 frame in std print layout
- `2026-10-22` `89aabb8` fix: sheet number under title in std print; white paper for std
- `2026-10-22` `bd854ce` feat: std digital map furniture; fix its leak; geology print scale under legend
- `2026-10-22` `5f23c47` feat: map furniture for v3 and ngcc digital layouts
- `2026-10-22` `e33102c` style: one card style for layers, legend, sheet index and scale
- `2026-10-22` `2796101` fix: in-map cards follow the sheet paper/ink, not white
- `2026-10-22` `3dcbb37` fix: no scrollbars in geology print side column
- `2026-10-22` `a233447` feat: analog photo for 百鹤玉; no hover credits on mineral photos
- `2026-10-22` `7aeaf1e` feat: mineral card lists each province's actual mineral kinds
- `2026-10-22` `067c3b8` chore: rename skill to tianditu-1m-atlas
- `2026-10-22` `eb54155` fix: init page on style.load, not only map 'load'
- `2026-10-25` `5221642` docs: add std cartographic generalization handbook
- `2026-10-25` `0b05952` docs: add label white-halo rule to carto handbook
- `2026-10-25` `deb7712` docs: add road/bridge label white-box rule to carto handbook
- `2026-10-25` `d27a434` docs: revert label white-box rule, keep thin halo only
- `2026-10-25` `80b78f3` feat: rename qianhu theme display name to 湖泊水网
- `2026-10-25` `9e0234f` docs: record z4 gate for major lakes, reservoirs and main rivers
- `2026-10-25` `ed33720` docs: add overlay rule and scenic-area label font to carto handbook
- `2026-10-25` `f83de1c` docs: record GB/T 20257.1 4.9 label fonts in carto handbook
- `2026-10-25` `d787a3d` docs: rework std legend to match drawn layers
- `2026-10-26` `0615ce5` fix(preview): 恢复全国视图时先 resize 再 fitBounds
- `2026-10-26` `f1de52d` fix(preview): 同步省级地质统计与预览页数据
- `2026-10-26` `757eaa4` feat: national geology/std print layout and digital cards
- `2026-10-26` `5cbcc3c` fix: sheet index one province per cell, equal rows, compact sheet numbers
- `2026-10-26` `1ca68f7` feat: load MapLibre 5.24.0 so geology label sub/superscripts render
- `2026-10-26` `ab2a3dd` chore: load MapLibre 5.24.0 from GIS Agent /lib
- `2026-10-26` `3f70b41` feat: 口语请求触发地质／矿产出图，模板支持 ?mode= 首帧模式
- `2026-10-27` `486b031` feat: 国标线状图式纯矢量化通用能力；单省注记裁剪
- `2026-10-27` `0dffa5b` feat: 注记去重与线状要素名字号制图规则
- `2026-10-27` `408db6d` feat: 公路图式配色与一粗一细双线、道路贯通；传统版面贯穿网线；切模式失败退回并告警
- `2026-10-28` `bcad6b9` feat: 端头符号纯矢量化（隧道洞口 4.4.38 b）；模板图例加铁路隧道
- `2026-10-28` `4224a2c` feat: GB/T 20257.1 通用制图规则；切模式失败提示改为按钮 tooltip
- `2026-10-28` `0fc2278` feat: 单线河渐变（GB/T 20257.1 4.2.1）通用能力；图例取 legend_paint 代表值
- `2026-10-28` `f904bb1` docs: 单线河低级别取舍按河长（手册 T21、20257.1 规则）
- `2026-11-09` `cd0d520` feat: 默认只出图面，内置模板需明示才显示
- `2026-11-10` `1df90c1` feat: 地质图 bake 首帧模式；省会改市名与黑色双心圆
- `2026-11-10` `3535f0e` feat: 收紧版式触发词；省域遮罩时隐藏国名
- `2026-11-10` `4b0baad` docs(trigger): accept 铁路地图/铁路图/公路地图/政区地图 colloquial requests
- `2026-12-04` `c866db8` chore: align with the skill authoring standard
- `2026-12-04` `8778890` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `f66fadf` 压缩 description 到 420 字节内
- `2026-12-06` `347b439` 写明不要启动、注册或修改本机服务和数据库（skills-lint G6）
- `2026-12-10` `6c4cc07` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-25` `0094122` docs: 明确专用制图请求与二维矢量地图设计的触发边界

### `tianditu-geocoder`

- 提交数：`18`，区间：`2026-06-16` 至 `2026-12-25`
- `2026-06-16` `4c3af72` Add Tianditu geocoder skill
- `2026-09-22` `0678131` feat: load map engines from GIS Agent /lib
- `2026-10-29` `4564525` feat: add city/bbox AOI context and rewrite geocoder guidance
- `2026-10-30` `b3efb1b` fix: harden network
- `2026-11-20` `8f558dc` sync: unify Tianditu tk source and docs for tianditu-geocoder
- `2026-12-04` `4768b40` feat: print a per-place summary when writing --out
- `2026-12-04` `a4bf525` chore: align with the skill authoring standard
- `2026-12-04` `62fff24` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-04` `261d2af` 地理编码只命中行政区或落在 bbox 外时自动改用 POI 搜索兜底
- `2026-12-05` `c0eceea` 命中不弱时也用 POI 搜索交叉校验：同名 POI 与编码结果相距 > 2 km 时以 POI 为准
- `2026-12-05` `8c3f5c8` POI 纠偏阈值 2 km→500 m（黄鹤楼偏 1.5 km）；古镇/同名村按弱命中；--map 出标注地图；记录已核对问题点
- `2026-12-06` `779d089` 新增 resolve-place.mjs 供其他技能定位地名；POI 兜底改用完整关键词，去掉城市前缀后 ≥3 字才参与匹配（修“成都东站”错配为“东站”）
- `2026-12-10` `e4f5897` 高新区、开发区、园区等功能区按弱命中处理，改用 POI 搜索定位
- `2026-12-10` `f29fe36` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-10` `c988e11` 台湾地名：退回行政区中心按失败处理，失败时给出明确建议
- `2026-12-15` `c835f6f` feat(offline): 离线地理编码改走本地 1:25 万地名库
- `2026-12-15` `3941687` fix(offline): bbox SQL 括号 + 离线名册就近命中 + 离线锁
- `2026-12-25` `0b4c28c` fix: 结合同城 POI 和周边地名校正地标定位

### `vector-map-designer`

- 提交数：`2`，区间：`2026-12-25` 至 `2026-12-25`
- `2026-12-25` `12cd9b6` feat: 新增多尺度矢量地图设计、艺术风格与动态图集匹配
- `2026-12-25` `d6ca83a` fix: 保留具体地名全称并简化交互地图生成后的交付

### `cobalt-mine-map`

- 提交数：`31`，区间：`2026-09-18` 至 `2026-12-24`
- `2026-09-18` `de6d164` Initial commit: cobalt-mine-map skill
- `2026-09-21` `206385d` docs: expand cobalt public data sources for investment assessment
- `2026-09-22` `92b0588` feat: load map engines from GIS Agent /lib
- `2026-09-22` `9293812` feat: switch Cesium product lib to 1.122
- `2026-09-24` `75bb769` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `39ed89b` chore: use MapLibre 5.24.0
- `2026-10-27` `4589827` sync: update cobalt-mine-map from local skills
- `2026-10-27` `9b823e3` Revert "sync: update cobalt-mine-map from local skills"
- `2026-10-27` `bf72d09` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `e2457e8` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `0bb4150` fix: harden network, escaping; use MapLibre 5.24.0
- `2026-11-20` `c256fbb` sync: unify Tianditu tk source and docs for cobalt-mine-map
- `2026-12-04` `06b8ced` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `ddbd09e` chore: align with the skill authoring standard
- `2026-12-04` `ac6ee9a` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `ce4c221` 改用 maplibre-common 的 overpassQuery；--endpoint 只决定优先节点
- `2026-12-05` `3202cc2` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `2010a73` feat: 默认一次调用出图；--package 换权重、--updates 补丁更新数据；写明已找到的数据来源
- `2026-12-05` `b7a8957` 压缩 description 到 420 字节内
- `2026-12-06` `35940ef` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-06` `b0bed4b` 新增等高线开关（dem-contour.js，默认关），补 glyphs
- `2026-12-13` `5bc62c1` feat(offline): 离线底图改写与海流/快照支持（r4 实测）
- `2026-12-16` `3fc7740` --fetch-osm 先读 Overture 采矿面，取不到再 Overpass
- `2026-12-24` `21138ac` 离线钴矿图按逐矿披露展示指标、年份和来源，缺值保留为空
- `2026-12-24` `dadbde1` 区分矿区披露、运营主体产量、样品和参考数据，逐项列出钴矿来源
- `2026-12-24` `cd1d0d9` 优先显示矿床披露并区分分区品位、单厂行业数据和园区产量
- `2026-12-24` `7d0ff97` 分列印尼园区单厂钴实产、年季口径与官方厂址证据，保留园区总量缺口
- `2026-12-24` `b848f22` 单独核对华飞与两个园区的年度钴产量并导出未采纳依据
- `2026-12-24` `c2b3140` 关联印尼两部委和华友披露，区分集团、厂区与资源储量口径
- `2026-12-24` `f021b0b` 在钴矿图中分厂展示园区运营商、入驻企业和地方政府的核查依据
- `2026-12-24` `660303d` 区分华飞股东披露、海关申报与矿业产量，保留未填报空值

### `transit-road-coverage-map`

- 提交数：`3`，区间：`2026-12-09` 至 `2026-12-24`
- `2026-12-09` `eb42307` Add transit-road-coverage-map skill: bus stop coverage and road network density
- `2026-12-10` `8645172` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-24` `8eb5663` 按站点和线路查询离线公交站序、起点班次与服务时段

### `carbon-storage-map`

- 提交数：`1`，区间：`2026-12-22` 至 `2026-12-22`
- `2026-12-22` `d172331` feat: 新增生态系统碳储量与变化交互地图技能

### `drought-monitor-map`

- 提交数：`1`，区间：`2026-12-22` 至 `2026-12-22`
- `2026-12-22` `f27ebcc` feat: 新增干旱监测（SPI / SPEI）交互地图技能

### `wind-solar-siting-map`

- 提交数：`1`，区间：`2026-12-22` 至 `2026-12-22`
- `2026-12-22` `89c94a9` feat: 新增风光资源评估与电站选址交互地图技能

### `figure-trajectory-map`

- 提交数：`3`，区间：`2026-12-17` 至 `2026-12-17`
- `2026-12-17` `293f15a` 新增 figure-trajectory-map：路线叙事（行迹长卷）
- `2026-12-17` `43309d1` 内置郑和下西洋示例（丝路主题，三段航线 19 站）
- `2026-12-17` `1434c13` 时间轴阶段标签只显示阶段名，路线名放到悬停提示

### `diorama-city-map`

- 提交数：`25`，区间：`2026-11-30` 至 `2026-12-16`
- `2026-11-30` `65cdf13` feat: add diorama-city-map skill (isometric miniature city diorama)
- `2026-11-30` `0641691` chore: remove debug hooks from the renderer
- `2026-11-30` `48c1345` feat: raise the default diorama size from 240 m to 400 m
- `2026-12-01` `236fb00` feat: render towers from their 3D building parts
- `2026-12-01` `a640e49` docs: forbid hand-made buildings in scene.json
- `2026-12-01` `dcd2f9b` fix: keep closed bridge rings and order interpenetrating tower parts
- `2026-12-01` `7cf043c` feat: low stone arches for short footbridges, no windows on platforms
- `2026-12-01` `009a219` feat: part_walls rules can match by part height (min_z / max_z)
- `2026-12-01` `8390ed0` feat: honour tagged roof shapes and heights, use bridge height tags
- `2026-12-02` `37d508a` feat: mixed tree species with per-type shapes and seasons
- `2026-12-02` `ff3e6a1` test: add offline regression tests; keep tiny parts, propagate cuts
- `2026-12-04` `b784067` perf: cache Overture reads on disk and fetch them alongside Overpass
- `2026-12-04` `2c7e424` feat: shorter agent workflow, search budget, self-check output
- `2026-12-04` `d703a79` chore: align with the skill authoring standard
- `2026-12-04` `24b7e3e` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-04` `708b499` 同名多块轮廓的地标只标注一次
- `2026-12-05` `9e09c66` Overture 读取改用 maplibre-common/scripts 的共用模块
- `2026-12-05` `21e94f9` Overpass 不可用时道路、水系、绿地改用 Overture；全部失败退出码 3
- `2026-12-05` `557f0d5` 新增陆家嘴预设，季节自动取当前月份；生成规则移到 references；压缩 description
- `2026-12-06` `d15f273` 未知参数 exit 2；摘要提示以摘要为准（skills-lint G2/G4/G5）
- `2026-12-06` `b9078cc` 新增 quick.mjs：内置地点按用户原话一条命令出沙盘，不再手写 style.json
- `2026-12-09` `7d4c99e` 移植 Atlas 外观规则并优化大范围渲染性能
- `2026-12-10` `02240bb` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-10` `636566c` Overture base 缺失时照常出图；台湾定位失败时打印地理编码的建议
- `2026-12-16` `aa62ed0` 道路、水系、绿地先读 Overture，取不到再 Overpass

### `population-hex-3d-map`

- 提交数：`4`，区间：`2026-12-07` 至 `2026-12-16`
- `2026-12-07` `85550e0` feat: 人口密度三维六边形技能（WorldPop 100 m 原始像元，六边形聚合，分区统计）
- `2026-12-09` `d0a72e2` population-hex-3d-map: 不再写死空间库表名和城市名单，支持 --schema / --prefix
- `2026-12-10` `3d46607` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-16` `0f75d99` 修正“生成一个天门市人口分布图”识别成“天门市图”；WorldPop 改 1000 像元小块 6 路并发

### `arnis-earth`

- 提交数：`18`，区间：`2026-10-27` 至 `2026-12-15`
- `2026-10-27` `11b0fa3` chore: init arnis-earth
- `2026-10-27` `72ceeba` sync: update arnis-earth from local skills
- `2026-10-27` `0088734` Revert "sync: update arnis-earth from local skills"
- `2026-10-27` `9dae7a8` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `a1cc285` docs: preview-only; drop retired arnis-cli asset handoff
- `2026-10-28` `e37550f` feat: China-only explore cards with full-city scene screenshots
- `2026-11-20` `3dc6ecf` sync: unify Tianditu tk source and docs for arnis-earth
- `2026-11-30` `6c87bdb` fix: resolve Overture release at runtime instead of hardcoding 2026-09-23.1
- `2026-11-30` `60587d4` fix: let the arnis engine resolve the Overture release, drop page-level workaround
- `2026-12-04` `f776418` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `21a5430` chore: align with the skill authoring standard
- `2026-12-04` `0eff4c4` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `ae93e39` --place/--size 一次完成定位、下载瓦片、出页；黄鹤楼地标改用 POI 坐标；引擎细节移到 references
- `2026-12-10` `07d569d` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `a682ddd` feat: GISAGENT_OFFLINE_DATA 时走网关河北 Overture PMTiles
- `2026-12-14` `808e328` docs: 离线河北 PMTiles，内置石家庄地标
- `2026-12-15` `44ab7d3` fix(offline): 离线锁（/proc/1 兜底），子进程改 env 仍走 local:hebei
- `2026-12-15` `1b17fa8` feat(offline): Cesium 底图离线走网关 gaode_vec

### `dual-evaluation-map`

- 提交数：`2`，区间：`2026-12-15` 至 `2026-12-15`
- `2026-12-15` `b073bbe` 新增国土空间双评价技能：资源环境承载能力和国土空间开发适宜性评价
- `2026-12-15` `d1beb2e` 双评价新增承载规模评价（指南附录 E）

### `earth-embedding-search`

- 提交数：`1`，区间：`2026-12-15` 至 `2026-12-15`
- `2026-12-15` `7536433` 新增以图搜地技能：AlphaEarth 卫星嵌入相似度搜索

### `water-change-map`

- 提交数：`1`，区间：`2026-12-15` 至 `2026-12-15`
- `2026-12-15` `4e4faf4` water-change-map：湖泊 / 水体变迁技能

### `3d-terrain-map`

- 提交数：`21`，区间：`2026-06-18` 至 `2026-12-14`
- `2026-06-18` `ab153d8` 从maplibre-common获取脚本
- `2026-09-22` `09ee493` feat: load map engines from GIS Agent /lib
- `2026-10-26` `d18cfb2` chore: use MapLibre 5.24.0
- `2026-10-27` `d6376af` sync: update 3d-terrain-map from local skills
- `2026-10-27` `05e40a9` Revert "sync: update 3d-terrain-map from local skills"
- `2026-10-27` `82f9d62` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-30` `86cf52b` docs: add cartographic standards basis (GB/T 20257, GEBCO note)
- `2026-10-30` `3b23e04` Revert "docs: add cartographic standards basis (GB/T 20257, GEBCO note)"
- `2026-10-30` `d2c812a` fix: harden startup; use MapLibre 5.24.0
- `2026-11-20` `c9aea36` sync: unify Tianditu tk source and docs for 3d-terrain-map
- `2026-12-04` `1f90e08` feat: built-in terrain-following peak labels and a one-command workflow
- `2026-12-04` `f1541c3` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `62945ba` Require terrain HTML output under the session workspace.
- `2026-12-05` `3dd63ae` 压缩 description 到 420 字节内
- `2026-12-06` `fa55bac` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `3a6a26d` 3D 地形图加实时等高线（dem-contour.js，随缩放等距、计曲线标海拔）
- `2026-12-06` `f4b256b` 新增 --place/--city：先匹配预设，再用天地图定位（地名经 tianditu-geocoder 定位纠偏）
- `2026-12-06` `e9d9d35` 新增坡度 / 坡向 / 视域分析（浏览器端，与 3D 地形同一 DEM）
- `2026-12-10` `cb14aed` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `262cbe6` feat(offline): 地形 DEM 走网关 terrarium 瓦片，底图走 gaode_vec
- `2026-12-14` `db3d447` chore: 提交离线接线相关的 SKILL.md / 标注与分析资源

### `ndvi-vegetation-map`

- 提交数：`16`，区间：`2026-06-18` 至 `2026-12-14`
- `2026-06-18` `74a4934` 从maplibre-common获取脚本
- `2026-09-22` `9cb857e` feat: load map engines from GIS Agent /lib
- `2026-09-22` `ece5499` feat: switch Cesium product lib to 1.122
- `2026-09-24` `ed153d6` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `b826061` chore: use MapLibre 5.24.0
- `2026-10-27` `79489e3` sync: update ndvi-vegetation-map from local skills
- `2026-10-27` `047d317` Revert "sync: update ndvi-vegetation-map from local skills"
- `2026-10-27` `756cd3e` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `37a2a26` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-11-20` `79997c9` sync: unify Tianditu tk source and docs for ndvi-vegetation-map
- `2026-12-04` `26339a3` chore: align with the skill authoring standard
- `2026-12-04` `69ec0bd` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-06` `2045836` GIBS 图层更新：Aqua 改 16 天产品、VIIRS 改 VIIRS_SNPP_NDVI_8Day（Level8）；补 skills-lint G1–G5
- `2026-12-10` `e654fb5` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-14` `d727aab` 修复三维模式报错 VEC is not defined
- `2026-12-14` `686dae2` feat(offline): NDVI 影像改走网关预抓（Terra 三个时次，按日期就近映射）

### `postgis-poi-address`

- 提交数：`10`，区间：`2026-10-10` 至 `2026-12-14`
- `2026-10-10` `1bf3208` init version
- `2026-10-10` `5238706` feat:add geojson result
- `2026-10-26` `27810e7` feat(poi): 支持 --html 地图预览并统一连接串
- `2026-10-26` `94ce76b` chore: use MapLibre 5.24.0
- `2026-12-04` `3cd6b24` feat: print a one-line summary when writing --out or --html
- `2026-12-04` `1851b64` chore: align with the skill authoring standard
- `2026-12-05` `4e816c9` 压缩 description 到 420 字节内
- `2026-12-06` `f81e8ed` 写明不要启动、注册或修改本机服务和数据库（skills-lint G6）
- `2026-12-06` `1d17be8` search_poi.py: fix redact_text import
- `2026-12-14` `08ec63e` fix(poi-address): 补回丢失的 preview.html 预览模板

### `china-airport-map`

- 提交数：`15`，区间：`2026-06-18` 至 `2026-12-13`
- `2026-06-18` `1423f40` 从maplibre-common获取脚本
- `2026-09-22` `9fe48ff` feat: load map engines from GIS Agent /lib
- `2026-10-26` `5662a15` chore: use MapLibre 5.24.0
- `2026-10-27` `2942c42` sync: update china-airport-map from local skills
- `2026-10-30` `7fea91b` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `47acb32` sync: unify Tianditu tk source and docs for china-airport-map
- `2026-12-04` `d07145b` chore: align with the skill authoring standard
- `2026-12-04` `5adda30` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `2d9d999` 改用 maplibre-common 的 overpassQuery（节点轮换、坏镜像跳过）
- `2026-12-05` `e15b922` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `dec90f5` 民航局 2023 公报链接改为现址，记录 2024/2025 公报；补 skills-lint G1–G5
- `2026-12-06` `8e07457` 机场吞吐量更新为 CAAC 2025 公报前 50 名；修正大兴/丽江 IATA，坐标按 Wikidata 核对
- `2026-12-10` `c61f187` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `ca10fbc` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `94acae1` merge: 合并离线底图与快照支持（offline-r4-20261213）

### `china-metro-map`

- 提交数：`14`，区间：`2026-06-18` 至 `2026-12-13`
- `2026-06-18` `5d44785` 从maplibre-common获取脚本
- `2026-09-22` `239ff8e` feat: load map engines from GIS Agent /lib
- `2026-10-26` `888a770` chore: use MapLibre 5.24.0
- `2026-10-27` `a01aa4f` sync: update china-metro-map from local skills
- `2026-10-30` `3bba806` fix: harden network, startup, glyphs; use MapLibre 5.24.0
- `2026-11-20` `1050e56` sync: unify Tianditu tk source and docs for china-metro-map
- `2026-12-04` `0af170b` chore: align with the skill authoring standard
- `2026-12-04` `e2dec1e` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `3d879aa` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `498ff25` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `8e0a719` 新增 --place：首帧中心经天地图定位，删去 SKILL.md 里的中心坐标表
- `2026-12-10` `4ba7cd7` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `2c22486` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `b693daa` merge: 合并离线底图与快照支持（offline-r4-20261213）

### `coral-reef-map`

- 提交数：`19`，区间：`2026-06-18` 至 `2026-12-13`
- `2026-06-18` `64ca070` 从maplibre-common获取脚本
- `2026-09-22` `c8ab696` feat: load map engines from GIS Agent /lib
- `2026-09-22` `d50d650` feat: switch Cesium product lib to 1.122
- `2026-09-24` `c0cec92` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `8b62c3f` chore: use MapLibre 5.24.0
- `2026-10-27` `e8eadc2` sync: update coral-reef-map from local skills
- `2026-10-27` `f520c94` Revert "sync: update coral-reef-map from local skills"
- `2026-10-27` `8a7a68a` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `1e9cad9` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `ee5e380` fix: harden escaping; use MapLibre 5.24.0
- `2026-11-20` `1ad9d09` sync: unify Tianditu tk source and docs for coral-reef-map
- `2026-12-04` `e7e71cd` chore: align with the skill authoring standard
- `2026-12-04` `3e6bc1f` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `6c23c28` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `c2f6402` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `5a5a19b` fix: define Cesium imagery URL (IMG was undefined)
- `2026-12-10` `2003f1a` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `a33edc1` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `ff294b7` merge: 合并离线底图与快照支持（offline-r4-20261213）

### `energy-facility-map`

- 提交数：`12`，区间：`2026-10-29` 至 `2026-12-13`
- `2026-10-29` `dc86807` feat: add global energy facility skill (WRI GPPD)
- `2026-11-03` `431c45a` fix: 环形图画布尺寸为 0 时跳过绘制，避免 arc 负半径报错
- `2026-11-20` `6043665` sync: unify Tianditu tk source and docs for energy-facility-map
- `2026-12-03` `94303a9` feat: prefer bundled WRI power-plant CSV for offline use
- `2026-12-04` `4f32954` chore: align with the skill authoring standard
- `2026-12-04` `12d75d2` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `683c211` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `68c88c6` 压缩 description 到 420 字节内
- `2026-12-06` `80f1430` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `c9baeb5` Load net.mjs so offline runs use the skill-data snapshots
- `2026-12-10` `98e8f05` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `1762f60` feat(offline): 离线底图改写与海流/快照支持（r4 实测）

### `fishing-zone-map`

- 提交数：`19`，区间：`2026-06-18` 至 `2026-12-13`
- `2026-06-18` `a34ed10` 从maplibre-common获取脚本
- `2026-09-22` `4c2464e` feat: load map engines from GIS Agent /lib
- `2026-09-22` `0df7085` feat: switch Cesium product lib to 1.122
- `2026-09-24` `9f27102` fix: keep Cesium logo and imagery credits visible
- `2026-10-26` `682aa47` chore: use MapLibre 5.24.0
- `2026-10-27` `95abf1e` sync: update fishing-zone-map from local skills
- `2026-10-27` `9b23f67` Revert "sync: update fishing-zone-map from local skills"
- `2026-10-27` `26daf26` merge: keep GitLab MapLibre 5.24.0 and remaining local updates
- `2026-10-27` `d5cf997` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `717f9c5` fix: harden network, escaping; use MapLibre 5.24.0
- `2026-11-20` `0f4673b` sync: unify Tianditu tk source and docs for fishing-zone-map
- `2026-12-04` `ad999c3` chore: align with the skill authoring standard
- `2026-12-04` `e6c024f` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `ce02a70` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `91cfe82` 脚本接收文档里的 --metric catch_mt；补 skills-lint G1–G5
- `2026-12-06` `f1ed7b4` fix: define Cesium imagery URL (IMG was undefined)
- `2026-12-10` `52559c3` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `1e345ea` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `5414019` merge: 合并离线底图与快照支持（offline-r4-20261213）

### `ocean-current-map`

- 提交数：`18`，区间：`2026-06-18` 至 `2026-12-13`
- `2026-06-18` `b7418f7` 从maplibre-common获取脚本
- `2026-09-22` `406fd4a` feat: load map engines from GIS Agent /lib
- `2026-09-22` `c46733a` feat: switch Cesium product lib to 1.122
- `2026-09-24` `dd4ddd4` fix: keep Cesium logo and imagery credits visible
- `2026-10-27` `0228706` sync: update ocean-current-map from local skills
- `2026-10-27` `bac1ff9` fix: restore GitLab Cesium logo and imagery credits visibility
- `2026-10-30` `886ba78` fix: harden network
- `2026-11-20` `5c350ea` sync: unify Tianditu tk source and docs for ocean-current-map
- `2026-12-04` `4524323` chore: align with the skill authoring standard
- `2026-12-04` `32e2fca` chore: remove tracked test output
- `2026-12-04` `dc4c48b` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `245e62c` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `b31a927` ocean-current-map：内置 IHO 海域、修正流速单位、打印摘要
- `2026-12-06` `dfac0fe` fix: do not fall back to Open-Meteo when local current snapshot is empty
- `2026-12-06` `4745645` 海流默认流畅粒子：流场先平滑加密（field-smooth.js），风向标模式保留箭头
- `2026-12-10` `2424055` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `2900b6e` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `a2aef11` merge: 合并离线底图与全球海流网格（offline-r4-20261213）

### `personal-footprint-map`

- 提交数：`19`，区间：`2026-08-26` 至 `2026-12-13`
- `2026-08-26` `0fe255f` 新增中国个人足迹地图技能
- `2026-08-26` `dd7bd9c` 压缩行政区 GeoJSON 数据
- `2026-08-27` `6cf7143` 缓存 GeoJSON 避免重复请求
- `2026-08-27` `3179c69` 增加地图数据加载进度条
- `2026-09-22` `c6b8d97` feat: load map engines from GIS Agent /lib
- `2026-10-26` `acb4e57` chore: use MapLibre 5.24.0
- `2026-10-27` `f01b953` sync: update personal-footprint-map from local skills
- `2026-10-30` `a08c998` fix: harden network, startup, escaping; use MapLibre 5.24.0
- `2026-11-20` `f7f4e61` sync: unify Tianditu tk source and docs for personal-footprint-map
- `2026-12-04` `6656830` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `fab63d3` chore: align with the skill authoring standard
- `2026-12-04` `ee2bf52` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `9e387e7` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-06` `61d980d` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-09` `0fc070e` perf: 足迹地图首屏加载提速——边界数据无损打包 + 预加载
- `2026-12-10` `698748b` 修复页面卡在加载 5% 与重名区县误点亮
- `2026-12-10` `a13d3ab` 面板可收起、窄屏默认收起，导航/概览限高滚动，县区条目可定位
- `2026-12-10` `4b2717c` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `8130deb` feat(offline): 离线底图改写与海流/快照支持（r4 实测）

### `submarine-cable-map`

- 提交数：`10`，区间：`2026-10-29` 至 `2026-12-13`
- `2026-10-29` `9baf081` feat: add submarine cable and internet outage skill
- `2026-11-20` `93c49fb` sync: unify Tianditu tk source and docs for submarine-cable-map
- `2026-12-04` `ac5f635` chore: align with the skill authoring standard
- `2026-12-04` `3e7364e` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `d623818` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `2bdfbac` 压缩 description 到 420 字节内
- `2026-12-06` `75df218` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `4cea43f` fix: import maplibre-common net.mjs so cable APIs hit the catalog
- `2026-12-10` `3f65677` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `523bde3` feat(offline): 离线底图改写与海流/快照支持（r4 实测）

### `tourism-heatmap`

- 提交数：`17`，区间：`2026-06-18` 至 `2026-12-13`
- `2026-06-18` `b37a1f7` 从maplibre-common获取脚本
- `2026-09-22` `6383a02` feat: load map engines from GIS Agent /lib
- `2026-10-26` `800e0c5` chore: use MapLibre 5.24.0
- `2026-10-27` `205a6b7` sync: update tourism-heatmap from local skills
- `2026-10-30` `85d4dab` fix: harden startup, escaping; use MapLibre 5.24.0
- `2026-12-04` `267ef95` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `c9609e5` chore: align with the skill authoring standard
- `2026-12-04` `38e644f` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `1b4964f` Document the offline seed/restore path for air-gapped mapviz runs.
- `2026-12-05` `2518868` feat: 内置 2026 国庆城市数据，一次调用出图；写明已找到的数据来源
- `2026-12-06` `1681aaf` 补“已找到的数据来源”小节（skills-lint G3）
- `2026-12-06` `a1ca811` 基线表外的城市自动经天地图定位（可用 province 校验落点），不再手动补坐标
- `2026-12-07` `f4b3800` fix: 内置节假日数据移出 assets/data；离线 seed 说明只在离线部署时适用
- `2026-12-07` `91a1603` merge: 合并 tourism-heatmap 分支（离线说明已按在线/离线限定改写进 main）
- `2026-12-10` `5b535ce` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-13` `c77c832` feat(offline): 离线底图改写与 skill-data 快照支持
- `2026-12-13` `bcd3ad3` merge: 合并离线底图与快照支持（offline-r4-20261213）

### `soil-erosion-map`

- 提交数：`3`，区间：`2026-12-10` 至 `2026-12-11`
- `2026-12-10` `c0158b9` 新增土壤侵蚀估算技能：RUSLE 逐格计算侵蚀模数，按 SL 190-2007 分级
- `2026-12-10` `574d3cd` 技能文档去掉开发 / 测试 / 决策时间的日期
- `2026-12-11` `212aff0` 土壤侵蚀：逐年降雨与侵蚀变化，--compare-year 两期土地覆盖对比

### `gaussian-earth`

- 提交数：`56`，区间：`2026-11-11` 至 `2026-12-10`
- `2026-11-11` `cba8894` feat: gaussian-earth skill — SPZ splat city from GaussianCity + Atlas contours
- `2026-11-11` `23a8c9b` docs: spell out the hard prerequisites in three tiers (page / export / generate)
- `2026-11-11` `fd725a5` docs: no-GPU deployment — three tiers, payload duplication, LOD via multiple tilesets
- `2026-11-11` `9ea44af` fix: Cesium 1.122 already renders SPZ splats — test it, default to it
- `2026-11-11` `1fd7a95` feat: software-render fallback, with the measured numbers
- `2026-11-11` `413da26` feat: full/lite tier switch on the GPU class
- `2026-11-11` `1c31b06` feat: lean glb — 75 MB -> 5.3 MB, 14x smaller, identical render
- `2026-11-11` `72e69b7` docs: the online path needs no GPU at all, and packs describe themselves
- `2026-11-11` `3da1958` docs: physical path and dependency matrix; make splat-transform resolution portable
- `2026-11-11` `b99bb9c` chore: drop the committed __pycache__
- `2026-11-11` `c97e375` feat: bundle the lujiazui pack so the skill works with no data at all
- `2026-11-11` `bf13be9` feat: --check / --list-packs so the agent can decide coverage on its own
- `2026-11-11` `8468a9f` feat: two bundled packs (lujiazui, lujiazui-hd) + crop support
- `2026-11-11` `f1c8945` feat: three display modes — splat / point cloud texture / point cloud solid
- `2026-11-11` `a5ec3fe` fix: HUD said 'point' in splat mode when the pack has no point layer
- `2026-11-12` `70dba76` fix: accept --key=value (negative centres), size the tile box from the extent
- `2026-11-12` `e4e4d9d` fix: a page must not borrow another scene's lite pack
- `2026-11-12` `b98f06a` feat: a mid quality tier, and ?tier=full|mid|lite
- `2026-11-12` `6663652` feat: default to full resolution, add ?res= and ?sharp=
- `2026-11-12` `6e4f9be` fix: --key=value no longer swallows the next flag; camera URL params
- `2026-11-12` `3cdcf22` feat: ultra tier (4.29 M splats, stride 4) via ?ultra=1
- `2026-11-12` `291b3e8` feat: max tier (8.58 M splats, stride 2) via ?max=1
- `2026-11-12` `3a0903f` feat: near-field detail tiles + stable camera params
- `2026-11-12` `6050008` feat: ?crisp=1, same splats at sigma x1.15
- `2026-11-12` `cf6f4fc` feat: webgpu engine for the renderer
- `2026-11-12` `ad9b934` feat(webgpu): anisotropic sigma, camera presets as URL params
- `2026-11-12` `034cae3` fix(webgpu): smoother sort, tint/desaturation for the warm facade cast
- `2026-11-12` `dda2449` feat(webgpu): warm/steel/glass colour presets
- `2026-11-12` `f0d5570` feat(webgpu): hue rotation, silver and silver-green material presets
- `2026-11-12` `d113739` feat(webgpu): sun shading with normals recovered from a splat-derived height field
- `2026-11-12` `8d08a88` feat: Cesium 1.122 delivery line — baked grade/shading and a height-ramp point cloud
- `2026-11-12` `a16e9f9` feat: --ramp-colors for the point-cloud height ramp
- `2026-11-12` `cd62632` wip: Height batch table + dynamic palette bar (unverified)
- `2026-11-12` `c3a01c6` fix(pnts): set featureTableBinaryByteLength and declare BATCH_LENGTH
- `2026-11-12` `5e72326` feat: switchable point-cloud palette via a binary Height batch table
- `2026-11-12` `19eed07` docs: open Cesium pages on the discrete GPU, and document ?lod / ?size
- `2026-11-12` `af69b90` chore: ship the point-cloud LOD page as an asset
- `2026-11-13` `6817f29` feat: ship lujiazui-122 pack, following the shared-Cesium convention
- `2026-11-13` `41bd071` fix: generated pages must not rely on a platform-only Cesium path
- `2026-11-13` `98f23b3` fix: default to the full pack, and rebuild the stale lite pack
- `2026-11-13` `5e07664` fix: separate the textured and solid point clouds, and attenuate point size
- `2026-11-13` `4d5f8dc` feat: city gallery, per-city build script, and a restyled HUD card
- `2026-11-13` `161a4a7` feat(city): Guangzhou generated end to end, build script made runnable
- `2026-11-13` `b9abded` feat: 11 cities generated, gallery entry at packs/index.html
- `2026-11-13` `bad7aa9` fix: place each city's point clouds at its own bbox
- `2026-11-13` `ef68374` feat: 34 of 35 cities generated with thumbnails
- `2026-11-13` `05c3eda` chore: 32 thumbnails, drop three blank captures
- `2026-11-15` `367da7e` docs: the parameters that actually matter for a readable Cesium city
- `2026-11-15` `bb3f77b` chore: drop the splat_layered --keep-build intermediates (7.4 GB)
- `2026-11-15` `858b030` chore: remove the three legacy Shanghai packs
- `2026-12-04` `33e3310` chore: align with the skill authoring standard
- `2026-12-04` `7b28f25` SKILL.md：统一章节顺序与名称、参数表表头、代码块语言
- `2026-12-05` `4fce7e3` 压缩 description 到 420 字节内
- `2026-12-06` `8cd4ef3` 补 skills-lint G 规则：调用目标、以摘要为准、未知参数 exit 2、摘要提示、已找到的数据来源（2026-12-06 实测）
- `2026-12-06` `f2cbef2` 新增 --place/--city：画廊城市优先，再用天地图定位；--check 也接受地名
- `2026-12-10` `d6a4039` 技能文档去掉开发 / 测试 / 决策时间的日期

### `rooftop-pv-map`

- 提交数：`2`，区间：`2026-12-08` 至 `2026-12-10`
- `2026-12-08` `113ee98` feat: 屋顶光伏潜力技能 rooftop-pv-map
- `2026-12-10` `aee54db` 技能文档去掉开发 / 测试 / 决策时间的日期

### `space-syntax-map`

- 提交数：`3`，区间：`2026-12-07` 至 `2026-12-10`
- `2026-12-07` `0cbb731` feat: 路网空间句法技能（角度线段分析，整合度 / 选择度，核心街道与潜在商业街）
- `2026-12-09` `8479e4c` space-syntax-map: 不再写死 public.<城市>_* 表，支持 --schema / --prefix
- `2026-12-10` `4f2d80d` 技能文档去掉开发 / 测试 / 决策时间的日期

### `sunlight-shadow-map`

- 提交数：`3`，区间：`2026-12-07` 至 `2026-12-10`
- `2026-12-07` `674de7d` feat: 建筑日照与阴影分析技能
- `2026-12-10` `bef049d` cnbh: keep CNBH-10m block cache in the persistent cache dir
- `2026-12-10` `ef7ec39` 技能文档去掉开发 / 测试 / 决策时间的日期

### `tod-station-map`

- 提交数：`4`，区间：`2026-12-08` 至 `2026-12-10`
- `2026-12-08` `efefe15` Add tod-station-map skill: subway station TOD development intensity
- `2026-12-09` `e53e1cc` tod-station-map: 用地表不再写死 public.<城市>_landuse，支持 --schema / --prefix
- `2026-12-10` `35bff84` tod: persistent caches and WorldPop cache; realistic timing in SKILL.md
- `2026-12-10` `bc7ef65` 技能文档去掉开发 / 测试 / 决策时间的日期

### `urban-expansion-map`

- 提交数：`2`，区间：`2026-12-09` 至 `2026-12-10`
- `2026-12-09` `1f6943c` Add urban-expansion-map skill: built-up land expansion time series (ESA CCI 1992-2020, IO 10 m 2017-2023)
- `2026-12-10` `f381ac1` 技能文档去掉开发 / 测试 / 决策时间的日期

### `urban-heat-island-map`

- 提交数：`3`，区间：`2026-12-09` 至 `2026-12-10`
- `2026-12-09` `dc0f9ad` Add urban-heat-island-map skill: Landsat surface temperature and urban heat island
- `2026-12-09` `999a899` urban-heat-island-map: 不再写死空间库表名和城市名单，支持 --schema / --prefix；QA 漏标的冷云当云
- `2026-12-10` `249009c` 技能文档去掉开发 / 测试 / 决策时间的日期

### `self-improving-agent`

- 提交数：`1`，区间：`2026-12-04` 至 `2026-12-04`
- `2026-12-04` `a97c95c` chore: align with the skill authoring standard

### `spatial-analysis`

- 提交数：`3`，区间：`2026-09-19` 至 `2026-12-04`
- `2026-09-19` `8b2f9bf` feat: add offline spatial analysis skill
- `2026-12-04` `eec5dd7` fix: strip a UTF-8 BOM from user-supplied JSON before parsing
- `2026-12-04` `8defeca` chore: align with the skill authoring standard
