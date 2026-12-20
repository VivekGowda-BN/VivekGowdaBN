# Portfolio project rules

## Resume from the graph

1. Read `STATUS.md` and the newest `graphify-out/memory/*portfolio_checkpoint*.md`
   if present. Check `git status -sb` and `git log -1 --oneline` for live state.
2. Use the local Graphify index first. On a fresh clone or after indexed code
   changes, run `graphify extract . --code-only` then `graphify cluster-only . --no-label`.
   Keep `graphify-out/` local. Do not send project content to a remote indexer.
3. Run the relevant checkpoint query or `graphify query "Component" --depth 1`.
   Use `graphify affected Component.jsx` for callers. Open the resulting files
   and their matching CSS. Graphify can miss styles, assets and nested callbacks.
   If needed, search only the relevant file or directory. Do not routinely
   search or read the whole repository. Builds, tests and security checks still run.
4. At a stopping point, record progress, checks, blockers and next steps with
   `graphify save-result --question "Portfolio checkpoint: ..." --answer "..." --type query --nodes App.jsx`
   using the actual node names. For completed changes, refresh `STATUS.md` with
   a short public-safe handoff and a query for the next session. Never put
   credentials, private notes or sensitive output into either record.

## Finish and publish

- Preserve unrelated work. Check the branch, fetch `origin` and review incoming
  changes. Stage only intended paths. Review the staged diff and run
  `git diff --cached --check` and `gitleaks git --staged --redact` before committing.
  Use the local Gitleaks executable below if it is not on PATH.
- Keep secrets server-side. `VITE_*` values and everything in `public/` or the
  browser bundle are public. Only store placeholders in `.env.example`. Never
  stage real keys, `.env` files, private content, generated graphs or build output.
- Enable the tracked hook once per clone: `git config --local core.hooksPath .githooks`.
  It requires npm, installed dependencies and Gitleaks v8 on PATH or at
  `.git/tools/gitleaks/gitleaks.exe`. It checks outgoing history, ignored paths,
  whitespace, a clean checkout, lint, available tests, the build and built files.
- Verify each change directly. Reproduce bugs and test the fix and adjacent
  behavior. Check UI changes on desktop and mobile. Add regression tests where
  practical. Lint and build alone cannot verify behavior.
- After each completed task with changes, commit and push the reviewed commits
  to the current branch on GitHub `origin` unless the user says otherwise.
  Verify the remote SHA and working tree. Never force-push, bypass checks or
  push unrelated commits. If a secret, regression, failing check, conflict or
  permission issue blocks a safe push, stop and report what remains. Never
  print a secret; if exposed, flag it for rotation.
