# BLOCKED — check against the committed snapshot only

## The exact failing command

```
node <kit>/cli/makefun.mjs check --kit <kit> --repo entry --transcripts transcripts.tar.gz
```

exits 1. The checks it fails, verbatim from its output, are:

- `license_osi` — no LICENSE at the checked commit
- `entrypoint` — no main.ts at the checked commit
- `thinking_reproduces` — the entrypoint has no authored lines at the checked commit
- `thinking_revised` — no file written or revised at the checked commit

## Why

`entry/` is a seed repository created by the pipeline: its root commit `8770315 ("entry start")` is empty, its `.git` is owned by another user (`kuro`), and commits cannot be made on this host. The deliverables (`main.ts`, `LICENSE`, `evidence/`) exist in the working tree. `check` without `--worktree` inspects the committed snapshot, which is empty by construction.

## What it would take

A writable `.git` under `entry/` (or a commit of the deliverables by the pipeline) — then the committed snapshot equals the working tree and the same command passes: the `--worktree` run of the identical command exits 0 with `ok: every check run here passes` (14/0), and a scratch copy of the repository with the deliverables committed passes the same check without `--worktree`.
