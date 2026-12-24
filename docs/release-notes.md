# 全能模式 / Omni mode v1.8.5

<!-- dsh-release: ready v1.8.5 -->

[中文](#中文) · [English](#english)

## 中文

`v1.8.5` 是一次**兼容性扩展发布**：功能、`omni` 预设 ID、20 个本地操作、32 个能力目录条目、权限边界与外发边界都与 `v1.8.4` / `v1.8.0` 基线相同。目标是把 DSH `0.3.0-rc.5`（2026-12-23 发布，当前桌面运行时）纳入实测兼容范围。

### 本版变更

- **兼容声明**：`engines.dsh` 在原有九个确切版本之后追加 `0.3.0-rc.5`，共十个：`0.2.2-rc.1 || … || 0.3.0-rc.4 || 0.3.0-rc.5`。Node 要求保持 `^24.22.3 || >=26.13.1`。
- **为什么 rc.5 之前会装不上**：DSH 安装与激活时会用 `engines.dsh` 校验运行时版本；`v1.8.4` 的清单不含 `0.3.0-rc.5`，因此在 rc.5 上被标记为 `incompatible-version` 并跳过加载。本版修正的是这一过期声明，而不是用版本豁免绕过检查。
- **官方变更核对**：DSH `0.3.0-rc.4 → 0.3.0-rc.5` 仅 7 个提交，产品层面的改动是 `pwsh` 工具支持省略 `description`、以及前台命令超时转入后台时的结果/状态显示；其余为版本号与快照测试。未改本预设使用的 Host 服务、事件、客户端插槽或配置键。
- **实测方法**：Node `24.22.3` 下为 `0.3.0-rc.5` 新建独立 SDK 安装（`npm install @deepseek-ai/dsh@0.3.0-rc.5`），以 `DSH_TEST_BASE` 指向该 SDK 的 `package.json`，运行门禁、文档检查、声明核对与真实 Host 集成。
- **实测结果**：
  - `scripts/verify-package.mjs` → `{"check":"PASS","version":"1.8.5"}`，`compatibleDSH` 十项全部自检通过，`currentNode: 24.22.3`；相邻未测变体 `0.3.0-rc.5.1`、`rc.6` 被拒绝
  - `scripts/check-docs.mjs` → `{"documentation":"PASS"}`，35 页、中英双语
  - `integration.mjs` → exit=0，`dsh: 0.3.0-rc.5`、`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`（创建与独立进程续接均通过）
  - `capabilities/test-evidence.json` 已重新生成：`packageVersion: 1.8.5`，47 个输入哈希，287 项能力契约测试通过
- **功能代码零改动**：`quality.js`、`adaptive.js`、`pool.js`、`capabilities/`、`media/`、`skills/` 与 `v1.8.4` 逐字节相同。本版只改 `package.json`、`package-lock.json` 的版本与引擎声明、`scripts/verify-package.mjs` 的门禁清单与注释、证据文件和文档；开发依赖仍固定 `0.3.0-rc.2`。
- 历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1`、`v1.8.2`、`v1.8.3`、`v1.8.4` 均不改写。

### 安装

需要 Node.js `^24.22.3 || >=26.13.1`，以及以下十个确切 DSH 版本之一：`0.2.2-rc.1`、`0.2.2-rc.2`、`0.2.2-rc.3`、`0.2.2-rc.4`、`0.2.2-rc.5`、`0.3.0-rc.1`、`0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4`、`0.3.0-rc.5`。下载本页附件中的 TGZ 后通过 DSH 插件管理器添加；也可运行以下命令，并把 `web` 替换成你实际使用的 profile：

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.5
```

重启 DSH 引擎后新建对话，选择「全能模式」。通过 GitHub 分发，不发布 npm。

### 验证范围

- 本机（Windows + Node `24.22.3`）对 DSH `0.3.0-rc.5` 独立实测：精确兼容门禁、文档一致性检查、真实 Host 完整预设集成与 `capabilities/build-test-evidence.mjs --check`，全部通过。
- 仓库测试与能力契约计数沿用 `v1.8.4` 的口径：默认环境下 614 项仓库测试通过（共 624 项，10 项依赖显式媒体配置），其中 287 项能力契约测试；全量测试与 `scripts/check-claims.mjs` 由 GitHub Ubuntu/Node 24 CI 矩阵复核（见 Actions 实际结果）。
- **未做**：完整仓库测试与 `scripts/check-claims.mjs` 未在本机重跑完成——全量测试在 Windows 上挂起并超过脚本内置的 600 秒上限，与 `v1.8.4` 的本地限制相同；真实供应商模型、外部付费服务、长期负载、第三方插件组合不在本次范围；工程集成通过不等于真实模型效果已被证明。
- 宿主推理为本地确定性模拟适配器，**未调用真实付费模型**。

[使用说明](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.5/docs/README.md#中文) · [能力清单](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.5/capabilities/README.md) · [校验和与发行包](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.5)

## English

`v1.8.5` is a **compatibility extension release**: features, the `omni` preset ID, the 20 local operations, 32 capability catalog entries, authority boundaries and external-sending boundaries are unchanged from the `v1.8.4` / `v1.8.0` baseline. Its goal is admitting **DSH `0.3.0-rc.5`** (released 2026-12-23; the current desktop runtime) into the measured compatibility range.

### What changed

- **Declaration.** `engines.dsh` appends `0.3.0-rc.5` after the previous nine exact versions, ten in total: `0.2.2-rc.1 || … || 0.3.0-rc.4 || 0.3.0-rc.5`. The Node requirement stays `^24.22.3 || >=26.13.1`.
- **Why older releases refused to load on rc.5.** DSH installation and activation check the runtime against `engines.dsh`; `v1.8.4` did not list `0.3.0-rc.5`, so it was marked `incompatible-version` and skipped. This release fixes that stale declaration rather than bypassing the check with a version exemption.
- **Upstream delta reviewed.** `0.3.0-rc.4 → 0.3.0-rc.5` contains seven commits; the product-facing changes are the `pwsh` tool accepting an omitted `description` and generic result/status display for a foreground command moved to a background job. The rest are version bumps and snapshot tests. No Host service, event, client slot or configuration key used by this preset changed.
- **Method.** On Node `24.22.3` a fresh isolated SDK install was made (`npm install @deepseek-ai/dsh@0.3.0-rc.5`); `DSH_TEST_BASE` was pointed at that SDK's `package.json` and the gate, docs check, claims check and real-Host integration were run.
- **Results:**
  - `scripts/verify-package.mjs` → `{"check":"PASS","version":"1.8.5"}`, all ten `compatibleDSH` entries self-checked, `currentNode: 24.22.3`; untested neighbours `0.3.0-rc.5.1` and `rc.6` are refused
  - `scripts/check-docs.mjs` → `{"documentation":"PASS"}`, 35 bilingual pages
  - `integration.mjs` → exit 0, `dsh: 0.3.0-rc.5`, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true`, `serviceLeaks: 0` (creation and independent-process resume both passed)
  - `capabilities/test-evidence.json` regenerated: `packageVersion: 1.8.5`, 47 input hashes, 287 capability contract tests passing
- **No functional code changes.** `quality.js`, `adaptive.js`, `pool.js`, `capabilities/`, `media/` and `skills/` are byte-identical to `v1.8.4`. This release changes only the version and engine declaration in `package.json` and `package-lock.json`, the gate census and comments in `scripts/verify-package.mjs`, the evidence file and documentation. The development dependency stays pinned at `0.3.0-rc.2`.
- Historical tags `v1.7.0`, `v1.8.0`, `v1.8.1`, `v1.8.2`, `v1.8.3` and `v1.8.4` are not rewritten.

### Install

Requires Node.js `^24.22.3 || >=26.13.1` and one of ten exact DSH versions: `0.2.2-rc.1`, `0.2.2-rc.2`, `0.2.2-rc.3`, `0.2.2-rc.4`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`, `0.3.0-rc.5`. Download the TGZ from this release and add it in the DSH plugin manager, or run the command below with your actual profile in place of `web`:

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.5
```

Restart the DSH engine, create a conversation and select `全能模式`. Distributed through GitHub, not npm.

### Verification scope

- On this machine (Windows + Node `24.22.3`), DSH `0.3.0-rc.5` was exercised independently: exact compatibility gate, documentation consistency, full real-Host preset integration and `capabilities/build-test-evidence.mjs --check` — all passed.
- Repository and capability test counts keep the `v1.8.4` basis: the default environment passes 614 repository tests (624 total, 10 require explicit media setup), including 287 capability contract tests; the GitHub Ubuntu/Node 24 CI matrix re-checks the full suite and `scripts/check-claims.mjs` (see actual Actions results).
- **Not done:** the full repository suite and `scripts/check-claims.mjs` were not re-run to completion locally — the full suite hangs on Windows and exceeds the script's built-in 600-second limit, the same local limitation as `v1.8.4`; real-provider models, external paid services, long-running load and third-party plugin combinations remain outside this run. Engineering integration does not establish real-model quality.
- Host inference is a deterministic local mock adapter; **no paid real model was called**.

[Documentation](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.5/docs/README.md#english) · [Capability guide](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.5/capabilities/README.md) · [Archive and checksum](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.5)
