import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

// Never inherit real user/shared/bundled skill roots in a test child.
export function isolatedTestEnv(directory, inherited = process.env) {
  return { ...inherited,
    DSH_HOME: path.join(directory, 'home'),
    DSH_AGENTS_HOME: path.join(directory, 'agents'),
    DSH_BUNDLED_SKILL_DIR: path.join(directory, 'bundled'),
  };
}

// spawnSync/execFileSync already propagate failures. Keep this explicit check
// shared by worker consumers so signals, timeouts and bad reports stay fatal.
export function processReport(child, label, validate) {
  if (child.error || child.status !== 0 || child.signal) {
    throw new Error(`${label} worker failed: status=${child.status}, signal=${child.signal}, error=${child.error?.code ?? 'none'}`);
  }
  let report;
  try { report = JSON.parse(child.stdout); }
  catch { throw new Error(`${label} worker returned an invalid JSON report`); }
  if (!report || typeof report !== 'object' || Array.isArray(report) || !validate(report)) {
    throw new Error(`${label} worker returned an invalid report shape`);
  }
  return report;
}

// Match the native filesystem provider: remove the opening/closing YAML lines
// without normalizing body whitespace, then apply its final String.trim().
export function skillBody(raw) {
  const lines = raw.split('\n');
  if (lines[0].replace(/\r$/, '') !== '---') throw new Error('Skill is missing frontmatter');
  const end = lines.findIndex((line, index) => index > 0 && line.replace(/\r$/, '') === '---');
  if (end < 0) throw new Error('Skill frontmatter is unterminated');
  return lines.slice(end + 1).join('\n').trim();
}

export function verifyLockMetadata(manifest, lock) {
  const root = lock.packages?.[''];
  if (lock.version !== manifest.version || root?.version !== manifest.version) {
    throw new Error('Lock root versions must match the package manifest');
  }
  if (root.engines?.node !== manifest.engines.node || root.engines?.dsh !== manifest.engines.dsh) {
    throw new Error('Lock root engines must match the package manifest');
  }
  // Check this known non-aliased dependency only; npm aliases and other
  // registry tarball naming conventions need not follow this basename.
  const sdk = lock.packages?.['node_modules/@agentclientprotocol/sdk'];
  if (!sdk || path.basename(new URL(sdk.resolved).pathname) !== `sdk-${sdk.version}.tgz`) {
    throw new Error('ACP SDK lock version must match its resolved tarball');
  }
}

export function verifyNodeGate(declared, official, semver, current = process.versions.node) {
  if (!semver || typeof semver.satisfies !== 'function' || typeof semver.subset !== 'function') {
    throw new Error('verifyNodeGate requires the semver module resolved by the tested Harness');
  }
  const options = { includePrerelease: true };
  if (typeof declared !== 'string' || !semver.validRange(declared, options)) throw new Error('Package engines.node must be a valid semver range');
  if (typeof official !== 'string' || !semver.validRange(official, options)) throw new Error('Official DSH engines.node must be a valid semver range');
  if (!semver.valid(current)) throw new Error('Unsupported current Node version format');
  if (!semver.satisfies(current, declared, options)) throw new Error('Current Node does not satisfy the package Node requirement');
  if (!semver.satisfies(current, official, options)) throw new Error('Current Node does not satisfy the official DSH CLI requirement');
  // A wider public range could let npm install the plugin on a Node version
  // that the tested Harness itself refuses. Keep the declared range a subset
  // of the official one; both sides may be compound ranges (e.g. LTS || newer).
  if (!semver.subset(declared, official, options)) throw new Error('Public Node range allows versions outside the official DSH CLI requirement');
  return declared;
}

// Reuse the semver the tested Harness resolves, without adding a dependency.
// DSH keeps it beside app-boot rather than as a direct dependency of the CLI.
export function runtimeSemver() {
  const host = testRuntimeRequire();
  const hostRoot = path.dirname(host.resolve('@deepseek-ai/dsh/package.json'));
  try { return createRequire(path.join(hostRoot, '@deepseek-ai/dsh-app-boot/package.json'))('semver'); }
  catch { return host('semver'); }
}

export function testRuntimeRequire() {
  if (process.env.DSH_TEST_BASE) {
    const base = path.resolve(process.env.DSH_TEST_BASE);
    if (!fs.existsSync(base)) throw new Error('DSH_TEST_BASE must point to an existing package.json');
    return createRequire(base);
  }
  const local = createRequire(new URL('../package.json', import.meta.url));
  try {
    return createRequire(local.resolve('@deepseek-ai/dsh/package.json'));
  } catch {
    throw new Error('Install development dependencies with npm ci, or set DSH_TEST_BASE to an existing Harness installation package.json.');
  }
}

export function linkRuntimePackages(requireRuntime, directory) {
  const names = new Set([
    ...Object.keys(requireRuntime('@deepseek-ai/dsh/package.json').dependencies ?? {}),
    ...Object.keys(requireRuntime('@deepseek-ai/dsh-base/package.json').dependencies ?? {}),
    '@deepseek-ai/dsh-base', '@deepseek-ai/dsh-cordis-host-runner',
    '@deepseek-ai/dsh-tool-cordis', '@deepseek-ai/dsh-agent-preset-registry',
    '@deepseek-ai/dsh-client-connection', '@deepseek-ai/dsh-workspace', '@deepseek-ai/dsh-schedule',
  ]);
  const scope = path.join(directory, 'node_modules', '@deepseek-ai');
  fs.mkdirSync(scope, { recursive: true });
  for (const name of names) {
    if (!name.startsWith('@deepseek-ai/')) continue;
    let manifest;
    try { manifest = requireRuntime.resolve(`${name}/package.json`); }
    catch { continue; } // Unused platform-specific packages need not be installed.
    fs.symlinkSync(path.dirname(manifest), path.join(scope, name.split('/')[1]), process.platform === 'win32' ? 'junction' : 'dir');
  }
}
