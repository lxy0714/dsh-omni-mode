# 兼容性 / Compatibility

[中文](#中文) · [English](#english)

## 中文

| 组件 | 当前范围 |
|---|---|
| Harness | `v1.9.0` 显式列出十一个确切版本：DSH `0.2.2-rc.1` 至 `rc.5`、`0.3.0-rc.1` 至 `0.3.0-rc.5`、`0.4.0-rc.2`。**纳入口径分两档**：前五版与 `0.3.0-rc.2` 至 `0.3.0-rc.5`、`0.4.0-rc.2` 运行了隔离原生 Host 集成（模拟推理）与精确兼容门禁；`0.3.0-rc.1` 是历史上唯一按加载层纳入的条目，原口径保留不改写。`v1.9.0` 在 Node `24.22.3` 上对 `0.4.0-rc.2` 与 `0.3.0-rc.5` 分别独立复测通过 `scripts/verify-package.mjs`、`scripts/check-docs.mjs` 与 `integration.mjs`（真实 Host 预设创建、`capabilityIndex: true`、`serviceLeaks: 0`、`adaptiveSwitchVerified: true`、`manualCompactionVerified: true`）；更早条目沿用各自发布版本的验证口径，本次未重跑。历史 `v1.7.0` 标签仍沿用原 `rc.1`–`rc.3` 门禁 |
| Node | `v1.9.0` 与 DSH `0.4.0-rc.2` / `0.3.0-rc.5` 对齐：`^24.22.3 || >=26.13.1`；这两版均在 Node `24.22.3` 上完成本地验证。`v1.8.1` 及更早版本仍保留原 `>=24.9.0` 声明 |
| 平台 | `v1.9.0` 的本地门禁、完整预设集成与能力契约证据在 Windows + Node `24.22.3` 上对 `0.4.0-rc.2` 与 `0.3.0-rc.5` 运行；全量测试由 GitHub Ubuntu/Node 24 CI 矩阵执行。真实媒体渲染仍只在 Linux arm64 实测；其他平台不作已验证承诺 |
| 模型 | 推理/容量决策依赖已声明的元数据；未知能力回退，不编造支持 |
| 第三方插件 | 可见的普通工具可按需调用；没有逐一验证全部组合 |

精确枚举可拒绝未测试的后缀变体（如 `0.2.2-rc.4.1`、`0.3.0-rc.2.1`、`0.3.0-rc.4.1`、`0.3.0-rc.5.1`、`0.4.0-rc.2.1`）、其他未测的 `0.4.0` 预发布（`0.4.0-alpha.1`、`alpha.2`、`alpha.3`、`0.4.0-rc.1`、`0.4.0-rc.3`）以及尚未纳入的正式版 `0.2.2`、`0.3.0`、`0.4.0`。不使用兼容豁免。新 Harness 可能改变生命周期、会话或组合接口；应先隔离实测，通过后再扩展。**`v1.8.3` 是一次有意的例外**：把 `rc.3`、`rc.4` 以「仅静态核对」的较弱口径纳入，并在本文件与 README 中明确标注，待完成完整集成后应把这两行改成「已运行完整集成」。

`0.3.0-rc.1` 的纳入口径与其他版本**不同**：只验证了模块齐备（加载层），没有跑预设激活、11 个技能逐字加载、选档、手动压缩事务与服务隔离。长期使用前请按 [VERIFICATION.md](../VERIFICATION.md) 的清单在该版本上自行复跑一遍；历史 `v1.8.1` 标签保持原门禁不改写。

`0.3.0-rc.2` 不是按加载层放行：在 Node `24.22.3` 与 `@deepseek-ai/dsh@0.3.0-rc.2` 上实际运行了兼容门禁（`scripts/verify-package.mjs`）、真实 Host 的完整预设集成（创建与独立进程续接、技能从安装包逐字加载、能力索引、自适应切换、手动压缩与服务隔离）以及 287 项本地能力契约测试；`capabilities/test-evidence.json` 已重新生成。宿主推理仍为本地确定性模拟适配器，结论仅覆盖工程/契约层，不代表真实供应商质量或个人手选在压测中的全部组合。全量仓库测试与发行包检查在 GitHub Ubuntu/Node 24 CI 及发布工作流中复核。

**`0.3.0-rc.3` 与 `0.3.0-rc.4` 在 `v1.8.4` 中已从「静态核对」升级为「完整验证」**：在 Node `24.22.3` 上，为每个版本独立安装该确切 SDK（`npm install @deepseek-ai/dsh@0.3.0-rc.3` / `@0.3.0-rc.4` 到各自目录），再通过 `DSH_TEST_BASE` 指向它运行 `scripts/verify-package.mjs`（精确门禁，含对相邻未测变体的拒绝断言）、`scripts/check-docs.mjs`（35 页双语）与 `integration.mjs`（真实 Host 预设创建、`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`）。三版结果一致。宿主推理仍为本地确定性模拟适配器，**未调用真实付费模型**。

**`0.3.0-rc.5` 在 `v1.8.5` 中按同一标准纳入**：在 Node `24.22.3` 上独立安装 `@deepseek-ai/dsh@0.3.0-rc.5`，通过 `DSH_TEST_BASE` 指向该 SDK 运行 `scripts/verify-package.mjs`（十个确切版本全部自检通过，且相邻未测变体 `0.3.0-rc.5.1`、`rc.6` 被拒绝）、`scripts/check-docs.mjs`（35 页双语）与 `integration.mjs`（真实 Host 预设创建与独立进程续接、`dsh: 0.3.0-rc.5`、`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`）。rc.5 的官方改动仅涉及 `pwsh` 工具省略 `description` 的参数兼容与前台命令转入后台后的状态显示，未触及本预设使用的接口，故功能代码与 `v1.8.4` 逐字节相同。宿主推理仍为本地确定性模拟适配器，**未调用真实付费模型**。

**`0.4.0-rc.2` 在 `v1.9.0` 中首次纳入**：在 Node `24.22.3` 上独立安装 `@deepseek-ai/dsh@0.4.0-rc.2`，通过 `DSH_TEST_BASE` 指向该 SDK 运行 `scripts/verify-package.mjs`（十一个确切版本全部自检通过，`presetRows: 40`，对未测 `0.4.0-alpha.*`、`0.4.0-rc.1`、`0.4.0` 的拒绝断言通过）、`scripts/check-docs.mjs`（35 页双语）与 `integration.mjs`（真实 Host 预设创建与独立进程续接、`dsh: 0.4.0-rc.2`、`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`、`adaptiveSwitchVerified: true`、`manualCompactionVerified: true`）；`capabilities/test-evidence.json` 已重新生成（47 个输入哈希、287 项能力契约测试通过）。同一份代码在 `0.3.0-rc.5` 上复测也通过，数值相同。为适配 0.4：移除 DSH 已退役的 `@deepseek-ai/dsh-workflow-ptc`、`@deepseek-ai/dsh-tool-workflow` 与 `workflowEngine` 隔离声明，并更新 persona 中不再存在的 workflow / Ralph 指令；`adaptive.js` 在 `agent/pre-step` 自行调用按目标模型选择的官方裁剪器（0.4 的官方裁剪器只在上下文溢出恢复时调用 `pruneSession`），并向 `pruneContent` 转发限额参数。其他条目沿用各版本原有证据。宿主推理仍为本地确定性模拟适配器，**未调用真实付费模型**。

推理档位 ID 是适配器私有值。初始化只对可识别的人类可读标签排序，传回原 ID；不更换 provider/model。恢复、清空与压缩不会重新强制设置首次选档。

信息保留先扣除声明的输出保留及 8192-token 安全空间：未知/小容量使用 8192 字符阈值；可用空间至少 131072 tokens 时使用 32768 字符，至少 524288 时使用 131072 字符。字符不是 token，不保证任意输入都不溢出。

官方压缩由所装 DSH 的 `dsh-compaction-basic` 执行；本预设显式声明 `thresholdRatio: 0.8`、`headroomTokens: 8192`、`maxTokens: 8192` 与兼容旧版的 `retainRatio: 0.12`。这些不是主对话推理或输出限额。DSH 0.4 调整了部分压缩键的语义（例如 `retainRatio` 仅在 `retainTail: true` 时生效，摘要默认以引用形式保留近期对话）；本预设不强制 `retainTail`，实际近期保留行为以所装版本的官方实现为准。过大的固定系统/工具前缀或缺失容量仍可能导致失败。

正在运行的 Agent 保留原修订；重启/恢复按记录的预设 ID 加载当前定义。本项目不覆盖其他预设或全局默认模型。

## English

| Component | Current scope |
|---|---|
| Harness | `v1.9.0` explicitly lists eleven exact DSH versions: `0.2.2-rc.1` through `rc.5`, `0.3.0-rc.1` through `0.3.0-rc.5`, and `0.4.0-rc.2`. **Admission strength falls into two tiers**: the first five plus `0.3.0-rc.2` through `0.3.0-rc.5` and `0.4.0-rc.2` ran isolated native Host integration with mock inference and the exact compatibility gate; `0.3.0-rc.1` is the sole historical load-layer admission whose wording is preserved. `v1.9.0` independently re-verified `0.4.0-rc.2` and `0.3.0-rc.5` on Node `24.22.3` against separate installs of each exact SDK via `scripts/verify-package.mjs`, `scripts/check-docs.mjs` and `integration.mjs` (real-Host preset creation, `capabilityIndex: true`, `serviceLeaks: 0`, `adaptiveSwitchVerified: true`, `manualCompactionVerified: true`); earlier entries keep the basis of their own release and were not re-run this time. The historical `v1.7.0` tag retains its original `rc.1`–`rc.3` gate |
| Node | `v1.9.0` aligns with DSH `0.4.0-rc.2` / `0.3.0-rc.5`: `^24.22.3 || >=26.13.1`; both versions were verified locally on Node `24.22.3`. `v1.8.1` and earlier keep their original `>=24.9.0` declaration |
| Platform | The local v1.9.0 gate, full preset integration and capability evidence ran on Windows with Node `24.22.3` against `0.4.0-rc.2` and `0.3.0-rc.5`; the full suite is exercised by the GitHub Ubuntu/Node 24 CI matrix. Real media rendering remains validated on Linux arm64 only; other platforms are not claimed |
| Model | Advertised metadata required for reasoning/capacity decisions; unknown data falls back, without inventing support |
| Third-party plugins | Generic visible tools can coexist; all combinations are not tested |

The exact list rejects untested suffixes (e.g. `0.2.2-rc.4.1`, `0.3.0-rc.2.1`, `0.3.0-rc.4.1`, `0.3.0-rc.5.1`, `0.4.0-rc.2.1`), the other untested `0.4.0` prereleases (`0.4.0-alpha.1`, `alpha.2`, `alpha.3`, `0.4.0-rc.1`, `0.4.0-rc.3`), and the unlisted stable `0.2.2`, `0.3.0` and `0.4.0`. No compatibility exemptions are used. A future Harness upgrade may change lifecycle, session or composition contracts; update the gate only after isolation testing. **`v1.8.3` is a deliberate exception**: `rc.3` and `rc.4` enter on a weaker "static check only" basis, stated explicitly here and in the README; both rows should be upgraded to "full integration run" once that is done.

`0.3.0-rc.1` is admitted on a **weaker basis** than the other versions: only module availability (the load layer) was checked, not preset activation, verbatim loading of all 11 skills, reasoning selection, the manual compaction transaction or service isolation. Before relying on it long-term, re-run the [VERIFICATION.md](../VERIFICATION.md) checklist on that version yourself; the historical `v1.8.1` tag keeps its original gate unchanged.

`0.3.0-rc.2` is not a load-only admission. On Node `24.22.3` with `@deepseek-ai/dsh@0.3.0-rc.2`, the compatibility gate (`scripts/verify-package.mjs`), full preset integration in the real Host (creation and independent-process resume, verbatim skills loaded from the installed package, capability index, adaptive switching, manual compaction and service isolation) and 287 local capability contract tests were actually run; `capabilities/test-evidence.json` was regenerated. Host inference remains a deterministic local mock adapter: the result covers engineering and local contracts, not real-provider quality or every combination under stress. The full repository suite and packed-artifact checks are verified by the GitHub Ubuntu/Node 24 CI and release workflow.

**`0.3.0-rc.3` and `0.3.0-rc.4` moved from "static check only" to "fully verified" in `v1.8.4`**: on Node `24.22.3`, each version got its own install of that exact SDK (`npm install @deepseek-ai/dsh@0.3.0-rc.3` / `@0.3.0-rc.4` into a separate directory) and was then exercised through `DSH_TEST_BASE` pointing at it: `scripts/verify-package.mjs` (the exact gate, including its rejections of untested neighbours), `scripts/check-docs.mjs` (35 bilingual pages) and `integration.mjs` (real-Host preset creation, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true`, `serviceLeaks: 0`). All three versions produced identical results. Host inference remains a deterministic local mock adapter — **no paid real model was called**.

**`0.3.0-rc.5` was admitted in `v1.8.5` on the same basis.** On Node `24.22.3`, an isolated install of `@deepseek-ai/dsh@0.3.0-rc.5` was exercised through `DSH_TEST_BASE`: `scripts/verify-package.mjs` (all ten exact versions self-checked, and untested neighbours `0.3.0-rc.5.1` / `rc.6` refused), `scripts/check-docs.mjs` (35 bilingual pages) and `integration.mjs` (real-Host preset creation and independent-process resume, `dsh: 0.3.0-rc.5`, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true`, `serviceLeaks: 0`). The official rc.5 changes are limited to the `pwsh` tool accepting an omitted `description` and to background-job status display; none touches a surface this preset uses, so functional code is byte-identical to `v1.8.4`. Host inference remains a deterministic local mock adapter — **no paid real model was called**.

**`0.4.0-rc.2` was admitted for the first time in `v1.9.0`.** On Node `24.22.3`, an isolated install of `@deepseek-ai/dsh@0.4.0-rc.2` was exercised through `DSH_TEST_BASE`: `scripts/verify-package.mjs` (all eleven exact versions self-checked, `presetRows: 40`, and untested `0.4.0-alpha.*`, `0.4.0-rc.1`, `0.4.0` refused), `scripts/check-docs.mjs` (35 bilingual pages) and `integration.mjs` (real-Host preset creation and independent-process resume, `dsh: 0.4.0-rc.2`, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true`, `serviceLeaks: 0`, `adaptiveSwitchVerified: true`, `manualCompactionVerified: true`); `capabilities/test-evidence.json` was regenerated (47 input hashes, 287 capability contract tests). The same code also re-passed on `0.3.0-rc.5` with identical numbers. The 0.4 adaptation removes the retired `@deepseek-ai/dsh-workflow-ptc`, `@deepseek-ai/dsh-tool-workflow` and `workflowEngine` isolation declarations and drops the retired workflow/Ralph instructions from the persona; `adaptive.js` now calls the official destination-model pruner itself during `agent/pre-step` (the 0.4 official pruner only calls `pruneSession` on overflow recovery) and forwards `pruneContent` limits. Other entries keep the evidence from their own releases. Host inference remains a deterministic local mock adapter — **no paid real model was called**.

Reasoning effort IDs are opaque. Initialization ranks only recognizable advertised human labels and passes the original ID unchanged. It does not switch provider/model. Resume, clear and compact do not reapply the fresh-agent default.

Retention selects official immutable pools after reserving declared output plus 8192 tokens: unknown/small capacity uses an 8192-character threshold, at least 131072 available tokens uses 32768 characters, and at least 524288 uses 131072 characters. Characters are not tokens; this is not a universal no-overflow guarantee.

Official compaction is executed by the installed DSH's `dsh-compaction-basic`; this preset explicitly declares `thresholdRatio: 0.8`, `headroomTokens: 8192`, `maxTokens: 8192` and the legacy-compatible `retainRatio: 0.12`. These are not caps on the main conversation's reasoning or output. DSH 0.4 changed the semantics of several compaction keys (for example `retainRatio` applies only when `retainTail: true`, and summaries quote recent dialogue by default); this preset does not force `retainTail`, so the actual recent-retention behaviour follows the installed official implementation. Too-small fixed system/tool envelopes or missing model capacities can still fail.

Existing live agents retain prior revisions. Restart/resume resolves the current definition for the recorded preset ID. This project does not override unrelated presets or the global model default.
