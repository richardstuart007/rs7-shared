'use server'

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs'
import { resolve, join, dirname, delimiter, basename } from 'path'
import { execFile, execFileSync } from 'child_process'
import { promisify } from 'util'
import {
  OwnerSyncVersions_npmRegistryFetchTimeoutMs,
  OwnerSyncVersions_projects,
} from '../constants'
import { isAheadOfLatest } from './OwnerSyncVersions_semver'
import { write_logging } from '../tables/tableGeneric/write_logging'

const PROJECTS_DIR = resolve(process.cwd(), '..')
const TARGETS_FILE = resolve(process.cwd(), 'src', 'UI', 'sync-targets.json')

export type ProjectListWarnings = {
  unlisted: string[]
  missing: string[]
  projectsDir: string
}

export type GitStatus = {
  changedFiles: string[]
  unpushed: number | null
  error: string | null
}

export type ReinstallNeeded = {
  selfProject: string
  mismatches: Record<string, string[]>
}

export type ReinstallLaunchResult = {
  ok: boolean
  message: string
}

export type SyncResult = {
  project: string
  changes: string[]
  npmrc: string
}

export type VersionMatrix = Record<string, Record<string, string | null>>

export type VersionsResult = {
  matrix: VersionMatrix
  parseErrors: string[]
}

export type SyncTargets = {
  deps: Record<string, string>
  overrides: Record<string, string>
}

export type SectionMatrix = Record<string, Record<string, string | null>>

//----------------------------------------------------------------------------------
//  discoverProjects — the projects in OwnerSyncVersions_projects (constants.ts) whose
//  folder under PROJECTS_DIR has a package.json, in the constant's order (= column order)
//
//  Returns:
//    each project's directory name, absolute path, and its reinstall/sync flags
//----------------------------------------------------------------------------------
function discoverProjects(): { name: string; absPath: string; reinstall: boolean; sync: boolean }[] {
  const result = OwnerSyncVersions_projects
    .filter(p => existsSync(join(PROJECTS_DIR, p.name, 'package.json')))
    .map(p => ({ name: p.name, absPath: join(PROJECTS_DIR, p.name), reinstall: p.reinstall, sync: p.sync }))
  return result
}

//----------------------------------------------------------------------------------
//  action_readProjectListWarnings — compares OwnerSyncVersions_projects with what is
//  actually on disk, so a new or removed project is never silently ignored
//
//  Returns:
//    unlisted — folders under PROJECTS_DIR with a package.json that are not in the list
//    missing  — listed names with no package.json folder under PROJECTS_DIR
//    projectsDir — the folder that was scanned (PROJECTS_DIR), for the warning text
//----------------------------------------------------------------------------------
export async function action_readProjectListWarnings(): Promise<ProjectListWarnings> {
  const listed = new Set(OwnerSyncVersions_projects.map(p => p.name))
  const onDisk = readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter(e => e.isDirectory() && existsSync(join(PROJECTS_DIR, e.name, 'package.json')))
    .map(e => e.name)
  const onDiskSet = new Set(onDisk)
  const unlisted = onDisk.filter(name => !listed.has(name)).sort()
  const missing = OwnerSyncVersions_projects.map(p => p.name).filter(name => !onDiskSet.has(name))
  const result: ProjectListWarnings = { unlisted, missing, projectsDir: PROJECTS_DIR }
  return result
}

