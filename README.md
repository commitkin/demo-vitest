# Commitkin demo: Vitest

This repository is a [Commitkin](https://www.commitkin.com) demo for Vitest and Stryker maintainers.
It supplies standalone built snapshots of `vitest` (`packages/vitest`) from [vitest-dev/vitest#10686](https://github.com/vitest-dev/vitest/pull/10686):

- `main` (base): `d568f8ce3739b532d5bf2c1ee1e45e8a8a473d09` (parent commit)
- PR branch (candidate): `a0b20bc8688fd0b056540add0b354dd35d5a054b` (`fix!: use '>' as separator in '-t', calculate 'only' once`)

Both snapshots retain package version `5.0.0-beta.7` and omit `scripts` so `npm pack --offline` packages the exact built `dist/` tree.
The downstream consumer repository is [commitkin/demo-stryker-vitest-runner](https://github.com/commitkin/demo-stryker-vitest-runner).
