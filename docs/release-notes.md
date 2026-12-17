# 全能模式 / Omni mode v1.8.3

<!-- dsh-release: ready v1.8.3 -->

[中文](#中文) · [English](#english)

## 中文

`v1.8.3` 是一次**兼容性声明扩展**：功能、`omni` 预设 ID、20 个本地操作、32 个能力目录条目、权限边界与外发边界都与 `v1.8.0` 基线相同。目标是把 **DSH `0.3.0-rc.3`** 与 **`0.3.0-rc.4`** 纳入 `engines.dsh` 声明。

### 本版变更

- **兼容门禁**：`engines.dsh` 现为 `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.3 || 0.3.0-rc.4`。保留精确枚举；未测试的 `0.3.0-rc.2.1`、`0.3.0-rc.4.1` 与稳定版 `0.3.0` 仍被拒绝。
- **纳入口径必须如实区分（本版最重要的一点）**：
  - `0.2.2-rc.1` – `rc.5`：运行了隔离原生 Host 集成（模拟推理）。
  - `0.3.0-rc.1`：只核到模块齐备（加载层）。
  - `0.3.0-rc.2`：完整验证——精确兼容门禁、真实 Host 完整预设集成、287 项能力契约测试。
  - **`0.3.0-rc.3`、`0.3.0-rc.4`：仅静态核对**。只确认了 `cordis.patch.yml` 引用的宿主模块在这两个版本中仍然存在；**没有**运行预设激活、13 个 `SKILL.md` 逐字加载、选档、自适应切换、手动压缩事务或服务隔离。
- **功能代码零改动**：`quality.js`、`adaptive.js`、`pool.js`、`capabilities/`、`media/`、`skills/` 全部与 `v1.8.2` 逐字节相同。本版只改 `package.json` 的 `version` / `engines.dsh`、`scripts/verify-package.mjs` 的版本清单，以及文档。
- **`scripts/verify-package.mjs`**：`compatibleDsh` 增加 `0.3.0-rc.3`、`0.3.0-rc.4`；`rejected` 列表移除已纳入的 `0.3.0-rc.3`，改为拒绝相邻未测变体 `0.3.0-rc.4.1`。
- **验证状态诚实说明**：`capabilities/test-evidence.json` **未重新生成**，其 `packageVersion` 仍指向上一完整验证版本；`verify-package.mjs` 的完整门禁断言仍以 `0.3.0-rc.2` 为最后完整验证版本。历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1`、`v1.8.2` 均未改写。

### 安装

需要 Node.js `^24.22.3 || >=26.13.1`，以及以下九个确切 DSH 版本之一：`0.2.2-rc.1`、`0.2.2-rc.2`、`0.2.2-rc.3`、`0.2.2-rc.4`、`0.2.2-rc.5`、`0.3.0-rc.1`、`0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4`。推荐使用 `0.3.0-rc.2`（最后完整验证版本）。下载本页附件中的 TGZ 后通过 DSH 插件管理器添加；也可运行以下命令，并把 `web` 替换成你实际使用的 profile：

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.3
```

重启 DSH 引擎后新建对话，选择「全能模式」。旧本地包若也声明 `omni`，请先通过插件管理器移除。通过 GitHub 分发，不发布到 npm。

### 验证范围

- 本版**没有**在 DSH `0.3.0-rc.3` / `0.3.0-rc.4` 上运行任何集成验证。这两个版本只做了宿主模块存在性静态核对。
- 上一完整验证（DSH `0.3.0-rc.2`、Windows + Node `24.22.3`）仍然有效：精确兼容门禁与包清单校验、文档一致性检查、真实 Host 完整预设集成（创建与跨进程续接，模拟推理）、287 项本地能力契约测试。详见 `v1.8.2` 的发行说明与[验证分层](verification.md)。
- 真实供应商模型、外部付费服务、长期负载、所有第三方插件组合不在任何版本的验证范围；工程集成通过不等于真实模型效果已被证明。
- 全量仓库测试、打包与解包消费检查由 GitHub Ubuntu/Node 24 CI 和发布工作流在发布前执行。

[使用说明](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.3/docs/README.md#中文) · [能力清单](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.3/capabilities/README.md) · [校验和与发行包](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.3)

## English

`v1.8.3` is a **compatibility-declaration update**. Features, the `omni` preset ID, the 20 local operations, 32 capability catalog entries, authority boundaries and external-sending boundaries are unchanged from the `v1.8.0` baseline. Its goal is to add **DSH `0.3.0-rc.3`** and **`0.3.0-rc.4`** to the `engines.dsh` declaration.

### What changed

- **Compatibility gate**: `engines.dsh` now reads `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.3 || 0.3.0-rc.4`. The exact enumeration is preserved; untested `0.3.0-rc.2.1`, `0.3.0-rc.4.1` and stable `0.3.0` remain rejected.
- **Admission strength must be stated honestly (the most important point in this release)**:
  - `0.2.2-rc.1` – `rc.5`: ran isolated native Host integration with mock inference.
  - `0.3.0-rc.1`: checked only for module availability (the load layer).
  - `0.3.0-rc.2`: fully verified — exact compatibility gate, full preset integration in the real Host, 287 capability contract tests.
  - **`0.3.0-rc.3`, `0.3.0-rc.4`: static check only.** Only confirmed that the host modules referenced by `cordis.patch.yml` still exist in those versions; **did not** run preset activation, verbatim loading of the 13 `SKILL.md` files, selection, adaptive switching, manual compaction transactions or service isolation.
- **No functional code changes**: `quality.js`, `adaptive.js`, `pool.js`, `capabilities/`, `media/` and `skills/` are byte-identical to `v1.8.2`. This release only changes `version` / `engines.dsh` in `package.json`, the version list in `scripts/verify-package.mjs`, and documentation.
- **`scripts/verify-package.mjs`**: `compatibleDsh` gains `0.3.0-rc.3` and `0.3.0-rc.4`; the `rejected` list drops the now-admitted `0.3.0-rc.3` and instead rejects the untested neighbour `0.3.0-rc.4.1`.
- **Honest verification status**: `capabilities/test-evidence.json` was **not** regenerated; its `packageVersion` still points at the last fully verified version, and the full gate in `verify-package.mjs` remains anchored to `0.3.0-rc.2`. Historical tags `v1.7.0`, `v1.8.0`, `v1.8.1` and `v1.8.2` are not rewritten.

### Install

Requires Node.js `^24.22.3 || >=26.13.1` and one of nine exact DSH versions: `0.2.2-rc.1`, `0.2.2-rc.2`, `0.2.2-rc.3`, `0.2.2-rc.4`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`. `0.3.0-rc.2` (the last fully verified version) is recommended. Download the TGZ from this release and add it in the DSH plugin manager, or run the command below with your actual profile in place of `web`:

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.3
```

Restart the DSH engine, create a conversation and select `全能模式`. If a legacy local bundle also declares `omni`, remove it through the plugin manager first. Distributed through GitHub, not npm.

### Verification scope

- This release ran **no** integration verification on DSH `0.3.0-rc.3` / `0.3.0-rc.4`. Those two versions received a static host-module existence check only.
- The previous full verification (DSH `0.3.0-rc.2`, Windows + Node `24.22.3`) still stands: the exact compatibility gate with package-manifest checks, documentation consistency checks, full preset integration in the real Host (creation and cross-process resume with mock inference), and all 287 local capability contract tests. See the `v1.8.2` release notes and [verification layers](verification.md).
- Real-provider models, external paid services, long-running load and all third-party plugin combinations are outside the scope of every version; engineering integration does not establish real-model quality.
- The complete repository suite, packaging and unpacked-consumer checks are run by the GitHub Ubuntu/Node 24 CI and the release workflow before publication.

[Documentation](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.3/docs/README.md#english) · [Capability guide](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.3/capabilities/README.md) · [Archive and checksum](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.3)
