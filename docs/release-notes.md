# 全能模式 / Omni mode v1.8.2

<!-- dsh-release: ready v1.8.2 -->

[中文](#中文) · [English](#english)

## 中文

`v1.8.2` 是一次**兼容性更新**：功能、`omni` 预设 ID、20 个本地操作、32 个能力目录条目、权限边界与外发边界都与 `v1.8.0` 基线相同。唯一的目标是让这个预设正式支持 **DSH `0.3.0-rc.2`**。

### 本版变更

- **兼容门禁**：`engines.dsh` 显式列出 `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2`。保留精确枚举，不加入未测试的 `0.3.0-rc.2.1`、`0.3.0-rc.3` 或正式 `0.3.0`。
- **Node 运行时门槛**：与 DSH `0.3.0-rc.2` 对齐为 `^24.22.3 || >=26.13.1`。验证使用 Node `24.22.3`；仍停留在旧 Node 24.9–24.21 的用户可继续使用 `v1.8.1`。
- **实测 rc.2**：在真实 DSH `0.3.0-rc.2` Host 上完成完整预设集成——创建会话、独立进程续接、从安装包逐字加载 `grilling` / `omni-method` 与 10 个领域技能（合计 13 个 `SKILL.md`）、能力索引、本地运行器、自适应切换、手动压缩与服务隔离全部通过。推理使用仓库自带的本地确定性模拟适配器，**没有调用真实付费模型**。
- **契约证据**：Node `24.22.3` 下重新运行并生成 `capabilities/test-evidence.json`：287 项本地能力契约测试全部通过，47 个输入哈希与 `packageVersion: 1.8.2` 一致。
- **修复**：Windows 上能力 CLI 现在会在打开输入前用 `lstat` 明确拒绝符号链接并返回 `ELOOP`（此前 `O_NOFOLLOW` 在 Windows 对文件符号链接未生效，会跟随链接）；POSIX 的 `O_NOFOLLOW` 竞态防护保留。新增针对复合 Node 范围的单元测试。
- **开发依赖与 CI**：`@deepseek-ai/dsh` 开发依赖和 lock 升级到 `0.3.0-rc.2`；CI Node 矩阵改为 `24.22.3` 与 `24`。历史标签 `v1.7.0`、`v1.8.0`、`v1.8.1` 均未改写。

### 安装

需要 Node.js `^24.22.3 || >=26.13.1`，以及以下七个确切 DSH 版本之一：`0.2.2-rc.1`、`0.2.2-rc.2`、`0.2.2-rc.3`、`0.2.2-rc.4`、`0.2.2-rc.5`、`0.3.0-rc.1`、`0.3.0-rc.2`。推荐使用 `0.3.0-rc.2`。下载本页附件中的 TGZ 后通过 DSH 插件管理器添加；也可运行以下命令，并把 `web` 替换成你实际使用的 profile：

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.2
```

重启 DSH 引擎后新建对话，选择「全能模式」。旧本地包若也声明 `omni`，请先通过插件管理器移除。通过 GitHub 分发，不发布到 npm。

### 验证范围

- 本机（Windows + Node `24.22.3`）对 DSH `0.3.0-rc.2` 实际运行并通过：精确兼容门禁与包清单校验、文档一致性检查、真实 Host 完整预设集成（创建与跨进程续接，模拟推理）、287 项本地能力契约测试并重新生成证据。
- 真实供应商模型、外部付费服务、长期负载、所有第三方插件组合不在本次验证范围；工程集成通过不等于真实模型效果已被证明。功能基线 `v1.8.0` 的 614 项默认环境测试记录、完整渲染测试与行为证据见[验证分层](verification.md)与[增强证据](enhancement-evidence.md)。
- 全量仓库测试、打包与解包消费检查由 GitHub Ubuntu/Node 24 CI 和发布工作流在发布前执行。

[使用说明](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.2/docs/README.md#中文) · [能力清单](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.2/capabilities/README.md) · [校验和与发行包](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.2)

## English

`v1.8.2` is a **compatibility update**. Features, the `omni` preset ID, the 20 local operations, 32 capability catalog entries, authority boundaries and external-sending boundaries are unchanged from the `v1.8.0` baseline. Its sole goal is to make the preset officially support **DSH `0.3.0-rc.2`**.

### What changed

- **Compatibility gate**: `engines.dsh` now explicitly enumerates `0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.4 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2`. The exact enumeration is preserved; untested `0.3.0-rc.2.1`, `0.3.0-rc.3` and stable `0.3.0` remain excluded.
- **Node runtime floor**: aligned with DSH `0.3.0-rc.2` as `^24.22.3 || >=26.13.1`. Verification used Node `24.22.3`; users still on older Node 24.9–24.21 can remain on `v1.8.1`.
- **Tested on rc.2**: the full preset integration passed against the real DSH `0.3.0-rc.2` Host — session creation, independent-process resume, verbatim loading of `grilling`, `omni-method` and ten domain skills from the installed package (thirteen `SKILL.md` files in total), capability index, local runners, adaptive switching, manual compaction and service isolation. Inference used the repository's deterministic local mock adapter; **no paid real model was called**.
- **Contract evidence**: `capabilities/test-evidence.json` was regenerated on Node `24.22.3`: all 287 local capability contract tests passed, with 47 input hashes and `packageVersion: 1.8.2`.
- **Fix**: the Windows capability CLI now rejects a symlink input explicitly with `lstat` and returns `ELOOP` before opening (on Windows `O_NOFOLLOW` did not prevent opening a file symlink). The POSIX `O_NOFOLLOW` race guard is retained. Added unit coverage for compound Node ranges.
- **Dev dependency and CI**: `@deepseek-ai/dsh` and the lock move to `0.3.0-rc.2`; the CI Node matrix is now `24.22.3` and `24`. Historical tags `v1.7.0`, `v1.8.0` and `v1.8.1` are not rewritten.

### Install

Requires Node.js `^24.22.3 || >=26.13.1` and one of seven exact DSH versions: `0.2.2-rc.1`, `0.2.2-rc.2`, `0.2.2-rc.3`, `0.2.2-rc.4`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`. `0.3.0-rc.2` is recommended. Download the TGZ from this release and add it in the DSH plugin manager, or run the command below with your actual profile in place of `web`:

```sh
dsh plugin --profile web add github:lxy0714/dsh-omni-mode#v1.8.2
```

Restart the DSH engine, create a conversation and select `全能模式`. If a legacy local bundle also declares `omni`, remove it through the plugin manager first. Distributed through GitHub, not npm.

### Verification scope

- On this machine (Windows + Node `24.22.3`) the following actually ran and passed for DSH `0.3.0-rc.2`: the exact compatibility gate and package-manifest checks, documentation consistency checks, full preset integration in the real Host (creation and cross-process resume with mock inference), and all 287 local capability contract tests with regenerated evidence.
- Real-provider models, external paid services, long-running load and all third-party plugin combinations are outside this run; engineering integration does not establish real-model quality. See [verification layers](verification.md) and [enhancement evidence](enhancement-evidence.md) for the `v1.8.0` baseline record (614 default-environment repository tests and the full rendering/behavior evidence).
- The complete repository suite, packaging and unpacked-consumer checks are run by the GitHub Ubuntu/Node 24 CI and the release workflow before publication.

[Documentation](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.2/docs/README.md#english) · [Capability guide](https://github.com/lxy0714/dsh-omni-mode/blob/v1.8.2/capabilities/README.md) · [Archive and checksum](https://github.com/lxy0714/dsh-omni-mode/releases/tag/v1.8.2)