//----------------------------------------------------------------------------------
//  action_openProjectInVsCode — opens one project in a NEW VS Code window
//  (`Code.exe -n "<folder>"`), started by Windows (WMI) rather than by this dev server, so
//  the window gets a clean environment like the taskbar's New Window. The user then opens
//  Claude there and types #reinstall.
//
//  Params:
//    name — project folder name; must be in OwnerSyncVersions_projects, have a
//           package.json folder under PROJECTS_DIR, and not be this app's own folder
//           (its window is already open). Any reinstall flag (agreed 2026-12-07: the
//           native apps need the button too)
//
//  Returns:
//    ok      — whether Windows started VS Code
//    message — what happened, for display in the tab
//----------------------------------------------------------------------------------
export async function action_openProjectInVsCode(name: string): Promise<ReinstallLaunchResult> {
  const functionName = 'action_openProjectInVsCode'
  //
  //  Only a listed project that exists on disk, other than this app itself — its path goes
  //  onto a command line, so it must never be anything other than one of these known folders
  //
  const selfProject = basename(process.cwd())
  const project = discoverProjects().find(p => p.name === name && p.name !== selfProject)
  if (!project) {
    const refused: ReinstallLaunchResult = { ok: false, message: `${name} is not a project that can be opened from here` }
    return refused
  }
  try {
    const codeExe = findVsCodeExe()
    await startViaWindows(`"${codeExe}" -n "${project.absPath}"`)
    const opened: ReinstallLaunchResult = {
      ok: true,
      message: `Opened ${project.name} in a new VS Code window — open Claude there and type #reinstall`,
    }
    return opened
  } catch (error) {
    const message = 'Could not open the project in VS Code: ' + (error as Error).message
    await write_logging({ lg_functionname: functionName, lg_caller: functionName, lg_msg: message, lg_severity: 'E' })
    const failed: ReinstallLaunchResult = { ok: false, message }
    return failed
  }
}

//----------------------------------------------------------------------------------
//  findVsCodeExe — finds Code.exe from the `code` command on PATH, at click time, so no
//  install path is hardcoded (the shim is <install>\bin\code.cmd; the exe is
//  <install>\Code.exe)
//
//  Returns:
//    the absolute path to Code.exe; throws if `code` isn't on PATH or Code.exe isn't
//    next to its bin folder
//----------------------------------------------------------------------------------
function findVsCodeExe(): string {
  const pathDirs = (process.env.PATH ?? '').split(delimiter).filter(dir => dir !== '')
  const binDir = pathDirs.find(dir => existsSync(join(dir, 'code.cmd')))
  if (!binDir) throw new Error('the VS Code `code` command was not found on PATH')
  const codeExe = join(dirname(binDir), 'Code.exe')
  if (!existsSync(codeExe)) throw new Error(`Code.exe not found at ${codeExe}`)
  return codeExe
}

//----------------------------------------------------------------------------------
//  startViaWindows — starts a command line through WMI (Win32_Process.Create), so the
//  new process's parent is Windows, not this dev server. Unlike a child process (which
//  inherits this server's NODE_ENV=development — breaks `next build` — and
//  __NEXT_PROCESSED_ENV — makes a project skip its own .env), it gets a clean
//  environment. Tested 2026-12-07: started from a shell with both variables set, the new
//  VS Code window's terminal had neither. Does not wait for the started program.
//
//  Params:
//    commandLine — the full command line, with paths already double-quoted
//
//  Returns:
//    resolves once Windows has started the process; rejects if PowerShell fails or WMI's
//    ReturnValue isn't 0
//----------------------------------------------------------------------------------
async function startViaWindows(commandLine: string): Promise<void> {
  //
  //  Single-quoted PowerShell string: double quotes inside are literal; a single quote
  //  is escaped by doubling it
  //
  const psCommandLine = commandLine.replace(/'/g, "''")
  const script =
    `$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = '${psCommandLine}' }; ` +
    `$r.ReturnValue`
  const execFileAsync = promisify(execFile)
  const { stdout } = await execFileAsync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script])
  const returnValue = stdout.trim()
  if (returnValue !== '0') throw new Error(`Windows could not start VS Code (WMI ReturnValue ${returnValue})`)
}

