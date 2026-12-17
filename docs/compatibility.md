# 兼容性 / Compatibility

[中文](#中文) · [English](#english)

## 中文

| 组件 | 当前范围 |
|---|---|
| Harness | `v1.8.3` 显式列出 DSH `0.2.2-rc.1`、`rc.2`、`rc.3`、`rc.4`、`rc.5`、`0.3.0-rc.1`、`0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4` 九个确切版本。**纳入口径分三档**：前五版运行了隔离原生 Host 集成（模拟推理）；`0.3.0-rc.1` 只核到加载层；`0.3.0-rc.2` 在 Node `24.22.3` 上通过精确兼容门禁、完整预设集成（真实 rc.2 Host 的创建与跨进程续接，本地确定性模拟推理）与 287 项能力契约测试；**`0.3.0-rc.3` 与 `0.3.0-rc.4` 仅做静态核对（`cordis.patch.yml` 引用的宿主模块仍存在），未运行完整预设集成**。历史 `v1.7.0` 标签仍沿用原 `rc.1`–`rc.3` 门禁 |
| Node | `v1.8.3` 与 DSH `0.3.0-rc.2` 对齐：`^24.22.3 || >=26.13.1`；完整验证使用的是 Node `24.22.3`（`0.3.0-rc.3`/`rc.4` 未做该层验证）。`v1.8.1` 及更早版本仍保留原 `>=24.9.0` 声明 |
| 平台 | 本次 `0.3.0-rc.2` 的本地门禁、完整预设集成与能力契约证据在 Windows + Node `24.22.3` 上运行；全量测试由 GitHub Ubuntu/Node 24 CI 矩阵执行。真实媒体渲染仍只在 Linux arm64 实测；其他平台不作已验证承诺 |
| 模型 | 推理/容量决策依赖已声明的元数据；未知能力回退，不编造支持 |
| 第三方插件 | 可见的普通工具可按需调用；没有逐一验证全部组合 |

精确枚举可拒绝未测试的后缀变体（如 `0.2.2-rc.4.1`、`0.3.0-rc.2.1`、`0.3.0-rc.4.1`）、未来 RC（如 `rc.6`）以及尚未纳入的正式 `0.2.2`、`0.3.0`。不使用兼容豁免。新 Harness 可能改变生命周期、会话或组合接口；应先隔离实测，通过后再扩展。**`v1.8.3` 是一次有意的例外**：把 `rc.3`、`rc.4` 以「仅静态核对」的较弱口径纳入，并在本文件与 README 中明确标注，待完成完整集成后应把这两行改成「已运行完整集成」。

`0.3.0-rc.1` 的纳入口径与其他版本**不同**：只验证了模块齐备（加载层），没有跑预设激活、11 个技能逐字加载、选档、手动压缩事务与服务隔离。长期使用前请按 [VERIFICATION.md](../VERIFICATION.md) 的清单在该版本上自行复跑一遍；历史 `v1.8.1` 标签保持原门禁不改写。

`0.3.0-rc.2` 不是按加载层放行：在 Node `24.22.3` 与 `@deepseek-ai/dsh@0.3.0-rc.2` 上实际运行了兼容门禁（`scripts/verify-package.mjs`）、真实 Host 的完整预设集成（创建与独立进程续接、技能从安装包逐字加载、能力索引、自适应切换、手动压缩与服务隔离）以及 287 项本地能力契约测试；`capabilities/test-evidence.json` 已重新生成。宿主推理仍为本地确定性模拟适配器，结论仅覆盖工程/契约层，不代表真实供应商质量或个人手选在压测中的全部组合。全量仓库测试与发行包检查在 GitHub Ubuntu/Node 24 CI 及发布工作流中复核。

**`0.3.0-rc.3` 与 `0.3.0-rc.4`（`v1.8.3` 新增）的纳入口径弱于上述所有版本，必须如实区分**：本次只核对了 `cordis.patch.yml` 引用的宿主模块在这两个版本中仍然存在（加载层静态核对），**没有**运行预设激活、13 个 `SKILL.md` 逐字加载、选档、自适应切换、手动压缩事务或服务隔离。`capabilities/test-evidence.json` 与 `verify-package.mjs` 的完整门禁仍以 `0.3.0-rc.2` 为最后完整验证版本。长期使用前请按 [VERIFICATION.md](../VERIFICATION.md) 自行复跑；完整集成通过后应把上述行改成「已运行完整集成」。

推理档位 ID 是适配器私有值。初始化只对可识别的人类可读标签排序，传回原 ID；不更换 provider/model。恢复、清空与压缩不会重新强制设置首次选档。

信息保留先扣除声明的输出保留及 8192-token 安全空间：未知/小容量使用 8192 字符阈值；可用空间至少 131072 tokens 时使用 32768 字符，至少 524288 时使用 131072 字符。字符不是 token，不保证任意输入都不溢出。

官方压缩使用 8192-token 安全空间、8192-token 的**摘要**输出上限和 0.12 近期原文比例；这些不是主对话推理或输出限额。过大的固定系统/工具前缀或缺失容量仍可能导致失败。

正在运行的 Agent 保留原修订；重启/恢复按记录的预设 ID 加载当前定义。本项目不覆盖其他预设或全局默认模型。

## English

| Component | Current scope |
|---|---|
| Harness | `v1.8.3` explicitly lists nine exact DSH versions: `0.2.2-rc.1`, `rc.2`, `rc.3`, `rc.4`, `rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, and `0.3.0-rc.4`. **Admission strength falls into three tiers**: the first five ran isolated native Host integration with mock inference; `0.3.0-rc.1` was checked only at the load layer; `0.3.0-rc.2` passed the exact compatibility gate, full preset integration against the real rc.2 Host (creation and cross-process resume with deterministic local mock inference) and 287 capability contract tests on Node `24.22.3`; **`0.3.0-rc.3` and `0.3.0-rc.4` were only statically checked (the host modules referenced by `cordis.patch.yml` still exist) and did not run the full preset integration**. The historical `v1.7.0` tag retains its original `rc.1`–`rc.3` gate |
| Node | `v1.8.3` aligns with DSH `0.3.0-rc.2`: `^24.22.3 || >=26.13.1`; the full verification used Node `24.22.3` (`0.3.0-rc.3`/`rc.4` did not receive this layer of verification). `v1.8.1` and earlier keep their original `>=24.9.0` declaration |
| Platform | The local `0.3.0-rc.2` gate, full preset integration and capability evidence ran on Windows with Node `24.22.3`; the full suite is exercised by the GitHub Ubuntu/Node 24 CI matrix. Real media rendering remains validated on Linux arm64 only; other platforms are not claimed |
| Model | Advertised metadata required for reasoning/capacity decisions; unknown data falls back, without inventing support |
| Third-party plugins | Generic visible tools can coexist; all combinations are not tested |

The exact list rejects untested suffixes (e.g. `0.2.2-rc.4.1`, `0.3.0-rc.2.1`, `0.3.0-rc.4.1`), future RCs (e.g. `rc.6`), and the unlisted stable `0.2.2` and `0.3.0`. No compatibility exemptions are used. A future Harness upgrade may change lifecycle, session or composition contracts; update the gate only after isolation testing. **`v1.8.3` is a deliberate exception**: `rc.3` and `rc.4` enter on a weaker "static check only" basis, stated explicitly here and in the README; both rows should be upgraded to "full integration run" once that is done.

`0.3.0-rc.1` is admitted on a **weaker basis** than the other versions: only module availability (the load layer) was checked, not preset activation, verbatim loading of all 11 skills, reasoning selection, the manual compaction transaction or service isolation. Before relying on it long-term, re-run the [VERIFICATION.md](../VERIFICATION.md) checklist on that version yourself; the historical `v1.8.1` tag keeps its original gate unchanged.

`0.3.0-rc.2` is not a load-only admission. On Node `24.22.3` with `@deepseek-ai/dsh@0.3.0-rc.2`, the compatibility gate (`scripts/verify-package.mjs`), full preset integration in the real Host (creation and independent-process resume, verbatim skills loaded from the installed package, capability index, adaptive switching, manual compaction and service isolation) and 287 local capability contract tests were actually run; `capabilities/test-evidence.json` was regenerated. Host inference remains a deterministic local mock adapter: the result covers engineering and local contracts, not real-provider quality or every combination under stress. The full repository suite and packed-artifact checks are verified by the GitHub Ubuntu/Node 24 CI and release workflow.

**`0.3.0-rc.3` and `0.3.0-rc.4` (new in `v1.8.3`) are admitted on a weaker basis than every version above, and that difference must be stated honestly**: this round only confirmed that the host modules referenced by `cordis.patch.yml` still exist in those two versions (a static load-layer check). It did **not** run preset activation, verbatim loading of the 13 `SKILL.md` files, selection, adaptive switching, manual compaction transactions or service isolation. `capabilities/test-evidence.json` and the full `verify-package.mjs` gate remain anchored to `0.3.0-rc.2` as the last fully verified version. Before long-term use, re-run the steps in [VERIFICATION.md](../VERIFICATION.md); once the full integration passes, upgrade these rows to "full integration run".

Reasoning effort IDs are opaque. Initialization ranks only recognizable advertised human labels and passes the original ID unchanged. It does not switch provider/model. Resume, clear and compact do not reapply the fresh-agent default.

Retention selects official immutable pools after reserving declared output plus 8192 tokens: unknown/small capacity uses an 8192-character threshold, at least 131072 available tokens uses 32768 characters, and at least 524288 uses 131072 characters. Characters are not tokens; this is not a universal no-overflow guarantee.

Official compaction uses 8192-token headroom, an 8192-token **summary** output cap and 0.12 recent retention. These are not caps on the main conversation's reasoning or output. Too-small fixed system/tool envelopes or missing model capacities can still fail.

Existing live agents retain prior revisions. Restart/resume resolves the current definition for the recorded preset ID. This project does not override unrelated presets or the global model default.
