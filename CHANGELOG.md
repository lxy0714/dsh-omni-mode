# 版本记录 / Changelog

[中文](#中文) · [English](#english)

## 中文

### 1.9.0 — 适配 DSH 0.4.0-rc.2（功能适配 + 完整集成实测）

- **引擎与版本**：`engines.dsh` 追加 `0.4.0-rc.2`，共十一个确切版本（`0.2.2-rc.1`–`rc.5`、`0.3.0-rc.1`–`0.3.0-rc.5`、`0.4.0-rc.2`）；`package.json` 与 `package-lock.json` 升到 `1.9.0`，开发依赖仍固定 `0.3.0-rc.2`。
- **移除已退役的 workflow / Ralph**：按 0.4 升级指南从 `cordis.patch.yml` 删除 `workflow-ptc`、`tool-workflow` 行与 `workflowEngine` 隔离声明；persona 中旧的 workflow / Ralph 指令改为按需子代理委派与明确请求的定时任务。预设行数由 42 降为 40。
- **自适应保留适配 0.4**：0.4 的官方 `tool-result-pruner` 只在上下文溢出恢复时调用 `pruneSession`。`adaptive.js` 改为在 `agent/pre-step` 按当前/目标模型档位自行调用对应的官方隔离裁剪器，保留大窗口多留、切小窗口前保守裁剪与空闲/取消不写入；`pruneContent` 原样转发 `limits`。`quality.js`、`pool.js` 与 `capabilities/` 等其余运行时代码未改。
- **实测（Windows + Node 24.22.3，独立 SDK 安装，`DSH_TEST_BASE`）**：`0.4.0-rc.2` 与 `0.3.0-rc.5` 均通过 `scripts/verify-package.mjs`（`check: PASS`，version 1.9.0，presetRows 40，十一个版本自检 + 拒绝未测邻居）、`scripts/check-docs.mjs`（35 页双语）与 `integration.mjs`（exit 0，`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`、`adaptiveSwitchVerified: true`、`manualCompactionVerified: true`；续接 `eventCount: 69`）。`capabilities/test-evidence.json` 已重新生成（`packageVersion: 1.9.0`，47 个输入哈希，287 项能力契约测试通过）。本地 `adaptive.test.js` 19/19 通过；`quality.test.js` 28/29，唯一失败为已知 Windows 路径分隔符环境差异。
- **门禁清单**：`scripts/verify-package.mjs` 的 `compatibleDsh` 增加 `0.4.0-rc.2`；拒绝清单增加 `0.4.0-alpha.1`、`0.4.0-alpha.2`、`0.4.0-alpha.3`、`0.4.0-rc.1`、`0.4.0-rc.2.1`、`0.4.0-rc.3` 与 `0.4.0`。
- **口径**：全量仓库测试与 `scripts/check-claims.mjs` 由 GitHub Ubuntu/Node 24 CI 与发布工作流复核（本机 Windows 全量测试会挂起，未在本地跑完）。宿主推理为本地确定性模拟适配器，未调用真实付费模型；更早十个版本沿用各自发布版本证据，本次仅重跑 `0.4.0-rc.2` 与 `0.3.0-rc.5`。历史标签不改写。

### 1.8.5 — 兼容 DSH 0.3.0-rc.5（完整集成实测）

- **兼容门禁扩展**：`engines.dsh` 追加第十个确切版本，现为 `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.3 || 0.3.0-rc.4 || 0.3.0-rc.5`。功能、`omni` 预设 ID、20 个本地操作、32 个能力目录条目、权限边界与外发边界均未改动。
- **rc.5 实测**：在 Node `24.22.3` 下为 `@deepseek-ai/dsh@0.3.0-rc.5` 建独立 SDK 安装，经 `DSH_TEST_BASE` 指向该 SDK 运行 `scripts/verify-package.mjs`（`check: PASS`，`compatibleDSH` 十项自检通过，`currentNode: 24.22.3`）、`scripts/check-docs.mjs`（`documentation: PASS`，35 页双语）与 `integration.mjs`（exit=0，`dsh: 0.3.0-rc.5`，`modelCalls: 5`，`eventCount: 55`，`capabilityIndex: true`，`serviceLeaks: 0`）。本机 Windows 上全量仓库测试挂起，`scripts/check-claims.mjs` 未在本地跑完，由 GitHub Ubuntu/Node 24 CI 复核。
- **为何只改声明**：DSH `0.3.0-rc.4 → 0.3.0-rc.5` 的官方改动集中在 `pwsh` 工具省略 `description` 时的参数兼容与前台命令超时转入后台后的状态显示，未触及本预设使用的 Host 服务、事件、客户端插槽或配置键；仍按项目惯例以真实 Host 集成复跑确认，而不是只看发布说明。
- **证据**：`capabilities/test-evidence.json` 已重新生成（`packageVersion: 1.8.5`，47 个输入哈希，287 项能力契约测试通过）。
- **功能代码零改动**：`quality.js`、`adaptive.js`、`pool.js`、`capabilities/`、`media/`、`skills/` 与 `v1.8.4` 逐字节相同；本版只改 `package.json`、`package-lock.json` 的版本与引擎声明、`scripts/verify-package.mjs` 的门禁清单与注释、证据文件和文档。开发依赖仍固定 `0.3.0-rc.2`，未升级。
- 历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1`、`v1.8.2`、`v1.8.3`、`v1.8.4` 均不改写。

### 1.8.4 — DSH 0.3.0-rc.3 / rc.4 升级为完整验证

- **口径升级**：`v1.8.3` 把 `0.3.0-rc.3` 与 `0.3.0-rc.4` 按「仅静态核对」纳入；本版为这两个版本各建独立 SDK 安装，实测通过完整门禁与真实 Host 预设集成，故升级为完整验证。`engines.dsh` 内容不变（仍是九个确切版本），变的是这两个条目的证据强度。
- **实测方法**：在 Node `24.22.3` 下执行 `npm install @deepseek-ai/dsh@0.3.0-rc.3`（与 `@0.3.0-rc.4`）到各自独立目录，再以 `DSH_TEST_BASE=<该 SDK 的 package.json>` 运行 `scripts/verify-package.mjs`、`scripts/check-docs.mjs` 与 `integration.mjs`。
- **实测结果**：三版（`0.3.0-rc.2` / `rc.3` / `rc.4`）结果一致——`verify-package` 输出 `check: PASS`（`compatibleDSH` 九项、`currentNode: 24.22.3`）；`check-docs` 输出 `documentation: PASS`（35 页双语）；`integration.mjs` exit=0，`modelCalls: 5`、`eventCount: 55`、`capabilityIndex: true`、`serviceLeaks: 0`。
- **证据边界**：宿主推理仍为本地确定性模拟适配器，**未调用真实付费模型**；614 项全量仓库测试未在本地重跑（Windows 上耗时过长），由 GitHub Ubuntu/Node 24 CI 矩阵复核。
- **门禁注释**：`scripts/verify-package.mjs` 的版本清单注释改为按版本记录各自的验证方式，不再把 rc.3/rc.4 描述为「未运行完整预设集成」。
- **功能与代码零改动**：`quality.js`、`adaptive.js`、`pool.js`、`capabilities/`、`media/`、`skills/` 与 `v1.8.3` 逐字节相同。本版只改 `package.json` 的 `version`、门禁脚本注释与文档。
- 历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1`、`v1.8.2`、`v1.8.3` 均不改写。

### 1.8.3 — 兼容门禁扩展至 DSH 0.3.0-rc.3 / 0.3.0-rc.4（仅静态核对）

- 兼容门禁在 `0.3.0-rc.2` 之后追加第八、九个确切版本：`engines.dsh` 现为 `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.3 || 0.3.0-rc.4`。功能、`omni` 预设 ID、权限边界与外发边界均未改动。
- **纳入口径弱于此前所有版本，必须如实区分**：本次只核对了 `cordis.patch.yml` 引用的宿主模块在 `0.3.0-rc.3`、`0.3.0-rc.4` 中仍然存在（加载层静态核对），**没有**在这两个版本上运行预设激活、13 个 `SKILL.md` 逐字加载、选档、自适应切换、手动压缩事务与服务隔离。按本项目既有标准，这不构成「已验证兼容」。
- `scripts/verify-package.mjs` 的冻结清单同步更新：`compatibleDsh` 增加 `0.3.0-rc.3`、`0.3.0-rc.4`；`rejected` 移除已纳入的 `0.3.0-rc.3`，改为拒绝相邻未测变体 `0.3.0-rc.4.1`。
- **未重新生成** `capabilities/test-evidence.json`；其 `packageVersion` 仍指向上一完整验证版本。`verify-package.mjs` 的完整门禁断言仍以 `0.3.0-rc.2` 为最后完整验证版本。开发依赖与 lock 未改动。
- 功能代码（`quality.js`、`adaptive.js`、`pool.js`、`capabilities/`、`media/`、`skills/`）与 `v1.8.2` 逐字节相同，无任何行为变更；本版只改 `package.json`、`scripts/verify-package.mjs` 与文档。
- 历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1`、`v1.8.2` 均不改写。完整集成通过后应把本行与 `docs/compatibility.md` 中对应行改成「已运行完整集成」。

### 1.8.2 — 兼容门禁纳入 DSH 0.3.0-rc.2（完整集成实测）

- 兼容门禁在 `0.3.0-rc.1` 之后追加第七个确切版本 `0.3.0-rc.2`：`engines.dsh` 现为 `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2`。功能、`omni` 预设 ID、权限边界与外发边界均未改动；`0.3.0-rc.1` 仍保持 v1.8.1 的加载层口径，不改写历史。
- **`0.3.0-rc.2` 的实际验证**：在 Node `24.22.3` + `@deepseek-ai/dsh@0.3.0-rc.2` 下通过 `scripts/verify-package.mjs` 精确门禁与 `scripts/check-docs.mjs`；`npm run test:host` 在真实 rc.2 Host 中通过完整预设集成——创建与独立进程续接、`grilling` 与 `omni-method` 逐字加载、10 个领域技能（合计 11 个专门技能 + 方法/访谈共 13 个 `SKILL.md`）、能力索引、本地运行器、自适应切换、手动压缩与服务隔离均通过。推理使用本地确定性模拟适配器，真实供应商仍未测。
- **Node 门槛与证据**：`engines.node` 对齐 DSH `0.3.0-rc.2` 的 `^24.22.3 || >=26.13.1`；`scripts/test-runtime.mjs` 的 Node 门禁改用被测 Harness 的 semver 校验复合范围、当前 Node 与官方范围子集关系，替代只认 `>=x.y.z` 的正则。Node `24.22.3` 下 287 项本地能力契约测试全部通过，`capabilities/test-evidence.json` 已重新生成（47 个输入哈希，packageVersion `1.8.2`）。旧 Node 24.9–24.21 或旧 DSH 线用户可继续使用 `v1.8.1`。
- **修复（Windows 能力 CLI）**：`capabilities/runner.mjs` 在打开输入前显式 `lstat` 拒绝符号链接并返回 `ELOOP`。此前 Windows 上 `O_NOFOLLOW` 对文件符号链接未生效，链接会被跟随；Posix 的 `O_NOFOLLOW` 竞态防护保留。新增 Node 复合范围单元测试并同步 `quality.test.js`。
- **依赖与门禁测试**：`devDependencies` 与 `package-lock.json` 同步到 `@deepseek-ai/dsh@0.3.0-rc.2`；`scripts/verify-package.mjs` 的冻结清单加入 `0.3.0-rc.2`，拒绝相邻未测的 `0.3.0-rc.0`、`0.3.0-rc.2.1`、`0.3.0-rc.3` 与正式 `0.3.0`。CI Node 矩阵更新为 `24.22.3` 与 `24`。
- 历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1` 均不改写。

### 1.8.1 — 兼容门禁纳入 DSH 0.3.0-rc.1

- 兼容门禁在原有五版之后追加第六个确切版本 `0.3.0-rc.1`：`engines.dsh` 现为 `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1`。功能、`omni` 预设 ID、权限边界与外发边界均未改动。
- **纳入口径弱于其他五版，必须如实区分**：本次仅核实「`cordis.patch.yml` 引用的 29 个宿主模块在 `0.3.0-rc.1` 中全部仍然存在」（加载层），**没有**在该版本重跑预设激活、11 个技能逐字加载、选档、自适应切换、手动压缩事务、服务隔离与独立进程恢复。按本项目既有标准，这不构成「已验证兼容」。
- 因此 `docs/compatibility.md` 为 `0.3.0-rc.1` 单独写明口径差异，并要求长期使用前按 `VERIFICATION.md` 自行复跑；完整集成通过后应把该行改成「已运行完整集成」。
- `scripts/verify-package.mjs` 的冻结清单同步更新：`compatibleDsh` 增加 `0.3.0-rc.1`；`rejected` 增加 `0.3.0-rc.0`、`0.3.0-rc.2`、`0.3.0`，维持「精确枚举、拒绝相邻未测变体」的既有风格。
- 开发依赖与 lock 同步到 `@deepseek-ai/dsh@0.3.0-rc.1`；Node 受支持下限仍为 `>=24.9.0`。
- 历史标签 `v1.7.0`、`v1.8.0` 不改写；`v1.8.0` 仍保持原五版门禁。

### 1.8.0 — 同一预设的阶段 B / C（正式版）

- 20 个本地操作、32 个目录条目；新增精确游戏算术、声明图影响、标准 Markdown 核验，以及交付回执、游戏构建清单、小说伏笔、供给引文与可撤回风格建议。`verified` 仍仅指本地契约。
- DSH 兼容门禁仅接受 `0.2.2-rc.1` 至 `rc.5` 五个确切版本。保留同一 `omni`、原有权限边界及已发布 `v1.7.0` 历史。
- 实际任务、宿主、渲染与包验证分别记录。见[发行说明](docs/release-notes.md#中文)与[阶段 C](docs/stage-c-results.md#中文)。

### 1.7.0 — 领域专长与代码视觉（正式版）

- 由 `1.7.0-rc.1` 预发布转正：功能范围不变，兼容门禁放宽到当前最新的 DSH `0.2.2-rc.3`。历史预发布标签 `v1.7.0-rc.1` 保留，不改写。
- 兼容门禁改为 **`>=0.2.2-rc.1 <=0.2.2-rc.3`**；`0.2.2-rc.1`、`0.2.2-rc.2`、`0.2.2-rc.3` 均**各自隔离安装**并跑通完整原生集成（预设激活、11 技能与双技能正文、选档、自适应切换、手动压缩、服务隔离、独立进程恢复），三者 `result: PASS`、`serviceLeaks: 0`。
- 门禁校验从"测试版本落在范围内"升级为**冻结清单比对**：既要求范围恰好接受这三版，也断言 `0.2.1-rc.5`、`0.2.2-alpha.3`、`0.2.2-rc.4`、`0.2.2`、`0.2.3-rc.1` 均被拒绝，防止把宽松范围当成已验证支持。
- 开发依赖与 lock 同步到 `0.2.2-rc.3`；Node 受支持下限仍为 `>=24.9.0`。
- 更正一处与实际不符的计数：真实渲染测试实测 **23 项**全过（正文此前写 22 项，与 `VERIFICATION.md` 的 23 项冲突）。数字改由实际运行结果决定。
- **保留的已知限制**：原 40 题同模型复测仍为旧版 38 通过、新版 34 通过，4 题由通过变为不通过；不宣称整体无退步或专业水平提升。用户在实际任务中连续使用并据此要求转正，作为**使用者反馈**单列，不替代也未推翻该门槛。
- 集成仍使用本地确定性模拟推理，**未调用真实付费供应商**；桌面实机 UI、Windows 打包更新、其他平台与三维渲染未验证。

### 1.7.0-rc.1 — 领域专长与代码视觉（实验性预发布）

- 以实验性预发布提供，**不宣布验收通过**：字节未改动的原 40 题同模型复测为旧版 38 通过、新版 34 通过，4 题由通过变为不通过（`research-02`、`review-02`、`recover-03`、`recover-04`）。复核显示多数差异源于题面未规定的封闭取值/类型，但这不等于已证明质量未下降；该限制保留到契约补全并重新冻结复测为止。
- 稳定版仍为 `v1.5.0`，本预发布不改变 `omni` ID、模型选档策略、权限边界或生产依赖。

- 兼容门禁改为 semver 范围 **`>=0.2.2-rc.1 <=0.2.2-rc.2`**：接受 rc.1（官方 `latest`，桌面端实际提供的版本）与 rc.2（`next` 预发布），两者均经隔离安装实测通过原生集成、11 个技能加载、推理选档、压缩事务与服务隔离；范围外的 `0.2.1-rc.5`、`0.2.2-alpha.3` 已被验证会被拒绝。
- 修正门禁声明格式：Harness 要求 `engines.dsh` 必须是**字符串**（semver 范围）并按 `includePrerelease` 解析。此前写成版本数组会导致安装时报 `Plugin manifest engines.dsh must be a string`；校验脚本也已改为用 semver 语义判断，而不是字符串相等。
- 修复集成报告中的版本硬编码：此前 `dsh` 字段固定写 `0.2.2-rc.1`，导致在其他宿主版本上运行也会谎称在 rc.1 验收；现改为读取实际测试版本，并记录测试基座来源（明确指定或开发依赖）。
- 收紧评测账目口径：汇总器现强制要求题集、人设、路由、评分器与驱动五组哈希，缺少哈希的旧收据与由其他评分器/驱动产生的收据会被**排除并单独计数**，不再混入同一队列；分类胜负也改为只在可比对的行为配对上统计，传输故障不再被记成模型胜/负。
- 领域夹具补齐后新增回归：嵌套 `node --test` 继承 `NODE_TEST_CONTEXT` 会不执行测试即返回 0，曾使 `doctor --test` 在仓库测试内报出 `accepted: true`。已在该自检子进程与夹具测试中清除该变量，并用故意失败的用例证明陷阱确实存在。

- 在原 `omni` 预设内新增十个按需加载的领域技能（工程、游戏、安全网络与逆向、文档演示、小说叙事、研究学习、陪伴个性化、助理、分子生物数据、业务语义）和 `omni-code-media`；仍是一个包、一个显示名、一个预设 ID，不拼接一百份人设。
- 新增能力索引 `capabilities/catalog.json`：100 套来源配置引用、23 个能力条目，并用 verified / needs-dependency / method-only / uncovered 区分"本地契约有测试"、"仍需外部依赖"、"只有方法"和"未覆盖"。`doctor` 明确区分已安装与已验收，`doctor --test` 才实际运行本包契约测试。
- 新增 11 个原生本地操作（CSV/JSON 校验转换、游戏数值初筛、小说显式事实连续性、FASTA 基础统计、实体关系一致性、引用覆盖、本地指标提取、Markdown 大纲、待办依赖、UTC ICS 草稿），全部只用 Node 内置能力，不新增生产依赖；写入需显式 `--allow-write` 且不覆盖已有文件。
- 新增代码视觉链路：场景源码 → 静态 SVG → 明确版本的 resvg 栅格化 → FFmpeg 编码 GIF/MP4。不调用图像或视频生成模型；有授权素材优先用素材，否则从零代码制作；视频音频需求未明确时先询问。依赖显式准备，不在激活或渲染时静默安装；缺依赖明确阻塞而非换格式冒充。
- 新增 100 套预设分类证据与双语报告：主分类唯一、总数 100，并如实标注工程占 60、游戏 10 套来自同一项目，以及样本缺少临床/法律/会计量化金融/CAD 等领域。
- 新增领域工程验收与 12 个领域/跨域任务题集；模板保留 `not-run`，实际已尝试，状态单列于[执行复核](docs/domain-run-results.md#中文)。撤回进行中/事后改判的通过率，不宣称自动选技能或专业提升。
- 保留首轮中断与失败；恢复阶段另补游戏原型、修复业务 SQLite 主键空值缺陷及图表比值阈值表达。新增仅核验产物事实的脚本与哈希清单，不把恢复结果混入原模型首轮，不据此发布新版。
- 后续三个无能力提示的原生探针已有产物与方法选择证据；工程取消及交付后用量错误单列。原40题在防护前/后分别运行，修订组另记，不覆盖历史结果。
- 为已观察到的结构化恢复问题补一条通用防护：保留字段类型/结构，区分文件修复、模拟与真实会话恢复，不盲猜黑盒枚举。目标用例通过，但整体复测仍有4个关键退步信号，继续不发布；详见[执行复核](docs/domain-run-results.md#中文)。
- 验证：263 项仓库测试、64 项能力契约测试、22 项真实渲染测试（真实 resvg+FFmpeg，0 跳过）、原生集成确认 11 技能与两个运行器可从安装包加载。原 40 题成绩与"未证明模型提升"的结论不变。

### 1.6.0-dev.1 — 全能模式执行方法（未正式发布）

- 在同一 `dsh-omni-mode` 包和 `omni` 预设中增加按需加载的 `omni-method` 技能，不新增另一套预设或第三方运行依赖；简单查询、机械改动、完整指定步骤的任务不必加载。
- 将研究机制落实为成果契约、按任务发现能力、限定写入范围的证据交接、基于错误的纠正及断点恢复说明；新增双语用法与六组固定来源的采用/拒绝对应关系。
- 推理选档、自适应保留与 grilling 原文保持字节不变；原生测试新增双技能完整路径/正文核验与模型请求触发说明检查，安装包分别移除两种技能并用外部同名诱饵验证不能补救缺失。
- 开发版本标记不改变预设身份，不切换本机 profile。接线/回归测试不是行为提升证明，旧人设评测不得归给新方法；稳定发行与本机迁移仍待原定改善验收。

### 未发布 — 来源研究完成与评测账目更正

- 来源研究达到静态门槛：**100 套**经审阅、结构唯一的预设配置（来自 **63 个**项目；单仓多配置不重复计项目），**106 个**经审阅的独立原生插件项目，证据含固定版本/commit、归档与每文件 SHA-256、可核验的原生集成片段。共 505 个包被静态检查、175 个进入公开证据，全部 **未安装、未 import、未运行**。
- 如实公布两组交集：所选两批 100 项子集内互不重叠，但有 **50 个**所选预设仓库同时提供原生插件集成，故不宣称"两组完全无交集"。
- 更正审阅合并顺序：文件名按轮次而非字典序合并，后轮可更正前轮决定；此前 `reviews.presets-round7.json` 会被字典序更靠后的旧笔记覆盖。
- 更正评测统计：撤回混用实验队列与实验臂的 `69/74` 对 `71/74`，改为按同题集、同人设、同路由哈希分别统计两臂，保留首轮失败、中断与步数耗尽，重复运行不替换。新增离线汇总器与单元测试。
- 修正评测驱动的错误处理：提供方失败、取消、缺失终止事件现在保留已完成工具轨迹与部分产物并标记为未完成，不再整条丢弃；收据新增评分器、驱动、题面、技能、基线与路由身份哈希，供后续确认性复跑核对。
- 结论仍为**未证明改善**：原 40 题逐题差异仅 1 胜 1 负，且存在候选关键退步；判据修订发生在观察结果之后，只能作为探索性诊断。评测文档同步更正此前"仅天花板效应"的说法。

### 未发布（较早）— 证据优先与验证加固

- 人设新增三条原则：缺证据必须如实报告而非臆测补全；真正歧义先问并等回答；不以反复写—查代替达成目标。
- 测试从 31 项增至 48 项：技能来源改为真实路径与完整正文严格比对，并加入外部同名诱饵负例；补齐容量阈值、缓存 TTL、取消与主机共存边界。
- 修正包元数据：Node 受支持下限对齐官方 `>=24.9.0`；修正 lock 版本号错位；CI 增加 24.9 与 24 双矩阵。
- 新增 100+100 来源静态研究与双语报告（当时状态 partial，插件缺口如实标注）。
- 新增同路由真实模型对照评测框架与 40 题冻结任务集；实测未证明改进，结论与局限记录于评测文档，不对外宣称提升。

### 1.5.0 — 默认启用 grilling

- 人设新增默认策略：涉及方案/架构选型、依赖替换、数据模型、权限与安全边界、破坏性操作、范围与验收、成本权衡，或存在会改变实现方向的关键歧义时，先加载 grilling 分轮提问并在共识后实施。
- 纯执行、需求已明确、机械改动、查证事实、修复已定位缺陷不进入访谈，避免把日常任务变成多轮问答；用户可随时跳过。
- 更新中英双语说明；不改变技能原文、许可证、选档与保留策略、权限边界和兼容门禁。

### 1.4.0 — 内置 grilling 技能

- 随包分发 Matt Pocock 的 MIT `grilling` 技能，固定上游提交并保留英文原文、许可证、来源与校验信息。
- 通过官方 `skill-filesystem` 与 `tool-skill` 将本包技能根目录接入 `omni`，保留已有技能；无需复制到用户 home。
- 支持自然语言要求对方案、决策或想法进行拷问/压力测试；仅要求集成或安装技能不会启动访谈，普通明确执行不强制进入 grilling。
- 增加双语使用说明与第三方声明；维持既有选档、保留策略、权限边界和 DSH 0.2.2-rc.1 兼容门禁。技能目录发现、原生加载及 TGZ 消费断言以实际验收结果为准，不代表真实模型行为已验证。

### 1.3.1 — 完整双语文档

- 补齐用户文档、贡献、安全、许可证说明、Issue 模板、工作流显示文字和发行说明的中英双语。
- 为页面语言与本地文档链接增加自动检查。
- 沿用 1.3.0 的运行时行为、权限边界和兼容范围，不重写历史版本标签。

### 1.3.0 — 首次公开 GitHub 发行

- 使用 `dsh-omni-mode` 包名，保留 `omni` 预设 ID 和中文显示名。
- 增加 MIT、上游归属、文档与修改指南；移除测试环境中的作者固定路径。
- 增加发行包检查、解包消费回归、CI 和 Release 工作流。
- 排除凭据、本机配置、原始 Session 和大日志；沿用 1.2 的运行时行为。
- 仅 GitHub/Release 发布，主动禁止误发 npm。

### 1.2.0 — 本地兼容加固

- 增加精确宿主门禁、模型容量感知保留、服务隔离与原生压缩/恢复。
- 防止空闲裁剪写出无效存档生命周期；以策略测试和真实 Host＋模拟推理验证。

### 1.1.0 — 本地质量优先模式

- 增加能力感知选档、更大的信息保留设置和失败保护。

### 1.0.0 — 本地预设

- 引入跨项目规划、能力发现、执行、验证和交付规则。

## English

### 1.9.0 — DSH 0.4.0-rc.2 support (functional adaptation + full integration run)

- **Engine and version.** `engines.dsh` appends `0.4.0-rc.2`, eleven exact versions in total (`0.2.2-rc.1`–`rc.5`, `0.3.0-rc.1`–`0.3.0-rc.5`, `0.4.0-rc.2`); `package.json` and `package-lock.json` move to `1.9.0`. The development dependency stays pinned at `0.3.0-rc.2`.
- **Retired workflow / Ralph removed.** Per the 0.4 upgrade guide, `cordis.patch.yml` drops the `workflow-ptc` and `tool-workflow` rows and the `workflowEngine` isolation declaration; the persona's old workflow / Ralph instructions are replaced by on-demand subagent delegation and explicitly requested scheduled tasks. Preset rows drop from 42 to 40.
- **Adaptive retention for 0.4.** The 0.4 official `tool-result-pruner` calls `pruneSession` only on context-overflow recovery. `adaptive.js` now calls the official isolated pruner for the current/destination tier itself during `agent/pre-step`, keeping "retain more on large windows, prune conservatively before switching down" and writing nothing when idle or aborted; `pruneContent` forwards `limits` unchanged. Other runtime code such as `quality.js`, `pool.js` and `capabilities/` is unchanged.
- **Measured (Windows + Node 24.22.3, isolated SDK installs via `DSH_TEST_BASE`).** `0.4.0-rc.2` and `0.3.0-rc.5` both pass `scripts/verify-package.mjs` (`check: PASS`, version 1.9.0, presetRows 40, eleven versions self-checked and untested neighbours refused), `scripts/check-docs.mjs` (35 bilingual pages) and `integration.mjs` (exit 0, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true`, `serviceLeaks: 0`, `adaptiveSwitchVerified: true`, `manualCompactionVerified: true`; resume `eventCount: 69`). `capabilities/test-evidence.json` was regenerated (`packageVersion: 1.9.0`, 47 input hashes, 287 capability contract tests passing). Locally `adaptive.test.js` passes 19/19; `quality.test.js` passes 28/29, the single failure being the known Windows path-separator environment difference.
- **Gate census.** `scripts/verify-package.mjs` adds `0.4.0-rc.2` to `compatibleDsh`; the refused list gains `0.4.0-alpha.1`, `0.4.0-alpha.2`, `0.4.0-alpha.3`, `0.4.0-rc.1`, `0.4.0-rc.2.1`, `0.4.0-rc.3` and `0.4.0`.
- **Scope.** The full repository suite and `scripts/check-claims.mjs` are re-checked by the GitHub Ubuntu/Node 24 CI and release workflow (the full suite hangs on this Windows machine and did not finish locally). Host inference is a deterministic local mock adapter; no paid real model was called. The earlier ten versions keep the evidence of their own releases; this round re-ran only `0.4.0-rc.2` and `0.3.0-rc.5`. Historical tags are not rewritten.

### 1.8.5 — DSH 0.3.0-rc.5 compatibility (full integration run)

- **Gate extension.** `engines.dsh` gains a tenth exact version: `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.3 || 0.3.0-rc.4 || 0.3.0-rc.5`. Features, the `omni` preset ID, the 20 local operations, 32 catalog entries, authority boundaries and external-sending boundaries are unchanged.
- **Actual verification on `0.3.0-rc.5`.** On Node `24.22.3` an isolated install of `@deepseek-ai/dsh@0.3.0-rc.5` was created; with `DSH_TEST_BASE` pointing at that SDK, `scripts/verify-package.mjs` returned `check: PASS` with all ten `compatibleDSH` entries self-checked and `currentNode: 24.22.3`, `scripts/check-docs.mjs` returned `documentation: PASS` (35 bilingual pages), and `integration.mjs` exited 0 with `dsh: 0.3.0-rc.5`, `modelCalls: 5`, `eventCount: 55`, `capabilityIndex: true` and `serviceLeaks: 0`. The full repository suite hangs on this Windows machine, so `scripts/check-claims.mjs` did not complete locally; the GitHub Ubuntu/Node 24 CI matrix re-checks it.
- **Why the declaration is the only code-side change.** The official `0.3.0-rc.4 → 0.3.0-rc.5` changes are limited to the `pwsh` tool accepting an omitted `description` and to the status shown when a foreground command times out into a background job. None touches the Host services, events, client slots or configuration keys this preset uses; the real-Host integration was still re-run by project convention rather than trusting release notes alone.
- **Evidence.** `capabilities/test-evidence.json` was regenerated (`packageVersion: 1.8.5`, 47 input hashes, 287 capability contract tests passing).
- **No functional code changes.** `quality.js`, `adaptive.js`, `pool.js`, `capabilities/`, `media/` and `skills/` are byte-identical to `v1.8.4`. This release changes only the version and engine declaration in `package.json` and `package-lock.json`, the gate census and comments in `scripts/verify-package.mjs`, the evidence file and documentation. The development dependency stays pinned at `0.3.0-rc.2`.
- Historical tags `v1.7.0`, `v1.8.0`, `v1.8.1`, `v1.8.2`, `v1.8.3` and `v1.8.4` are not rewritten.

### 1.8.2 — compatibility gate admits DSH 0.3.0-rc.2 (full integration run)

- The gate now enumerates a seventh exact version after `0.3.0-rc.1`: `engines.dsh` becomes `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2`. Features, the `omni` preset ID, authority boundaries and external-sending boundaries are unchanged. `0.3.0-rc.1` keeps its v1.8.1 load-only basis; history is not rewritten.
- **Actual verification on `0.3.0-rc.2`**: on Node `24.22.3` with `@deepseek-ai/dsh@0.3.0-rc.2`, `scripts/verify-package.mjs` passed the exact gate and `scripts/check-docs.mjs` passed. `npm run test:host` passed full preset integration in the real rc.2 Host: creation and independent-process resume, verbatim loading of `grilling` and `omni-method`, ten domain skills (eleven specialist skills plus the method/interview skills, thirteen `SKILL.md` files), capability index, local runners, adaptive switching, manual compaction and service isolation all passed. Inference uses the deterministic local mock adapter; real providers remain untested.
- **Node floor and evidence**: `engines.node` now matches DSH `0.3.0-rc.2`: `^24.22.3 || >=26.13.1`. The Node gate in `scripts/test-runtime.mjs` now uses the tested Harness's semver to validate compound ranges, the current runtime and subset-of-official semantics instead of a `>=x.y.z` regex. All 287 local capability contract tests passed on Node `24.22.3`, and `capabilities/test-evidence.json` was regenerated (47 input hashes, packageVersion `1.8.2`). Users staying on older Node 24.9–24.21 or older DSH lines can remain on `v1.8.1`.
- **Fix (Windows capability CLI)**: `capabilities/runner.mjs` now explicitly `lstat`s input before opening, rejecting a symbolic link with `ELOOP`. On Windows, `O_NOFOLLOW` did not stop a file symlink from being followed; the POSIX `O_NOFOLLOW` race guard is retained. Added a compound-range Node unit test and updated `quality.test.js`.
- **Dependencies and gate tests**: `devDependencies` and `package-lock.json` move to `@deepseek-ai/dsh@0.3.0-rc.2`; the frozen census in `scripts/verify-package.mjs` adds `0.3.0-rc.2` and still rejects untested neighbours `0.3.0-rc.0`, `0.3.0-rc.2.1`, `0.3.0-rc.3` and stable `0.3.0`. CI's Node matrix is now `24.22.3` and `24`.
- Historical tags `v1.7.0`, `v1.8.0` and `v1.8.1` are not rewritten.

### 1.8.1 — compatibility gate admits DSH 0.3.0-rc.1

- The gate now enumerates a sixth exact version after the original five: `engines.dsh` becomes `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1`. Feature set, the `omni` preset ID, authority boundaries and external-sending boundaries are unchanged.
- **This admission is weaker than the other five and is labelled as such**: only module availability was checked — all 29 Host modules referenced by `cordis.patch.yml` still exist in `0.3.0-rc.1` (the load layer). Preset activation, verbatim loading of all 11 skills, reasoning selection, adaptive switching, the manual compaction transaction, service isolation and independent-process resume were **not** re-run on that version. Under this project's existing standard that is not "verified compatible".
- `docs/compatibility.md` therefore states the difference for `0.3.0-rc.1` explicitly and asks for a `VERIFICATION.md` re-run before long-term use; once full integration passes, that row should become "full integration run".
- The frozen census in `scripts/verify-package.mjs` is updated in step: `compatibleDsh` gains `0.3.0-rc.1`; `rejected` gains `0.3.0-rc.0`, `0.3.0-rc.2` and `0.3.0`, keeping the existing "enumerate exactly, refuse adjacent untested variants" style.
- Development dependency and lock move to `@deepseek-ai/dsh@0.3.0-rc.1`; the supported Node floor stays `>=24.9.0`.
- Historical tags `v1.7.0` and `v1.8.0` are not rewritten; `v1.8.0` keeps its original five-version gate.

### 1.8.0 — Phases B / C in the same preset (stable)

- 20 local operations and 32 catalog entries; adds exact game arithmetic, declared-graph impact, standard Markdown auditing, delivery receipts, game build checklists, narrative threads, supplied quotes and reversible style suggestions. `verified` still applies to local contracts only.
- The DSH compatibility gate admits only the five exact versions from `0.2.2-rc.1` through `rc.5`. Preserves `omni`, its authority boundaries and the published `v1.7.0` record.
- Local tasks, Host, rendering and package checks are reported separately. See the [release notes](docs/release-notes.md#english) and [Phase C](docs/stage-c-results.md#english).

### 1.7.0 — Domain specialties and code media (current release)

- Promotes `1.7.0-rc.1` to a regular release: the feature set is unchanged and the gate now covers the current DSH `0.2.2-rc.3`. The historical `v1.7.0-rc.1` pre-release tag is preserved, not rewritten.
- The gate becomes **`>=0.2.2-rc.1 <=0.2.2-rc.3`**; `0.2.2-rc.1`, `0.2.2-rc.2` and `0.2.2-rc.3` were each **installed in isolation** and each passed the full native integration (preset activation, 11 skills with both skill bodies verbatim, reasoning selection, adaptive switching, manual compaction, service isolation, independent-process resume), all returning `result: PASS` with `serviceLeaks: 0`.
- Gate checking no longer means "the tested version happens to fall inside the range": it now compares a **frozen census**, requiring the range to admit exactly these three versions while asserting `0.2.1-rc.5`, `0.2.2-alpha.3`, `0.2.2-rc.4`, `0.2.2` and `0.2.3-rc.1` are refused, so a wider range can never pass as verified support.
- The development dependency and lock move to `0.2.2-rc.3`; the supported Node floor stays `>=24.9.0`.
- Corrects one count that disagreed with reality: the real render suite is **23 tests**, all passing (the prose said 22 while `VERIFICATION.md` said 23). The measured run now decides.
- **Known limitation retained**: the original 40 cases still give 38 baseline passes versus 34 candidate passes with four pass-to-fail moves; overall non-regression and professional improvement are not claimed. Continuous real-task use followed by a promotion request is recorded separately as **user feedback**; it neither replaces nor overturns that gate.
- Integration still uses deterministic local mock inference and **called no real paid provider**; desktop-app UI, the Windows packaged updater, other platforms and 3D rendering remain unverified.

### 1.7.0-rc.1 — Domain specialties and code media (experimental pre-release)

- Ships as an experimental pre-release and **does not declare acceptance passed**: re-running the byte-identical original 40 cases on the same model gives 38 baseline passes and 34 candidate passes, with four cases moving from pass to fail (`research-02`, `review-02`, `recover-03`, `recover-04`). Review shows most differences come from closed values/types the prompts never specified, which is not proof that quality did not drop; the limitation stands until contracts are completed and re-frozen.
- Stable remains `v1.5.0`; this pre-release keeps the `omni` ID, reasoning-selection policy, permission boundaries and production dependency count unchanged.

- Changes the gate to the semver range **`>=0.2.2-rc.1 <=0.2.2-rc.2`**, accepting rc.1 (the official `latest` the desktop app ships) and rc.2 (the `next` pre-release). Both were installed in isolation and verified against native integration, 11-skill loading, reasoning selection, compaction transactions and service isolation; `0.2.1-rc.5` and `0.2.2-alpha.3` were verified as refused.
- Fixes the declared gate format: the Harness requires `engines.dsh` to be a **string** (a semver range) resolved with `includePrerelease`. Declaring a version array made installation fail with `Plugin manifest engines.dsh must be a string`; the verifier now judges by semver semantics instead of string equality.
- Fixes a hardcoded version in the integration report: the `dsh` field always said `0.2.2-rc.1`, so a run on another host version falsely claimed rc.1 acceptance. It now reads the version actually under test and records whether the test base came from an explicit path or the development dependency.
- Tightens evaluation accounting: the summarizer now requires all five cohort hashes (case set, persona policy, route, grader, driver); hash-less legacy receipts and receipts from another grader/driver revision are **excluded and counted separately** rather than mixed into one cohort. Category wins/losses are tallied only over comparable behavioural pairs, so a transport fault is never recorded as a model win or loss.
- Adds a regression from the fixture work: a nested `node --test` inherits `NODE_TEST_CONTEXT` and exits 0 without running tests, which once let `doctor --test` report `accepted: true` inside the repository suite. The variable is stripped in that self-check child and in the fixture test, with a deliberately failing case proving the trap is real.

- Adds ten on-demand domain skills inside the existing `omni` preset (engineering, game, security/network/RE, documents, fiction, research, personalization, assistant, molecular-biology data, business semantics) plus `omni-code-media`. Still one package, one display name and one preset ID; no concatenation of a hundred personas.
- Adds the capability index `capabilities/catalog.json`: references to the 100 source configurations and 23 capability entries, distinguishing verified / needs-dependency / method-only / uncovered. `doctor` separates installed from accepted; only `doctor --test` runs the package contract tests.
- Adds 11 native local operations (CSV/JSON validation and transformation, preliminary game arithmetic, explicit fictional canon continuity, FASTA statistics, entity-relation consistency, citation coverage, local indicator extraction, Markdown outlines, todo dependencies, UTC ICS drafts) using Node built-ins only, with no new production dependency. Writing needs an explicit `--allow-write` and never overwrites an existing file.
- Adds the code-media pipeline: scene source → static SVG → pinned resvg rasterization → FFmpeg GIF/MP4. No image or video generation models; authorized assets are reused when available, otherwise drawn from scratch in code; audio for video is asked first. Dependencies are prepared explicitly, never installed silently at activation or render time; a missing dependency is an explicit block rather than a format substitution.
- Adds traceable classification evidence and a bilingual report for the 100 presets: one primary category each, 100 total, honestly noting 60 engineering configurations, all 10 game configurations from one project, and gaps such as clinical, legal, accounting/quantitative finance and CAD.
- Adds domain engineering acceptance and twelve domain/cross-domain tasks. Their template retains `not-run`, while actual attempts are separated in the [execution review](docs/domain-run-results.md#english). Withdraws in-progress/post-hoc pass rates; automatic skill routing and professional improvement remain unproven.
- Preserves original interruptions/failures. Separately recovers the game prototype, fixes SQLite NULL primary keys and corrects the chart's ratio-threshold semantics. Adds artifact-only inspection and hash inventories without mixing recovery into first attempts or publishing a new stable release.
- Three later native probes without capability hints have artifact/method-selection evidence; engineering cancellation and its post-delivery usage error remain separate. The unchanged original40 ran before/after the guard; the revised cohort and historical results are retained separately.
- Adds one general guard for observed structured-recovery problems: preserve field types/shapes, distinguish file repair, simulation and real session restoration, and avoid guessing opaque enums. The targeted case passed, but four critical-regression signals remain after the full retest, so no release; see the [execution review](docs/domain-run-results.md#english).
- Verification: 263 repository tests, 64 capability contract tests, 22 real render tests (real resvg + FFmpeg, 0 skipped), and native integration confirming 11 skills and both runners load from the installed package. The original 40-case results and the "no proven model improvement" conclusion are unchanged.

### 1.6.0-dev.1 — Omni execution method (not a stable release)

- Adds the on-demand `omni-method` skill inside the same `dsh-omni-mode` package and `omni` preset, without another preset or third-party runtime dependency. Simple queries, mechanical edits and fully prescribed steps need not load it.
- Adapts reviewed mechanisms into outcome contracts, task-specific capability discovery, write-scoped evidence handoffs, evidence-led correction and recovery guidance. Adds bilingual usage and adoption/rejection mappings to six pinned source groups.
- Reasoning selection, adaptive retention and the original grilling text remain byte-for-byte unchanged. Native tests add exact paths/bodies for both skills and verify the trigger reaches model requests; package negatives remove each skill in turn and ensure external same-name decoys cannot repair the omission.
- A development version does not change preset identity or switch the local profile. Wiring/regression checks do not establish behavioral gains; old-persona results cannot be attributed to this method. Stable release and local migration remain gated by the original improvement acceptance.

### Unreleased — source research completed and evaluation accounting corrected

- Source research reaches the static threshold: **100** reviewed, structurally unique preset configurations from **63** projects (several presets in one repository count as configurations, never as extra projects), plus **106** reviewed independent native plugin projects. Evidence pins versions/commits, archive and per-file SHA-256, and verifiable native integration fragments. 505 packages were statically inspected and 175 enter public evidence; none was **installed, imported or executed**.
- Both overlap figures are published: the two chosen 100-item subsets do not intersect, yet **50** selected preset repositories also ship native plugin integration, so the groups are not claimed to be disjoint.
- Review merge order fixed: notes are merged by round rather than lexical filename order, so a later round can correct an earlier decision. Previously `reviews.presets-round7.json` was silently overridden by an older note that sorts later.
- Evaluation accounting corrected: the mixed `69/74` versus `71/74` totals are withdrawn. Arms are now counted separately within a matching case-set/persona/route cohort, keeping first-attempt failures, interruptions and step limits, never replacing them with retries. An offline summarizer and unit tests were added.
- Driver error handling fixed: provider failures, cancellation and a missing terminal event now retain completed tool calls and partial artifacts and are labelled incomplete instead of discarding the whole arm. Receipts now carry grader, driver, case, skill, baseline and route identity hashes for later confirmatory reruns.
- The result remains **improvement not established**: the original 40 cases show one paired win and one paired loss with a candidate critical regression, and the rubric revisions followed observed outcomes, so they are diagnostic only. The evaluation document also withdraws the earlier "ceiling effect only" explanation.

### Unreleased (earlier) — evidence-first principles and verification hardening

- Persona gains three principles: report missing evidence truthfully instead of guessing; ask on genuine ambiguity and wait; do not substitute write-check loops for completion.
- Tests grow from 31 to 48: skill provenance now compares the real path and full body, with an external same-name decoy negative case; capacity thresholds, cache TTL, cancellation and host-coexistence boundaries are covered.
- Package metadata fixed: the supported Node floor now matches the official `>=24.9.0`; a lock version mismatch is corrected; CI adds a 24.9 and 24 matrix.
- Adds static research over 100+100 sources with a bilingual report (status partial; plugin gap stated honestly).
- Adds a same-route real-model paired evaluation harness with 40 frozen tasks; the run does not establish an improvement, and the conclusion and limits are recorded rather than claimed as a gain.

### 1.5.0 — Grilling enabled by default

- The persona now grills before implementing whenever a task contains a design trade-off — architecture/stack selection, dependency replacement, data model, permission or security boundaries, destructive actions, scope and acceptance, cost trade-offs — or ambiguity that would change the implementation direction.
- Plain execution, fully specified requirements, mechanical edits, fact lookups and fixes of an identified defect stay direct, so daily work does not become multi-round questioning; you can skip at any time.
- Bilingual docs updated. The vendored skill text, its license, reasoning/retention policy, authorization boundaries and the compatibility gate are unchanged.

### 1.4.0 — Bundled grilling skill

- Bundle Matt Pocock's MIT-licensed `grilling` skill at a pinned upstream commit, retaining the English original, license, provenance and checksum information.
- Expose the package skill root to `omni` through official `skill-filesystem` and `tool-skill`, retaining existing skills without copying files into the user's home.
- Support natural-language requests to grill or stress-test a plan, decision or idea. Requests only to integrate/install the skill do not start an interview; ordinary explicit execution does not require grilling.
- Add bilingual usage guidance and third-party notices; retain existing reasoning/retention policies, authorization boundaries and the DSH 0.2.2-rc.1 gate. Directory discovery, native loading and TGZ consumption assertions remain subject to actual acceptance results, not proof of real-model behavior.

### 1.3.1 — Complete bilingual documentation

- Complete Chinese/English user docs, contribution/security/license explanations, Issue forms, workflow labels and release notes.
- Add checks for language coverage and local documentation links.
- Keep 1.3.0 runtime behavior, authorization boundaries and compatibility; do not rewrite historical tags.

### 1.3.0 — First public GitHub distribution

- Publish as `dsh-omni-mode`, retaining the `omni` preset ID and Chinese display name.
- Add MIT, upstream notices, docs and modification guidance; remove author-specific test-runtime paths.
- Add release checks, extracted-package consumer regression, CI and release workflows.
- Exclude credentials, local profiles, raw sessions and large logs; retain the 1.2 runtime behavior.
- GitHub/Release only; accidental npm publishing is disabled.

### 1.2.0 — Local compatibility hardening

- Add exact Harness gate, capacity-aware retention, isolation and native compaction/recovery.
- Protect persisted lifecycle relationships from idle pruning; verify with policy tests and real Host/mock inference.

### 1.1.0 — Local quality-first mode

- Add capability-aware reasoning initialization, larger retention settings and failure protection.

### 1.0.0 — Local preset

- Introduce cross-project planning, capability discovery, execution, verification and delivery rules.