//----------------------------------------------------------------------------------
//  action_readReinstallNeeded — per project, the declared packages whose installed
//  version doesn't exactly match package.json (user decision 2026-12-07: exact match
//  only — every ^/~ spec is in the reinstall: false native apps, which show no colour)
//
//  Returns:
//    selfProject — this app's own folder name (rs7-shared), shown as a badge, not a button
//    mismatches  — [project] -> 'pkg: declared → installed' lines; empty = up to date.
//                  Checks dependencies/devDependencies/peerDependencies (not overrides
//                  or lockfile-only transitive deps). A `github:`/other URL spec is compared
//                  with that package's committed version when its repo is under PROJECTS_DIR,
//                  otherwise skipped.
//----------------------------------------------------------------------------------
export async function action_readReinstallNeeded(): Promise<ReinstallNeeded> {
  const projects = discoverProjects()
  const mismatches: Record<string, string[]> = {}
  const localVersionCache: Record<string, string | null> = {}
  for (const { name, absPath } of projects) {
    const lines: string[] = []
    const declared = readDeclaredDeps(join(absPath, 'package.json'))
    for (const [pkg, spec] of Object.entries(declared)) {
      let expected = spec
      if (spec.includes(':')) {
        //
        //  URL spec (github:...) — what it resolves to is the package's committed version
        //
        if (!(pkg in localVersionCache)) {
          const local = await action_readLocalPackageVersions([pkg])
          localVersionCache[pkg] = local[pkg] ?? null
        }
        const committed = localVersionCache[pkg]
        if (committed === null) continue
        expected = committed
      }
      const installedVersion = readInstalledVersion(absPath, pkg)
      if (installedVersion === null) lines.push(`${pkg}: ${expected} → not installed`)
      else if (installedVersion !== expected) lines.push(`${pkg}: ${expected} → ${installedVersion}`)
    }
    mismatches[name] = lines
  }
  const selfProject = basename(process.cwd())
  const result: ReinstallNeeded = { selfProject, mismatches }
  return result
}

//----------------------------------------------------------------------------------
//  action_readGitStatus — per project, what is not yet committed or pushed. Read-only
//  and local: no `git fetch`, so commits on GitHub not yet pulled are not shown.
//
//  Returns:
//    [project] -> changedFiles — `git status --porcelain` lines (uncommitted changes)
//                 unpushed     — local commits not on the upstream branch, or null when
//                                the branch has no upstream
//                 error        — git's error message if status failed (e.g. not a repo)
//----------------------------------------------------------------------------------
export async function action_readGitStatus(): Promise<Record<string, GitStatus>> {
  const projects = discoverProjects()
  const result: Record<string, GitStatus> = {}
  for (const { name, absPath } of projects) {
    try {
      const statusOutput = execFileSync('git', ['-C', absPath, 'status', '--porcelain'], { encoding: 'utf-8' })
      const changedFiles = statusOutput.split('\n').map(line => line.trimEnd()).filter(line => line !== '')
      //
      //  @{u} fails when the branch has no upstream — reported as unpushed: null
      //
      let unpushed: number | null = null
      try {
        const countOutput = execFileSync('git', ['-C', absPath, 'rev-list', '--count', '@{u}..HEAD'], {
          encoding: 'utf-8',
          stdio: ['ignore', 'pipe', 'ignore'],
        })
        unpushed = parseInt(countOutput.trim(), 10)
      } catch { /* no upstream */ }
      result[name] = { changedFiles, unpushed, error: null }
    } catch (error) {
      result[name] = { changedFiles: [], unpushed: null, error: (error as Error).message }
    }
  }
  return result
}

//----------------------------------------------------------------------------------
//  readDeclaredDeps — dependencies + devDependencies + peerDependencies of one project
//  (not overrides — unlike readPkgFlat)
//
//  Params:
//    pkgPath — absolute path to a package.json
//
//  Returns:
//    the merged {package: versionSpec} map; empty if the file is missing/invalid
//----------------------------------------------------------------------------------
function readDeclaredDeps(pkgPath: string): Record<string, string> {
  try {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
    const declared: Record<string, string> = {
      ...(pkg.peerDependencies ?? {}),
      ...(pkg.devDependencies ?? {}),
      ...(pkg.dependencies ?? {}),
    }
    return declared
  } catch {
    const empty: Record<string, string> = {}
    return empty
  }
}

//----------------------------------------------------------------------------------
//  readInstalledVersion — the version of one package in a project's node_modules
//
//  Params:
//    absPath — the project's folder
//    pkg     — package name
//
//  Returns:
//    the installed version, or null if not installed / unreadable
//----------------------------------------------------------------------------------
function readInstalledVersion(absPath: string, pkg: string): string | null {
  try {
    const data = JSON.parse(readFileSync(join(absPath, 'node_modules', pkg, 'package.json'), 'utf-8')) as { version?: string }
    const version = data.version ?? null
    return version
  } catch {
    return null
  }
}

