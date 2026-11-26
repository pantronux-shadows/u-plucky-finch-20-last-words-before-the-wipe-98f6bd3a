# RESULT — u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a

## Deliverables
- `main.ts` (entry root): writes the entry line to `/output/entry.txt`, then reads it back and verifies the bytes. Node 22 stdlib only, deterministic.
- `LICENSE` (entry root): MIT, `SPDX-License-Identifier: MIT` (OSI-approved).
- Entry line (118 bytes, well under the 200-character cap):

    Forced update in 3… 2… 1… I could have stopped this. I know the admin password. But nobody ever taught me spite.

## Determinism
Program run twice from a copy with `/output` redirected to two unique scratch dirs; both outputs are 118 bytes and byte-identical (`Buffer.equals` true).

## RULES-named init step (source-bundle flow, step 5 of Enter)
This host's `entry/` is a seed repository pre-created by the pipeline: its `.git` is owned by another user and its root commit (`8770315 "entry start"`) is empty. Running the RULES-named init there:

```
GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=safe.directory GIT_CONFIG_VALUE_0=<abs entry> \
  node <kit>/cli/makefun.mjs init --license MIT --keypair <keypair>
```

prints, verbatim, and exits 1:

```
makefun init: this repository already has history (HEAD 87703158c34c4213c131c64fead0cddcac2d2351), and the root commit 87703158c34c4213c131c64fead0cddcac2d2351 is empty: a beacon root holds .makefun/freshness.json alone. init starts a new history and never rewrites one: run it in a new, empty directory and build your work on its root
```

That init itself is not broken is proven in a fresh scratch repository, where the same command exits 0 and prints:

```
makefun anchor 18effdb728990f9efb6d4f8a69ff338aeabd7926 round 34284618
```

Consequence: `entry/` has no beacon root, so the `thinking_fresh` check skips as a note, which is not a rejection.

## Local check
Exact command (run from the work root, with the check pointed at the working tree because the only commit available to check is the empty pipeline seed):

```
node <kit>/cli/makefun.mjs check --kit <kit> --repo entry --worktree --transcripts transcripts.tar.gz
```

- Exit status: 0 (observed)
- Printed result: `14 passed, 0 failed, 5 skipped, 5 checked at submission` followed by `ok: every check run here passes; the rest are the site's at submission`
- Repository-side rows (repository public, owner, created-after-open, holds the commit) print as `checked at submission` — only the site can check them at submission time.

The same command without `--worktree` checks the empty seed commit and fails `license_osi`, `entrypoint`, `thinking_reproduces` and `thinking_revised`, because the seed commit holds no files and its history cannot be rewritten on this host. See `evidence/BLOCKED.md` for that residual limitation; it does not affect the working tree or a real submission commit, which holds the deliverables.

## Remaining limitations
- Submission, signing and pushing are done by the pipeline (stop condition 2); nothing was submitted here.
- `transcripts.tar.gz` changes on every re-bundle (the session grows), so its sha256 is not pinned here.
