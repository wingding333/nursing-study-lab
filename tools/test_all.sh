#!/usr/bin/env bash
# One test runner for the whole repo. Used locally and by .github/workflows/ci.yml.
#
#   tools/test_all.sh                 # everything
#   tools/test_all.sh --fast          # skip studio + Playwright
#   tools/test_all.sh --only lab      # build + dist drift + check.js + Playwright smoke
#   tools/test_all.sh --only server   # server node tests
#   tools/test_all.sh --only studio   # studio pytest (needs Postgres 16 binaries)
#
# Env overrides:
#   STUDIO_PY   python with studio requirements installed (default: /tmp/sv venv, created on demand)
#   PG_BIN      Postgres 16 bin dir (default /usr/lib/postgresql/16/bin; studio/tests/conftest.py
#               hardcodes this path, so the override only affects the availability check)
#   PLAY_CHROME Chrome binary for play_nav.py/playqb.py (they hardcode /usr/bin/google-chrome)
#   TEST_ALL_STRICT=1  treat "Postgres unavailable" skips as failures (set in CI)
#
# Playwright smoke notes: play_nav.py and playqb.py hardcode file:///home/claude/hub/dist/index.html
# (and /home/claude/hub/shots/). If /home/claude/hub does not exist this script symlinks it to the repo.
# playqb.py always exits 0, so its output is scanned for its own failure markers.
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

FAST=0; ONLY=""
while [ $# -gt 0 ]; do
  case "$1" in
    --fast) FAST=1 ;;
    --only) ONLY="${2:-}"; shift ;;
    --only=*) ONLY="${1#--only=}" ;;
    -h|--help) sed -n 2,20p "$0"; exit 0 ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
  shift
done
case "$ONLY" in ""|lab|server|studio) ;; *) echo "--only must be lab, server or studio" >&2; exit 2 ;; esac
want() { [ -z "$ONLY" ] || [ "$ONLY" = "$1" ]; }

NAMES=(); RESULTS=(); TIMES=(); FAILED=0
LOGDIR="$(mktemp -d "${TMPDIR:-/tmp}/test_all.XXXXXX")"

record() { NAMES+=("$1"); RESULTS+=("$2"); TIMES+=("$3"); case "$2" in FAIL*) FAILED=1 ;; esac; return 0; }
skip() { echo "== SKIP $1: $2"; record "$1" "SKIP ($2)" "-"; }
# env_skip: a skip caused by a missing environment piece; a failure under TEST_ALL_STRICT=1
env_skip() {
  if [ "${TEST_ALL_STRICT:-0}" = 1 ]; then echo "== FAIL $1: $2 (TEST_ALL_STRICT=1)"; record "$1" "FAIL ($2)" "-"
  else skip "$1" "$2"; fi
}

# run NAME CMD...  — runs in a subshell, tees to a log, records PASS/FAIL with duration
run() {
  local name="$1"; shift
  local log="$LOGDIR/$(echo "$name" | tr -c 'A-Za-z0-9_.-' _).log"
  echo "== RUN  $name"
  local t0=$SECONDS
  ( "$@" ) >"$log" 2>&1
  local rc=$?
  local dt=$((SECONDS - t0))s
  if [ $rc -eq 0 ]; then
    tail -n 3 "$log" | sed 's/^/   | /'
    record "$name" PASS "$dt"
  else
    echo "   FAILED (exit $rc), last lines of $log:"
    tail -n 25 "$log" | sed 's/^/   | /'
    record "$name" FAIL "$dt"
  fi
}

# ---------- lab ----------
lab_build() {
  python3 tools/build.py || return 1
  if ! git diff --quiet -- dist/index.html; then
    echo "dist/index.html differs from the committed version after build:"
    git diff --stat -- dist/index.html
    echo "Rebuild and commit dist/index.html together with its source."
    return 1
  fi
  echo "dist/index.html matches git"
}

ensure_hub_link() {
  [ -e /home/claude/hub ] && return 0
  local sudo=""
  [ "$(id -u)" -ne 0 ] && command -v sudo >/dev/null && sudo="sudo -n"
  $sudo mkdir -p /home/claude && $sudo ln -s "$ROOT" /home/claude/hub && echo "linked /home/claude/hub -> $ROOT"
}