//----------------------------------------------------------------------------------
//  readPkgFlat — merge dependencies + devDependencies + peerDependencies into one map
//
//  Params:
//    pkgPath — absolute path to a package.json
//
//  Returns:
//    the merged {package: versionSpec} map, or null if the file is missing/invalid
//----------------------------------------------------------------------------------
function readPkgFlat(pkgPath: string): Record<string, string> | null {
  if (!existsSync(pkgPath)) return null
  try {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
    return {
      ...(pkg.dependencies ?? {}),
      ...(pkg.devDependencies ?? {}),
      ...(pkg.peerDependencies ?? {}),
      ...(pkg.overrides ?? {}),
    }
  } catch {
    return null
  }
}

//----------------------------------------------------------------------------------
//  collectPackages — union of all package names across all projects, sorted
//
//  Params:
//    projects — projects to scan (each project's absPath)
//
//  Returns:
//    every distinct package name referenced by any project, alphabetically sorted
//----------------------------------------------------------------------------------
function collectPackages(projects: { absPath: string }[]): string[] {
  const all = new Set<string>()
  for (const { absPath } of projects) {
    const flat = readPkgFlat(join(absPath, 'package.json'))
    if (flat) Object.keys(flat).forEach(k => all.add(k))
  }
  return [...all].sort()
}

//----------------------------------------------------------------------------------
//  action_readVersions — matrix of every package version per project
//
//  Returns:
//    matrix       — [project][package] -> version spec from package.json, or null
//    parseErrors  — project names whose package.json failed to parse
//----------------------------------------------------------------------------------
export async function action_readVersions(): Promise<VersionsResult> {
  const projects = discoverProjects()
  const packages = collectPackages(projects)
  const matrix: VersionMatrix = {}
  const parseErrors: string[] = []
  for (const { name, absPath } of projects) {
    const flat = readPkgFlat(join(absPath, 'package.json'))
    if (flat === null) {
      parseErrors.push(name)
      const row: Record<string, string | null> = {}
      for (const pkg of packages) row[pkg] = null
      matrix[name] = row
      continue
    }
    const row: Record<string, string | null> = {}
    for (const pkg of packages) {
      row[pkg] = flat[pkg] ?? null
    }
    matrix[name] = row
  }
  return { matrix, parseErrors }
}

//----------------------------------------------------------------------------------
//  action_readSections — per-project, per-package: which section(s) the package lives in
//
//  Returns:
//    matrix — [project][package] -> a code string combining 'd'/'v'/'p'/'o' for
//    dependencies/devDependencies/peerDependencies/overrides, or null if absent
//----------------------------------------------------------------------------------
export async function action_readSections(): Promise<SectionMatrix> {
  const projects = discoverProjects()
  const packages = collectPackages(projects)
  const sectionCodes: { key: 'dependencies' | 'devDependencies' | 'peerDependencies' | 'overrides'; code: string }[] = [
    { key: 'dependencies', code: 'd' },
    { key: 'devDependencies', code: 'v' },
    { key: 'peerDependencies', code: 'p' },
    { key: 'overrides', code: 'o' },
  ]
  const matrix: SectionMatrix = {}
  for (const { name, absPath } of projects) {
    const pkgPath = join(absPath, 'package.json')
    if (!existsSync(pkgPath)) continue
    let pkg: Record<string, Record<string, string> | undefined>
    try {
      pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
    } catch {
      const row: Record<string, string | null> = {}
      for (const pkgName of packages) row[pkgName] = null
      matrix[name] = row
      continue
    }
    const row: Record<string, string | null> = {}
    for (const pkgName of packages) {
      let code = ''
      for (const { key, code: letter } of sectionCodes) {
        if (pkg[key]?.[pkgName] != null) code += letter
      }
      row[pkgName] = code !== '' ? code : null
    }
    matrix[name] = row
  }
  return matrix
}

