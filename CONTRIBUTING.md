# Contributing

Read [AGENTS.md](AGENTS.md) and the two Java playbooks before changing an example. Keep snippets and runnable examples together. Discuss changes to engineering rules or thresholds with the maintainer first.

## Local checks

Use JDK 21, Docker, Python 3.14+, Node 26 LTS, Ruff and actionlint. Run from the repository root.

```sh
python3 scripts/check_doc_refs.py
ruff check --isolated --select E4,E7,E9,F,I scripts docs/code-mode-recovery/tools
python3 -m unittest discover -s docs/code-mode-recovery/tools
(cd examples && ./gradlew build)
(cd docs/code-mode-recovery && npm ci --ignore-scripts && npm audit && npm run verify && npm test)
actionlint
```

The Gradle build compiles both modules and runs the fast suite and PostgreSQL integration tests. Run `./gradlew pitest` in `examples` for the optional mutation report. To check resolved Java dependencies with OSV-Scanner 2, run these commands in Bash.

```bash
cd examples
./gradlew -I ../scripts/audit.gradle auditDependencies --write-locks
locks=()
for file in */build/{libraries,plugins}/gradle.lockfile build/plugins/gradle.lockfile; do
  locks+=(-L "$file")
done
osv-scanner scan source "${locks[@]}"
```

Treat the recovery archive as evidence. Use a disposable copy for `npm run analyze`, which regenerates files. Review changes before running tests that execute recovered code.

## Pull requests

Target `main` with a conventional title such as `fix(transfers): validate currency`. Describe behavior changes, test results and migration risks. GitHub requires the CI and title checks and squashes merges. Only eligible same-repository PRs by the allowlisted maintainer opt into automatic merging.