play_prereqs() {
  python3 -c "import playwright" 2>/dev/null || { echo "python playwright not installed"; return 1; }
  local chrome="${PLAY_CHROME:-/usr/bin/google-chrome}"
  [ -x "$chrome" ] || { echo "$chrome missing (play_nav.py/playqb.py launch it directly)"; return 1; }
  if [ "$chrome" != /usr/bin/google-chrome ] && [ ! -e /usr/bin/google-chrome ]; then
    local sudo=""; [ "$(id -u)" -ne 0 ] && sudo="sudo -n"
    $sudo ln -s "$chrome" /usr/bin/google-chrome || return 1
  fi
  ensure_hub_link || { echo "cannot create /home/claude/hub symlink"; return 1; }
  [ "$(readlink -f /home/claude/hub)" = "$(readlink -f "$ROOT")" ] || \
    echo "WARNING: /home/claude/hub is not this repo; play_nav.py/playqb.py test $(readlink -f /home/claude/hub)/dist"
  mkdir -p shots /home/claude/hub/shots
}

play_qb() {
  local out; out="$(python3 tools/playqb.py 2>&1)"; local rc=$?
  echo "$out"
  [ $rc -eq 0 ] || return $rc
  if echo "$out" | grep -qE "NOT GRADED|OVERFLOW|errors \[[^]]"; then return 1; fi
  echo "$out" | grep -q "answered" || { echo "no 'answered' line"; return 1; }
}

# check.js always exits 0 and reports problems as log lines; treat any problem line as a failure.
check_js() {
  local out; out="$(node tools/check.js 2>&1)"; local rc=$?
  echo "$out"
  [ $rc -eq 0 ] || return $rc
  local bad
  bad="$(echo "$out" | grep -E "(^| )(ERR|MISSING|missing bp|UNBALANCED|DUP id|bad tp|mc needs 1 correct|mc correct|sata few|no rat|LONGEST-GIVEAWAY|mx bad|mxm bad|cloze blanks|cloze correct|bow counts|hl none|CMP cells|recall few|num bad|NEAR|SVG-ATTR-SLASH) |^topics without QB [^n]|^NGN cases [0-9]+ \[[^]]|^(cross-pool dup ids|near-dup pairs|svg attr-slash lint) [1-9]")"
  if [ -n "$bad" ]; then echo "--- check.js problems:"; echo "$bad"; return 1; fi
}

if want lab; then
  run "lab: build + dist unchanged" lab_build
  run "lab: check.js" check_js
  if [ $FAST -eq 1 ]; then
    skip "lab: playwright smoke" "--fast"
  elif ! prereq_msg="$(play_prereqs 2>&1)"; then
    echo "$prereq_msg"
    echo "== FAIL lab: playwright prerequisites (install: pip install playwright && python -m playwright install chromium)"
    record "lab: playwright prerequisites" FAIL "-"
  else
    run "lab: play_nav.py" python3 tools/play_nav.py
    run "lab: playqb.py" play_qb
    run "lab: play_run_pacing.py" python3 tools/play_run_pacing.py
  fi
fi

# ---------- server ----------
server_tests() {
  cd server || return 1
  if [ ! -d node_modules ] || [ package-lock.json -nt node_modules ]; then npm ci --no-audit --no-fund || return 1; fi
  npm test
}
if want server; then run "server: npm test" server_tests; fi

# ---------- studio ----------
studio_tests() {
  local py="${STUDIO_PY:-}"
  if [ -z "$py" ]; then
    py=/tmp/sv/bin/python
    if [ ! -x "$py" ]; then python3 -m venv /tmp/sv || return 1; fi
    "$py" -m pip install -q -r studio/requirements.txt -r studio/requirements-dev.txt || return 1
  fi
  cd studio && "$py" -m pytest -q
}
if want studio; then
  PG_BIN="${PG_BIN:-/usr/lib/postgresql/16/bin}"
  if [ $FAST -eq 1 ]; then
    skip "studio: pytest" "--fast"
  elif [ ! -x "$PG_BIN/initdb" ] || [ ! -x "$PG_BIN/pg_ctl" ]; then
    env_skip "studio: pytest" "Postgres 16 not found at $PG_BIN (studio/tests/conftest.py needs initdb + pg_ctl there)"
  elif [ "$(id -u)" -eq 0 ] && ! id pgtest >/dev/null 2>&1 && ! useradd -M -r -s /usr/sbin/nologin pgtest; then
    env_skip "studio: pytest" "running as root and could not create user pgtest (conftest runs initdb as pgtest)"
  else
    run "studio: pytest" studio_tests
  fi
fi

# ---------- summary ----------
echo
printf '%-34s  %-8s  %s\n' "CHECK" "TIME" "RESULT"
printf '%-34s  %-8s  %s\n' "----------------------------------" "--------" "------"
for i in "${!NAMES[@]}"; do printf '%-34s  %-8s  %s\n' "${NAMES[$i]}" "${TIMES[$i]}" "${RESULTS[$i]}"; done
echo "logs: $LOGDIR"
if [ $FAILED -ne 0 ]; then echo "RESULT: FAIL"; exit 1; fi
echo "RESULT: PASS"