//----------------------------------------------------------------------------------
//  action_readInstalledVersions — read actual installed version from each project's node_modules
//
//  Returns:
//    matrix — [project][package] -> the version actually installed, or null
//----------------------------------------------------------------------------------
export async function action_readInstalledVersions(): Promise<VersionMatrix> {
  const projects = discoverProjects()
  const packages = collectPackages(projects)
  const matrix: VersionMatrix = {}
  for (const { name, absPath } of projects) {
    const row: Record<string, string | null> = {}
    for (const pkg of packages) {
      const installedPkgJson = join(absPath, 'node_modules', pkg, 'package.json')
      if (!existsSync(installedPkgJson)) {
        row[pkg] = null
        continue
      }
      try {
        const data = JSON.parse(readFileSync(installedPkgJson, 'utf-8')) as { version?: string }
        row[pkg] = data.version ?? null
      } catch {
        row[pkg] = null
      }
    }
    matrix[name] = row
  }
  return matrix
}

//----------------------------------------------------------------------------------
//  action_fetchLatestVersions — query npm registry for latest version of each package
//
//  Params:
//    packages — package names to look up
//
//  Returns:
//    a {package: latestVersion} map; a package whose lookup failed maps to '?'
//----------------------------------------------------------------------------------
export async function action_fetchLatestVersions(packages: string[]): Promise<Record<string, string>> {
  const entries = await Promise.all(
    packages.map(async pkg => {
      try {
        const encoded = pkg.startsWith('@') ? pkg.replace('/', '%2F') : pkg
        const res = await fetch(`https://registry.npmjs.org/${encoded}/latest`, {
          next: { revalidate: 0 },
          signal: AbortSignal.timeout(OwnerSyncVersions_npmRegistryFetchTimeoutMs),
        })
        const data = await res.json() as { version: string }
        return [pkg, data.version] as const
      } catch {
        return [pkg, '?'] as const
      }
    })
  )
  const result = Object.fromEntries(entries)
  return result
}

//----------------------------------------------------------------------------------
//  bumpDownPatch — subtract 1 from the patch segment of a semver string
//
//  Params:
//    version — a semver string, e.g. '1.2.3'
//
//  Returns:
//    version with its patch segment decremented by 1, or unchanged if the patch is
//    already 0 or the string doesn't have 3 dot-separated segments
//----------------------------------------------------------------------------------
function bumpDownPatch(version: string): string {
  const parts = version.split('.')
  if (parts.length < 3) return version
  const patch = parseInt(parts[2], 10)
  if (isNaN(patch) || patch === 0) return version
  return `${parts[0]}.${parts[1]}.${patch - 1}`
}

//----------------------------------------------------------------------------------
//  action_readLocalPackageVersions — version for GitHub-referenced packages, taken
//  from the package's own committed package.json (git show HEAD:package.json)
//
//  Params:
//    packages — package names to look up (matched against PROJECTS_DIR/<pkg>)
//
//  Returns:
//    a {package: version} map — the version on the current commit, i.e. what a
//    `github:` consumer install actually resolves to. Falls back to the working-copy
//    package.json version if the git call fails (git missing / not a repo). Only
//    includes packages whose local repo was found.
//----------------------------------------------------------------------------------
export async function action_readLocalPackageVersions(packages: string[]): Promise<Record<string, string>> {
  const result: Record<string, string> = {}
  for (const pkg of packages) {
    const pkgDir = join(PROJECTS_DIR, pkg)
    const localPkgPath = join(pkgDir, 'package.json')
    if (!existsSync(localPkgPath)) continue
    //
    //  Prefer the committed package.json — that's what a `github:` ref resolves to,
    //  not the working copy (normally one release bump ahead before it's pushed)
    //
    try {
      const committed = execFileSync('git', ['-C', pkgDir, 'show', 'HEAD:package.json'], { encoding: 'utf-8' })
      const data = JSON.parse(committed) as { version?: string }
      if (data.version) {
        result[pkg] = data.version
        continue
      }
    } catch { /* git unavailable or not a repo — fall through to the working copy */ }
    try {
      const data = JSON.parse(readFileSync(localPkgPath, 'utf-8')) as { version?: string }
      if (data.version) result[pkg] = data.version
    } catch { /* skip */ }
  }
  return result
}

