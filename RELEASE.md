# Lane Release Guide

This guide covers the first npm release and every later release.

## Package names and ownership

Lane publishes four public npm packages:

| Package | Directory | Published content |
|---|---|---|
| `@kuntiwar/lane-tokens` | `packages/tokens` | Framework-neutral themes, design tokens, theme creators and CSS helpers |
| `@kuntiwar/lane-react` | `packages/react` | React web provider and components |
| `@kuntiwar/lane-native` | `packages/native` | React Native token exports; native components are not implemented yet |
| `@kuntiwar/create-lane` | `packages/create-lane` | `npm create`/scaffolding CLI and project templates |

Before the first release, confirm that `@kuntiwar` is:

- your npm username, or
- an npm organization for which you have publishing rights.

Do not begin publishing if that scope belongs to somebody else.

If the scope must change, replace `@kuntiwar` everywhere, including:

- package names in all `package.json` files
- `dependencies` and `peerDependencies`
- app and template imports
- Changesets configuration
- documentation
- the CLI help text
- generated app template package manifests

Example for an organization named `growlane`:

```text
@kuntiwar/lane-react   -> @growlane/lane-react
@kuntiwar/lane-tokens  -> @growlane/lane-tokens
@kuntiwar/lane-native  -> @growlane/lane-native
@kuntiwar/create-lane  -> @growlane/lane
```

The CLI package is `@kuntiwar/create-lane`, but users invoke it through `npm create @kuntiwar/lane`.

## Version policy

Lane packages use independent versions. [`.changeset/config.json`](.changeset/config.json) does not contain a fixed release group.

Consequences:

- A React minor release advances only `@kuntiwar/lane-react` unless another package is explicitly selected.
- The tokens, native and CLI packages keep their existing versions.
- Changesets can publish only the changed packages.
- `@kuntiwar/lane-docs` is private and ignored.
- The root `package.json` is private and is not a released npm package.

Example:

| Change | Bump |
|---|---|
| README typo, no package behavior change | Usually no changeset; or patch if a package version must move |
| Bug fix or backwards-compatible implementation fix | `patch` |
| New component or additive API | `minor` |
| Breaking API or incompatible behavior | `major` |

For example, if `lane-react` changes from `0.1.0` to `0.2.0`, `lane-tokens` can remain `0.1.0`, `lane-native` can remain `0.1.0`, and `create-lane` can remain `0.1.0`.

There are two related exceptions:

- `lane-react` and `lane-native` depend on `lane-tokens` with `workspace:^`; a tokens release may cause a patch-level dependent release if Changesets determines that the semver range needs updating.
- The CLI copies sibling package versions into `src/versions.ts`. If a runtime package is released and the CLI should scaffold that new version, include `@kuntiwar/create-lane` in the changeset too.

## Which files contain versions

Do not manually edit versions unless intentionally debugging or doing a one-off manual release.

The normal sources of truth are:

| File | Why it is updated |
|---|---|
| `packages/tokens/package.json` | Published package version |
| `packages/react/package.json` | Published package version |
| `packages/native/package.json` | Published package version |
| `packages/create-lane/package.json` | Published package version |
| `packages/react/package.json` dependency | Internal token dependency is maintained as `workspace:^` |
| `packages/native/package.json` dependency | Internal token dependency is maintained as `workspace:^` |
| `packages/create-lane/src/versions.ts` | Generated CLI constants for scaffolded app dependencies |
| `pnpm-lock.yaml` | Updated by pnpm and Changesets |
| `.changeset/*.md` | Unreleased change descriptions |
| Root `package.json` | Not normally updated for Lane package releases |

The root `package.json` currently has its own private version, `0.0.1`, and it also has `private: true`. This version is not sent to npm and normally should not be bumped for a Lane package release.

Do not replace `workspace:^` or `workspace:*` with published semver ranges by hand. Changesets/pnpm handles workspace dependency conversion during release.

The CLI build regenerates `packages/create-lane/src/versions.ts` from sibling package versions. For example, a React `0.2.0` release with unchanged token/native `0.1.0` versions could generate:

```ts
export const versions = {
  react: "^0.2.0",
  native: "^0.1.0",
  tokens: "^0.1.0",
} as const;
```

This file is generated and has a comment saying not to edit it.

## First-release prerequisites

Use Node.js 22 for the automation workflow because that is what `.github/workflows/release.yml` uses.

Use the repository package manager:

```bash
corepack enable
pnpm --version
```

The expected pnpm version is declared in the root [`package.json`](package.json):

```json
"packageManager": "pnpm@12.30.1"
```

Log in locally:

```bash
npm login
npm whoami
npm access ls-packages
```

On npm, each of these package names must be available or owned by you:

```text
@kuntiwar/lane-tokens
@kuntiwar/lane-react
@kuntiwar/lane-native
@kuntiwar/create-lane
```

Package names can be checked without publishing:

```bash
npm view @kuntiwar/lane-tokens
npm view @kuntiwar/lane-react
npm view @kuntiwar/lane-native
npm view @kuntiwar/create-lane
```

A 404 is expected only when those package names do not exist yet.

