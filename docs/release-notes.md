# 全能模式 / Omni mode v1.9.0

<!-- dsh-release: ready v1.9.0 -->

[中文](#中文) · [English](#english)

## 中文

`v1.9.0` 是一次 **DSH 0.4 适配发布**：`omni` 预设 ID、20 个本地操作、32 个能力目录条目与权限边界不变，重点是在 DSH `0.4.0-rc.2` 上重新跑通真实 Host，并按 0.4 的接口变更调整预设组合与自适应保留。

### 本版变更

- **纳入 DSH `0.4.0-rc.2`**：`engines.dsh` 在原有十个确切版本之后追加 `0.4.0-rc.2`，共十一个（保留 `0.2.2-rc.1`–`rc.5`、`0.3.0-rc.1`–`rc.5`）。Node 要求保持 `^24.22.3 || >=26.13.1`。
- **移除 0.4 已退役的工具行**：按 0.4 升级指南删除 `@deepseek-ai/dsh-workflow-ptc`、`@deepseek-ai/dsh-tool-workflow` 与 `workflowEngine` 隔离声明；persona 中关于 `workflow` / Ralph 的旧指令改为按需使用子代理委派与定时任务。预设行数由 42 降为 40；`ralph` 原本不在预设中。
- **重写自适应保留的触发点**：DSH 0.4 的官方 `tool-result-pruner` 只在上下文溢出恢复时调用 `pruneSession`，不再在普通步边界裁剪。`adaptive.js` 因此在 `agent/pre-step` 按当前/目标模型档位自行调用对应的官方隔离裁剪器，保留「大窗口多留、切小窗口前保守裁剪」的行为；空闲与取消时仍不写入。`pruneContent` 现在把限额参数原样转发给官方裁剪器。
- **兼容两代运行时**：同一份代码在 `0.4.0-rc.2` 与 `0.3.0-rc.5` 上均通过真实 Host 集成。旧版 `0.3.0-rc.5` 若在步边界也触发裁剪，官方裁剪器自身幂等，不产生重复替换。
- **合同文档纠正**：压缩配置仍显式保留官方 `dsh-compaction-basic`（`thresholdRatio: 0.8`、`headroomTokens: 8192`、`maxTokens: 8192`、`retainRatio: 0.12`）；0.4 调整了部分压缩键语义（`retainRatio` 仅在 `retainTail: true` 时生效，摘要默认引用近期对话），文档已改为按所装版本的实际行为描述。历史记录与旧标签不改写。

### 实测结果（Windows + Node `24.22.3`，独立 SDK 安装，经 `DSH_TEST_BASE` 指向）

- `DSH 0.4.0-rc.2`
  - `scripts/verify-package.mjs` → `check: PASS`，`version: 1.9.0`，`presetRows: 40`，十一个 `compatibleDSH` 全部自检通过，未测的 `0.4.0-alpha.*`、`0.4.0-rc.1`、`0.4.0` 被拒绝
  - `scripts/check-docs.mjs` → `documentation: PASS`，35 页双语
  - `integration.mjs` → exit 0，`dsh: 0.4.0-rc.2`，创建与独立进程续接均通过：`modelCalls: 5`（续接 `1`）、`eventCount: 55`（续接 `69`）、`capabilityIndex: true`、`serviceLeaks: 0`、`adaptiveSwitchVerified: true`、`manualCompactionVerified: true`
  - `capabilities/build-test-evidence.mjs --write/--check` → PASS，287 项能力契约测试、47 个输入哈希、`packageVersion: 1.9.0`
- `DSH 0.3.0-rc.5`（同一份代码复测）
  - `scripts/verify-package.mjs` → `check: PASS`，十一个版本全部自检通过
  - `integration.mjs` → exit 0，创建与续接数值同 `0.4.0-rc.2`
  - 开发依赖仍固定 `0.3.0-rc.2`；自适应与质量单元的本地结果：`adaptive.test.js` 19/19 通过；`quality.test.js` 28/29，通过的那一例失败是 Windows 路径分隔符导致的已知环境差异（`\\test-fixture\\home` vs `/test-fixture/home`），未在本次改动范围内。
- 全量仓库测试与 `scripts/check-claims.mjs` 由 GitHub Actions Ubuntu/Node 24 矩阵复核（本机 Windows 上全量测试会挂起并超过脚本内置超时，未在本地跑完）。

### 验证范围与限制

- 宿主推理是本地确定性模拟适配器，**未调用真实付费模型或外部供应商**；工程集成通过不等于真实模型效果已被证明。
- 真实媒体渲染仍只在 Linux arm64 实测；其他平台不作已验证承诺。更早的十个引擎条目沿用各自发布版本的证据，本次只在 `0.4.0-rc.2` 与 `0.3.0-rc.5` 上重新运行。
- DSH `0.4.0-alpha.*`、`0.4.0-rc.1` 与正式 `0.4.0` 未列入 `engines.dsh`；不要假定未测版本可用。

### 安装

需要 Node.js `^24.22.3 || >=26.13.1` 与以下十一个确切 DSH 版本之一：`0.2.2-rc.1` 至 `rc.5`、`0.3.0-rc.1` 至 `0.3.0-rc.5`、`0.4.0-rc.2`。下载本页附件中的 TGZ 后通过 DSH 插件管理器添加；也可运行以下命令，并把 `web` 替换成你实际使用的 profile：

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.9.0
```

重启 DSH 引擎后新建对话，选择「全能模式」。通过 GitHub 分发，不发布 npm。

## English

`v1.9.0` is a **DSH 0.4 adaptation release**: the `omni` preset ID, 20 local operations, 32 capability catalog entries and authority boundaries are unchanged; the focus is re-running the real Host on DSH `0.4.0-rc.2` and adjusting the preset composition and adaptive retention to the 0.4 interfaces.

### What changed

- **DSH `0.4.0-rc.2` admitted.** `engines.dsh` appends `0.4.0-rc.2` after the previous ten exact versions, eleven in total (retaining `0.2.2-rc.1`–`rc.5` and `0.3.0-rc.1`–`rc.5`). The Node requirement stays `^24.22.3 || >=26.13.1`.
- **Retired tool rows removed.** Per the 0.4 upgrade guide, `@deepseek-ai/dsh-workflow-ptc`, `@deepseek-ai/dsh-tool-workflow` and the `workflowEngine` isolation declaration are removed; the persona's old `workflow` / Ralph instructions are replaced by on-demand subagent delegation and scheduled tasks. The preset row count drops from 42 to 40; `ralph` was not in the preset before.
- **Adaptive retention triggers rewritten.** DSH 0.4's official `tool-result-pruner` calls `pruneSession` only during context-overflow recovery, no longer at ordinary step boundaries. `adaptive.js` therefore calls the appropriate official isolated pruner from `agent/pre-step` for the current/destination model tier, preserving "keep more on large windows, prune conservatively before switching down". Idle and aborted steps still write nothing. `pruneContent` now forwards the limits argument unchanged to the official pruner.
- **Both runtime generations supported.** The same code passes the real-Host integration on `0.4.0-rc.2` and `0.3.0-rc.5`. If an older `0.3.0-rc.5` still triggers pruning at a step boundary too, the official pruner is idempotent and does not duplicate replacements.
- **Contract text corrected.** The official `dsh-compaction-basic` remains explicitly configured (`thresholdRatio: 0.8`, `headroomTokens: 8192`, `maxTokens: 8192`, `retainRatio: 0.12`). DSH 0.4 changed some compaction key semantics (`retainRatio` applies only with `retainTail: true`; summaries quote recent dialogue by default), so the documentation now describes the behaviour of the installed version. Historical records and old tags are unchanged.

### Measured results (Windows + Node `24.22.3`, isolated SDK installs addressed through `DSH_TEST_BASE`)

- `DSH 0.4.0-rc.2`
  - `scripts/verify-package.mjs` → `check: PASS`, `version: 1.9.0`, `presetRows: 40`, all eleven `compatibleDSH` entries self-checked, untested `0.4.0-alpha.*`, `0.4.0-rc.1`, `0.4.0` refused
  - `scripts/check-docs.mjs` → `documentation: PASS`, 35 bilingual pages
  - `integration.mjs` → exit 0, `dsh: 0.4.0-rc.2`; create and independent-process resume both pass: `modelCalls: 5` (resume `1`), `eventCount: 55` (resume `69`), `capabilityIndex: true`, `serviceLeaks: 0`, `adaptiveSwitchVerified: true`, `manualCompactionVerified: true`
  - `capabilities/build-test-evidence.mjs --write/--check` → PASS, 287 capability contract tests, 47 input hashes, `packageVersion: 1.9.0`
- `DSH 0.3.0-rc.5` (same code re-run)
  - `scripts/verify-package.mjs` → `check: PASS`, all eleven versions self-checked
  - `integration.mjs` → exit 0, create/resume numbers identical to `0.4.0-rc.2`
  - The development dependency stays pinned at `0.3.0-rc.2`. Local adaptive/quality unit results: `adaptive.test.js` 19/19 passed; `quality.test.js` 28/29, the single failure being the known Windows path-separator difference (`\\test-fixture\\home` vs `/test-fixture/home`), outside this change.
- The full repository suite and `scripts/check-claims.mjs` are re-checked by the GitHub Actions Ubuntu/Node 24 matrix (on this Windows machine the full suite hangs and exceeds the script's built-in timeout, so it did not finish locally).

### Scope and limits

- Host inference is a deterministic local mock adapter; **no paid real model or external provider was called**. Passing engineering integration does not establish real-model quality.
- Real media rendering remains validated on Linux arm64 only; other platforms are not claimed. The earlier ten engine entries keep the evidence of their own releases; this round re-ran only `0.4.0-rc.2` and `0.3.0-rc.5`.
- DSH `0.4.0-alpha.*`, `0.4.0-rc.1` and stable `0.4.0` are not listed in `engines.dsh`; do not assume untested versions are supported.

### Install

Requires Node.js `^24.22.3 || >=26.13.1` and one of eleven exact DSH versions: `0.2.2-rc.1` through `rc.5`, `0.3.0-rc.1` through `0.3.0-rc.5`, and `0.4.0-rc.2`. Download the TGZ from this release and add it in the DSH plugin manager, or run the command below with your actual profile in place of `web`:

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.9.0
```

Restart the DSH engine, create a conversation and select `全能模式`. Distributed through GitHub, not npm.