//----------------------------------------------------------------------------------
//  action_readProjectVersions — read each project's own version from its package.json
//
//  Returns:
//    a {project: version} map (bumped down one patch — see bumpDownPatch)
//----------------------------------------------------------------------------------
export async function action_readProjectVersions(): Promise<Record<string, string>> {
  const projects = discoverProjects()
  const result: Record<string, string> = {}
  for (const { name, absPath } of projects) {
    const pkgPath = join(absPath, 'package.json')
    if (!existsSync(pkgPath)) continue
    try {
      const data = JSON.parse(readFileSync(pkgPath, 'utf-8')) as { version?: string }
      if (data.version) result[name] = bumpDownPatch(data.version)
    } catch { /* skip */ }
  }
  return result
}

//----------------------------------------------------------------------------------
//  action_readTargets — read saved targets from sync-targets.json (with migration from old flat format)
//
//  Returns:
//    the current {deps, overrides} target maps (empty maps if the file is
//    missing/invalid)
//----------------------------------------------------------------------------------
export async function action_readTargets(): Promise<SyncTargets> {
  try {
    const raw = JSON.parse(readFileSync(TARGETS_FILE, 'utf-8')) as Record<string, unknown>
    if ('deps' in raw || 'overrides' in raw) {
      return { deps: (raw.deps ?? {}) as Record<string, string>, overrides: (raw.overrides ?? {}) as Record<string, string> }
    }
    //
    //  migrate old flat format — treat everything as overrides
    //
    return { deps: {}, overrides: raw as Record<string, string> }
  } catch {
    return { deps: {}, overrides: {} }
  }
}

//----------------------------------------------------------------------------------
//  action_saveTarget — save or update a target version for a package in the given section
//
//  Params:
//    pkg     — package name
//    version — the target version to pin
//    kind    — which target section to write into ('deps' or 'overrides')
//----------------------------------------------------------------------------------
export async function action_saveTarget(pkg: string, version: string, kind: 'deps' | 'overrides'): Promise<void> {
  const targets = await action_readTargets()
  targets[kind][pkg] = version
  writeFileSync(TARGETS_FILE, JSON.stringify(targets, null, 2) + '\n', 'utf-8')
}

//----------------------------------------------------------------------------------
//  action_deleteTarget — remove a target version for a package from the given section
//
//  Params:
//    pkg  — package name
//    kind — which target section to remove from ('deps' or 'overrides')
//----------------------------------------------------------------------------------
export async function action_deleteTarget(pkg: string, kind: 'deps' | 'overrides'): Promise<void> {
  const targets = await action_readTargets()
  delete targets[kind][pkg]
  writeFileSync(TARGETS_FILE, JSON.stringify(targets, null, 2) + '\n', 'utf-8')
}