### Configure npm automation for GitHub

Create an npm automation access token.

In the GitHub repository:

1. Open **Settings**.
2. Open **Secrets and variables**.
3. Open **Actions**.
4. Add repository secret `NPM_TOKEN`.
5. Set the value to the npm automation token.
6. Protect or restrict the secret to maintainers and approved release branches.

If npm account-wide 2FA is enabled, automation publishing must use an automation-capable token and the npm settings must permit it.

Never commit `NPM_TOKEN` or put it in `.npmrc`.

## Documentation deployment

The documentation site is separate from npm package publishing.

The [`Docs` workflow](.github/workflows/docs.yml) automatically builds and deploys `apps/docs` to GitHub Pages when pushed changes affect:

- `apps/docs/**`
- `packages/**`
- `DESIGN.md`
- the Docs workflow itself

It also supports **Run workflow** for manual deployments.

### One-time GitHub Pages setup

1. Open the GitHub repository.
2. Open **Settings**.
3. Open **Pages**.
4. Set **Source** to **GitHub Actions**.
5. Push a change to `main` or run the Docs workflow manually.

For a repository project site, the workflow sets:

```text
DOCS_BASE=/repository-name/
```

This is the URL shape:

```text
https://<github-user-or-org>.github.io/<repository-name>/
```

For a custom domain, set `DOCS_BASE=/` in the workflow environment. GitHub Pages must then be configured with the custom domain in repository settings.

The docs site is not published to npm. Its package, `@kuntiwar/lane-docs`, is private and ignored by Changesets.

### Deploying docs

Automatic deployment:

```bash
git add -A
git commit -m "docs: update components"
git push origin main
```

Manual deployment:

1. Open **Actions**.
2. Select **Docs**.
3. Choose **Run workflow**.
4. Select `main`.

Documentation deployments do not create npm versions and do not require `NPM_TOKEN`.

## Pre-release validation

Run from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm setup
```

`pnpm setup` is a convenience script that runs `pnpm install:all`. The root pnpm workspace install is normally sufficient; do not separately install package template placeholders.

Verify package contents:

```bash
pnpm --dir packages/tokens pack --dry-run
pnpm --dir packages/react pack --dry-run
pnpm --dir packages/native pack --dry-run
pnpm --dir packages/create-lane pack --dry-run
```

Expected content:

- `lane-tokens`: `dist`, declarations, README and LICENSE
- `lane-react`: `dist`, declarations, README, DESIGN.md and LICENSE
- `lane-native`: `dist`, declarations, README, DESIGN.md and LICENSE
- `create-lane`: `dist`, templates, README and LICENSE

Check for accidental files if the dry-run output looks unexpected. Do not publish if source template placeholders remain in a generated project.

The React template and native template should also typecheck:

```bash
pnpm exec tsc -p packages/create-lane/templates/react-web/tsconfig.json --noEmit
pnpm exec tsc -p packages/create-lane/templates/react-native/tsconfig.json --noEmit
```

## First automated release

The public package manifests currently have `0.1.0` and can initially be released independently. A package does not need to wait for the others to reach the same version.

### Option A: Changesets first

This is the recommended workflow, even for the initial release.

1. Ensure the code is on `main`.
2. Create a release changeset:

   ```bash
   pnpm changeset
   ```

3. Select all four publishable packages.
4. Choose `minor` for `0.1.0`, or `patch` if releasing after an existing prerelease.
5. Enter a useful summary, for example:

   ```text
   Publish the initial Lane 0.1.0 packages: tokens, React, native placeholder and create-lane CLI.
   ```

6. Commit the changeset:

   ```bash
   git add -A
   git commit -m "chore: prepare lane 0.1.0 release"
   git push origin main
   ```

7. Confirm the GitHub Actions release workflow runs.
8. The workflow opens a pull request titled **Version packages**.
9. Inspect that pull request.
10. Merge it.
11. The workflow runs again and publishes the packages selected in the changeset.

The Version Packages pull request should update:

- only the package manifests selected by pending changesets
- dependent package manifests where semver rules require them
- the generated CLI versions only when the CLI package or CLI build is part of a release
- lockfile entries
- internal dependency metadata
- changelogs

The private root and docs package should not be published.

### Option B: Publish current 0.1.0 manually

Use this only for a local first release or during emergency recovery:

```bash
npm login
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm --dir packages/tokens publish --access public
pnpm --dir packages/react publish --access public
pnpm --dir packages/native publish --access public
pnpm --dir packages/create-lane publish --access public
```

Package dependencies must be publishable. In particular, publish `lane-tokens` before `lane-react` and `lane-native` because those packages depend on it.

Afterward, verify npm:

```bash
npm view @kuntiwar/lane-tokens version
npm view @kuntiwar/lane-react version
npm view @kuntiwar/lane-native version
npm view @kuntiwar/create-lane version
```

Smoke-test the CLI:

```bash
npm create @kuntiwar/lane@latest lane-smoke -- \
  --template react-web \
  --theme cobalt \
  --yes

