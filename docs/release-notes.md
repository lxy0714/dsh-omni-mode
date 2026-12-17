# 全能模式 / Omni mode v1.8.4

<!-- dsh-release: ready v1.8.4 -->

[中文](#中文) · [English](#english)

## 中文

`v1.8.4` 是一次**验证口径升级**：功能、`omni` 预设 ID、20 个本地操作、32 个能力目录条目、权限边界与外发边界都与 `v1.8.0` 基线相同。目标是把 `v1.8.3` 中仅做静态核对的 **DSH `0.3.0-rc.3`** 与 **`0.3.0-rc.4`** 升级为完整验证。

### 本版变更

- **口径升级，配置不变**：`engines.dsh` 仍是九个确切版本 `0.2.2-rc.1 || … || 0.3.0-rc.4`。变化的是 `0.3.0-rc.3` 与 `0.3.0-rc.4` 这两个条目的证据强度——从「只确认宿主模块存在」变为「在真实 Host 上跑通完整预设集成」。
- **实测方法**：Node `24.22.3` 下为每个版本建独立 SDK 安装（`npm install @deepseek-ai/dsh@0.3.0-rc.3`、`@0.3.0-rc.4` 到各自目录），再用 `DSH_TEST_BASE` 指向该 SDK 运行门禁与集成。
- **实测结果（三版一致）**：
  - `scripts/verify-package.mjs` → `{"check":"PASS"}`，`compatibleDSH` 九项全部自检通过，`currentNode: 24.22.3`
  - `scripts/check-docs.mjs` → `{"documentation":"PASS"}`，35 页、中英双语
  - `integration.mjs` → exit=0，`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`
- **纳入口径现状（两档）**：前五版（`0.2.2-rc.1`–`rc.5`）与 `0.3.0-rc.2` / `rc.3` / `rc.4` 均运行了隔离原生 Host 集成与精确门禁；`0.3.0-rc.1` 是历史上唯一按加载层纳入的条目，原口径保留不改写。
- **功能代码零改动**：`quality.js`、`adaptive.js`、`pool.js`、`capabilities/`、`media/`、`skills/` 与 `v1.8.3` 逐字节相同。本版只改 `package.json` 的 `version`、门禁脚本注释与文档。
- 历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1`、`v1.8.2`、`v1.8.3` 均不改写。

### 安装

需要 Node.js `^24.22.3 || >=26.13.1`，以及以下九个确切 DSH 版本之一：`0.2.2-rc.1`、`0.2.2-rc.2`、`0.2.2-rc.3`、`0.2.2-rc.4`、`0.2.2-rc.5`、`0.3.0-rc.1`、`0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4`。下载本页附件中的 TGZ 后通过 DSH 插件管理器添加；也可运行以下命令，并把 `web` 替换成你实际使用的 profile：

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.4
```

重启 DSH 引擎后新建对话，选择「全能模式」。通过 GitHub 分发，不发布 npm。

### 验证范围

- 本机（Windows + Node `24.22.3`）对 DSH `0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4` 三版各自独立实测：精确兼容门禁、文档一致性检查、真实 Host 完整预设集成，三版结果一致。
- **未做**：614 项全量仓库测试未在本地重跑（Windows 上耗时过长），由 GitHub Ubuntu/Node 24 CI 矩阵执行；真实供应商模型、外部付费服务、长期负载、第三方插件组合不在本次范围。工程集成通过不等于真实模型效果已被证明。
- 宿主推理为本地确定性模拟适配器，**未调用真实付费模型**。

[使用说明](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.4/docs/README.md#中文) · [能力清单](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.4/capabilities/README.md) · [校验和与发行包](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.4)

## English

`v1.8.4` is a **verification-status upgrade**: features, the `omni` preset ID, the 20 local operations, 32 capability catalog entries, authority boundaries and external-sending boundaries are unchanged from the `v1.8.0` baseline. Its goal is promoting **DSH `0.3.0-rc.3`** and **`0.3.0-rc.4`** — static-check-only in `v1.8.3` — to fully verified.

### What changed

- **Stronger evidence, same declaration.** `engines.dsh` still lists nine exact versions (`0.2.2-rc.1 || … || 0.3.0-rc.4`). What changed is the evidence behind `0.3.0-rc.3` and `0.3.0-rc.4`: from "the host modules exist" to "the full preset integration ran on the real Host".
- **Method.** On Node `24.22.3` each version got its own SDK install (`npm install @deepseek-ai/dsh@0.3.0-rc.3` and `@0.3.0-rc.4` into separate directories), then the gates and integration ran with `DSH_TEST_BASE` pointing at that SDK.
- **Results (identical across all three versions).**
  - `scripts/verify-package.mjs` → `{"check":"PASS"}`, all nine `compatibleDSH` entries self-checked, `currentNode: 24.22.3`
  - `scripts/check-docs.mjs` → `{"documentation":"PASS"}`, 35 bilingual pages
  - `integration.mjs` → exit 0, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true`, `serviceLeaks: 0`
- **Admission tiers now.** The first five (`0.2.2-rc.1`–`rc.5`) plus `0.3.0-rc.2` / `rc.3` / `rc.4` all ran isolated native Host integration and the exact gate; `0.3.0-rc.1` remains the single historical load-layer admission with its original wording preserved.
- **No functional code changes.** `quality.js`, `adaptive.js`, `pool.js`, `capabilities/`, `media/` and `skills/` are byte-identical to `v1.8.3`. This release changes only `version`, the gate script's comments and documentation.
- Historical tags `v1.7.0`, `v1.8.0`, `v1.8.1`, `v1.8.2` and `v1.8.3` are not rewritten.

### Install

Requires Node.js `^24.22.3 || >=26.13.1` and one of nine exact DSH versions: `0.2.2-rc.1`, `0.2.2-rc.2`, `0.2.2-rc.3`, `0.2.2-rc.4`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`. Download the TGZ from this release and add it in the DSH plugin manager, or run the command below with your actual profile in place of `web`:

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.4
```

Restart the DSH engine, create a conversation and select `全能模式`. Distributed through GitHub, not npm.

### Verification scope

- On this machine (Windows + Node `24.22.3`), DSH `0.3.0-rc.2`, `0.3.0-rc.3` and `0.3.0-rc.4` were each exercised independently: exact compatibility gate, documentation consistency, and full real-Host preset integration, with identical results.
- **Not done:** the 614-test full repository suite was not re-run locally (too slow on Windows); the GitHub Ubuntu/Node 24 matrix covers it. Real-provider models, external paid services, long-running load and third-party plugin combinations remain outside this run. Engineering integration does not establish real-model quality.
- Host inference is a deterministic local mock adapter; **no paid real model was called**.

[Documentation](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.4/docs/README.md#english) · [Capability guide](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.4/capabilities/README.md) · [Archive and checksum](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.4)