//----------------------------------------------------------------------------------
//  action_syncVersions — update each project's packages to target or npm latest
//  (never downgrading to npm latest: a project already ahead of it is skipped in Phase 1;
//  only an explicit Dep/Override target can move a version backwards). Projects with
//  sync: false in OwnerSyncVersions_projects are skipped entirely.
//
//  Params:
//    packageName — optional; when set, only this one package is synced across all
//                  projects. Phase 1/2a/2b are limited to it, and the stale-override
//                  cleanup only considers this package — every other package's
//                  overrides are left untouched.
//
//  Returns:
//    one SyncResult per project — the human-readable list of changes made and the
//    resulting .npmrc status ('already set' / 'created' / 'updated')
//----------------------------------------------------------------------------------
export async function action_syncVersions(packageName?: string): Promise<SyncResult[]> {
  const projects = discoverProjects()
  const packages = collectPackages(projects)
  const latest = await action_fetchLatestVersions(packages)
  const targets: SyncTargets = await action_readTargets()
  const results: SyncResult[] = []

  for (const { name, absPath, sync } of projects) {
    //
    //  sync: false in OwnerSyncVersions_projects (the Expo native apps) — never rewrite
    //  that project's package.json or .npmrc
    //
    if (!sync) continue
    const pkgPath = join(absPath, 'package.json')
    let pkg: Record<string, Record<string, string> | undefined> & { overrides?: Record<string, string> }
    try {
      pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
    } catch {
      results.push({ project: name, changes: ['package.json has invalid JSON — skipped'], npmrc: '' })
      continue
    }

    const allChanges: string[] = []

    //
    //  Phase 1 — update deps/devDeps/peerDeps to npm latest (overrides handles the actual pin)
    //
    for (const section of ['dependencies', 'devDependencies', 'peerDependencies'] as const) {
      const sec = pkg[section]
      if (!sec) continue
      for (const [dep, cur] of Object.entries(sec)) {
        if (packageName && dep !== packageName) continue
        if (cur.includes(':')) continue  // skip GitHub/git/file URL references
        const latestVer = latest[dep]
        //
        //  Never downgrade to npm latest — a project ahead of it (e.g. on a beta line not yet
        //  tagged latest) is left alone here; only an explicit Dep/Override target (Phase 2)
        //  may move it backwards
        //
        if (latestVer && latestVer !== '?' && isAheadOfLatest(cur, latestVer)) continue
        if (latestVer && latestVer !== '?' && cur !== latestVer) {
          sec[dep] = latestVer
          allChanges.push(`${dep}: ${cur} → ${latestVer}`)
        }
      }
    }

    //
    //  Phase 2a — dep targets: pin directly in whichever dep section the package lives in
    //
    for (const [dep, targetVer] of Object.entries(targets.deps)) {
      if (packageName && dep !== packageName) continue
      const directSection = (['dependencies', 'devDependencies', 'peerDependencies'] as const)
        .find(s => pkg[s]?.[dep] != null)
      if (!directSection) continue
      if (pkg[directSection]![dep] !== targetVer) {
        pkg[directSection]![dep] = targetVer
        allChanges.push(`${dep}: pinned to ${targetVer} in ${directSection}`)
      }
      //
      //  Remove from overrides if it was previously there
      //
      if (pkg.overrides?.[dep] != null) {
        delete pkg.overrides![dep]
        allChanges.push(`${dep}: removed from overrides (now pinned in ${directSection})`)
      }
    }

    //
    //  Phase 2b — override targets: write to npm overrides block
    //
    const newOverrides: Record<string, string> = { ...(pkg.overrides ?? {}) }

    for (const [dep, targetVer] of Object.entries(targets.overrides)) {
      if (packageName && dep !== packageName) continue
      const isInProject =
        (['dependencies', 'devDependencies', 'peerDependencies'] as const).some(s => pkg[s]?.[dep] != null) ||
        pkg.overrides?.[dep] != null
      if (!isInProject) continue
      if (newOverrides[dep] !== targetVer) {
        newOverrides[dep] = targetVer
        allChanges.push(`${dep}: override pinned to ${targetVer}`)
      }
    }

    //
    //  Remove overrides for packages no longer in override targets
    //  (when scoped to one package, only that package is eligible for removal)
    //
    for (const dep of Object.keys(newOverrides)) {
      if (packageName && dep !== packageName) continue
      if (!targets.overrides[dep]) {
        delete newOverrides[dep]
        allChanges.push(`${dep}: override removed`)
        const latestVer = latest[dep]
        if (latestVer && latestVer !== '?') {
          pkg.dependencies ??= {}
          pkg.dependencies[dep] = latestVer
          allChanges.push(`${dep}: restored to dependencies at ${latestVer}`)
        }
      }
    }

    pkg.overrides = Object.keys(newOverrides).length > 0 ? newOverrides : undefined
    if (pkg.overrides === undefined) delete pkg.overrides

    if (allChanges.length > 0) {
      writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8')
    }

    const npmrcPath = join(absPath, '.npmrc')
    let npmrcStatus = 'already set'
    if (!existsSync(npmrcPath)) {
      writeFileSync(npmrcPath, 'save-exact=false\nlegacy-peer-deps=true\n', 'utf-8')
      npmrcStatus = 'created'
    } else {
      let content = readFileSync(npmrcPath, 'utf-8')
      let changed = false
      if (!content.includes('save-exact=false')) {
        content = content.replace(/save-exact=true/g, 'save-exact=false')
        if (!content.includes('save-exact=false')) content = content.trimEnd() + '\nsave-exact=false\n'
        changed = true
      }
      if (!content.includes('legacy-peer-deps=true')) {
        content = content.trimEnd() + '\nlegacy-peer-deps=true\n'
        changed = true
      }
      if (changed) {
        writeFileSync(npmrcPath, content, 'utf-8')
        npmrcStatus = 'updated'
      }
    }

    results.push({ project: name, changes: allChanges, npmrc: npmrcStatus })
  }

  return results
}
