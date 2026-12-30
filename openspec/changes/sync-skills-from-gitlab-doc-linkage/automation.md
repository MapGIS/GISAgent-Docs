# 自动化：同步技能变更与文档联动

## 目标

把当前“固定来源 -> `doc/update.md` -> `docs/skills-detailed-update-log.mdx`”的流程从手工整理升级为可执行脚本。

## 脚本入口

- `doc/scripts/generate_skill_update.py`

## 固定输入

1. `clis/`
   - 扫描 `/home/maptex/Code/xcsmartdatabase/clis/*` 下带 `.git` 的子仓库
   - 直接读取 Git log
2. `gisagent/`
   - 读取 `/home/maptex/Code/xcsmartdatabase/gisagent` 的 Git log
   - 不再以 `gisagent/CHANGELOG.md` 作为固定事实源
3. `skills/`
   - 读取 `/home/maptex/Code/xcsmartdatabase/skills` 的 Git log

## 固定输出

1. `/home/maptex/Code/xcsmartdatabase/doc/update.md`
2. `/home/maptex/Code/xcsmartdatabase/doc/docs/skills-detailed-update-log.mdx`
3. `/home/maptex/Code/xcsmartdatabase/doc/docs/gisagent-release-notes.mdx`

打包时会由 `gisagent/scripts/release_version.py` 自动调用本生成器；`gisagent/scripts/build-docker.sh`、`package-aliyun.sh` 与父仓库 `package.sh` 都会联动。父仓库 `scripts/build-agents.sh` 构建 CLI 组件后通过 `scripts/packaging/sync-release-docs.sh` 触发同一生成器。技能更新日志会列出 `known-skills.manifest` 的全部技能；`clis/` 段会列出参与 `build-agents.sh` 的 CLI 索引。CLI 自身版本不因构建而递增。

联动产生变化后，`release_version.py` 会自动提交固定发布文件并推送到远端（gisagent 与 doc；推送前先 fetch/merge 远端），不会提交工作区其他改动。`GISAGENT_SKIP_AUTO_PUSH=1` 可关闭自动提交和推送。只手动执行本生成器时只刷新文档，不自动提交或推送。

## 执行命令

```bash
python3 /home/maptex/Code/xcsmartdatabase/doc/scripts/generate_skill_update.py
```

如需指定时间范围：

```bash
python3 /home/maptex/Code/xcsmartdatabase/doc/scripts/generate_skill_update.py \
  --since 2026-06-10 \
  --until 2026-07-20
```

## 当前边界

- 自动化来源仍然是固定三类 Git 来源，不扫描整个工作机所有仓库
- 自动生成的是统一汇总稿和文档页，不为每个 `SKILL.md` 单独生成 changelog
- 脚本目前按提交直接整理，不做复杂语义聚类