cd lane-smoke
npm install
npm run build
npm run dev
```

## Subsequent automated releases

For every change that should be released:

1. Create or update code on a feature branch.
2. Add a Changeset:

   ```bash
   pnpm changeset
   ```

3. Select every package that has a meaningful public change.
4. Do not include the private docs package.
5. Select the bump level:
   - `patch`: bug fixes
   - `minor`: backwards-compatible additions
   - `major`: breaking changes
6. Commit and push the Changeset.
7. Open a pull request.
8. Merge the feature pull request into `main`.
9. Merge the generated Version Packages pull request.

The first push to `main` opens the Version Packages pull request. The second push, caused by merging that pull request, publishes the release.

Multiple changesets can accumulate before the Version Packages pull request is merged. Packages are bumped independently according to the changesets that select them.

Example:

- `lane-react` has a pending minor changeset: React becomes `0.2.0`.
- `lane-tokens` has a pending patch changeset: tokens becomes `0.1.1`.
- `lane-native` and `create-lane` have no changesets: both remain unchanged.

Do not add a changeset for every typo if no package version should change. The Changesets release PR is the changelog and versioning mechanism.

## Subsequent manual releases

There are two commands in the root:

```bash
pnpm version-packages
pnpm release
```

`pnpm version-packages` runs:

```bash
changeset version
```

It updates package versions, generated changelogs and lockfile entries. Review the resulting diff before publishing.

Then publish:

```bash
pnpm release
```

The release script runs:

```bash
pnpm build && changeset publish
```

It builds every package and asks Changesets to publish packages that have not already been published at their new version.

Before manual publication, use:

```bash
npm whoami
git diff --stat
git diff
```

Do not merge and publish from a dirty worktree unless the additional changes are intentional.

## How package dependencies are released

React and native use this internal dependency pattern:

```json
"@kuntiwar/lane-tokens": "workspace:^"
```

During the build/publish process, pnpm/Changesets resolves this correctly for npm. For example, an npm consumer receives a semver dependency, not a literal `workspace:^` dependency.

The CLI scaffolder does not depend on the Lane runtime packages at CLI runtime. It copies templates and writes versions from `src/versions.ts`.

The CLI build runs:

```bash
node scripts/gen-versions.mjs
```

That script reads the published package manifests and writes matching caret versions into the CLI source.

## Creating a prerelease

Do not enable prereleases until npm and CI expectations are settled. If needed, prereleases require Changesets prerelease configuration and a separate distribution tag.

Typical process:

```bash
pnpm changeset pre enter next
pnpm changeset
git add -A
git commit -m "chore: enter Lane prerelease"
git push
```

The prerelease Version Packages PR can produce versions such as `0.2.0-next.0`.

Publish with the prerelease tag through Changesets instead of manually tagging `latest`:

```bash
pnpm changeset pre exit
pnpm changeset
```

Do not publish prereleases to npm unless the package names and scope are finalized.

## Rollback and recovery

Packages on npm are effectively immutable for a published version.

If a bad version is published:

1. Do not delete or republish the same version.
2. Fix the code.
3. Create a patch changeset.
4. Publish the next patch version.
5. Optionally deprecate the bad version:

   ```bash
   npm deprecate @kuntiwar/lane-react@X.Y.Z "Deprecated: use X.Y.Z+1"
   npm deprecate @kuntiwar/lane-tokens@X.Y.Z "Deprecated: use X.Y.Z+1"
   npm deprecate @kuntiwar/lane-native@X.Y.Z "Deprecated: use X.Y.Z+1"
   npm deprecate @kuntiwar/create-lane@X.Y.Z "Deprecated: use X.Y.Z+1"
   ```

Use the exact new and deprecated versions. Do not deprecate a line unless the package was genuinely broken.

If an automated release fails:

1. Inspect the GitHub Actions logs.
2. Confirm CI passed.
3. Confirm `NPM_TOKEN` exists and has publishing rights.
4. Confirm npm 2FA settings allow automation tokens.
5. Fix and re-run the failed workflow.
6. Do not duplicate package publishes manually unless the workflow log proves an incomplete publish.
7. Check npm versions before publishing missing packages manually.

## Release checklist

- npm scope is owned by the intended account or organization
- GitHub repository has `NPM_TOKEN`
- CI is green
- package `README.md` files are accurate
- design documentation is synchronized
- no private files appear in package tarballs
- package versions are bumped independently according to Changesets
- workspace dependencies publish as semver dependencies
- CLI generated versions match sibling package versions
- React template scaffolds and builds
- native template scaffolds and typechecks
- npm package names are public
- smoke tests pass after publication
- GitHub Pages is configured for documentation deployment

## Summary

- `pnpm changeset`: describe a normal package change and choose a bump.
- Merge feature changes into `main`: GitHub opens a Version Packages PR.
- Merge the Version Packages PR: GitHub publishes packages.
- Lane packages have independent versions unless a changeset explicitly selects multiple packages.
- Include `@kuntiwar/create-lane` in a changeset when the CLI should ship updated React, native or tokens template versions.
- The private root and docs package are not published.
- The root private version should not be manually changed for Lane package releases.
- Documentation is deployed separately through the GitHub Pages Docs workflow.
- The CLI build regenerates scaffold package versions.
