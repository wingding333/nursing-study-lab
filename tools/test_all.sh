#!/usr/bin/env bash
# Local test runner: lab build+check, server tests, studio tests, fast Playwright checks.
# Usage: tools/test_all.sh [--full] [--no-lab] [--no-server] [--no-studio] [--no-play] [-h]
#   --full   also run the slow tools/playrun.py (Code Run 3D/2.5D; needs /tmp/threepack, fetched via npm pack)
# Logs: $TEST_LOG_DIR (default /tmp/test_all_logs/<name>.log). Exit 1 if any step fails.
set -u
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
HUB=/home/claude/hub                   # play*.py hardcode file:///home/claude/hub/dist/index.html
THREE_DIR=/tmp/threepack               # playrun.py reads /tmp/threepack/package/build/three.module.js
THREE_VER=0.170.0
LOG_DIR="${TEST_LOG_DIR:-/tmp/test_all_logs}"
FULL=0; DO_LAB=1; DO_SERVER=1; DO_STUDIO=1; DO_PLAY=1
for a in "$@"; do
  case "$a" in
    --full) FULL=1 ;;
    --no-lab) DO_LAB=0 ;;
    --no-server) DO_SERVER=0 ;;
    --no-studio) DO_STUDIO=0 ;;
    --no-play) DO_PLAY=0 ;;
    -h|--help) sed -n '2,5p' "$0"; exit 0 ;;
    *) echo "unknown flag: $a" >&2; exit 2 ;;
  esac
done
mkdir -p "$LOG_DIR"
NAMES=(); RESULTS=(); TIMES=()

# run <name> <timeout-seconds> <command...>  (runs from $REPO unless the command cds)
run() {
  local name="$1" tmo="$2"; shift 2
  local log="$LOG_DIR/$name.log" t0=$SECONDS rc
  printf '%-22s ... ' "$name"
  (cd "$REPO" && timeout "$tmo" "$@") >"$log" 2>&1; rc=$?
  local dt=$((SECONDS - t0)) res=PASS
  if [ $rc -ne 0 ]; then res=FAIL; [ $rc -eq 124 ] && res=TIMEOUT; fi
  echo "$res (${dt}s)"
  if [ "$res" != PASS ]; then echo "  --- last lines of $log:"; tail -n 15 "$log" | sed 's/^/  | /'; fi
  NAMES+=("$name"); RESULTS+=("$res"); TIMES+=("$dt")
}
skip() { echo "$(printf '%-22s' "$1") ... SKIP ($2)"; NAMES+=("$1"); RESULTS+=("SKIP"); TIMES+=("-"); }

# --- environment the Playwright scripts assume ---------------------------------
ensure_hub() {
  if [ "$(readlink -f "$HUB" 2>/dev/null)" = "$REPO" ]; then return 0; fi
  if [ -e "$HUB" ] || [ -L "$HUB" ]; then
    echo "ERROR: $HUB points to $(readlink -f "$HUB"), not $REPO. Re-point it: ln -sfn $REPO $HUB" >&2; return 1
  fi
  mkdir -p "$(dirname "$HUB")" 2>/dev/null || sudo mkdir -p "$(dirname "$HUB")"
  ln -s "$REPO" "$HUB" 2>/dev/null || sudo ln -s "$REPO" "$HUB"
}
ensure_three() {
  [ -f "$THREE_DIR/package/build/three.module.js" ] && return 0
  mkdir -p "$THREE_DIR" && (cd "$THREE_DIR" && npm pack "three@$THREE_VER" >/dev/null && tar xzf "three-$THREE_VER.tgz")
}

# --- 1. lab build + content check ----------------------------------------------
if [ $DO_LAB = 1 ]; then
  run lab-build 300 python3 tools/build.py
  run lab-check 300 node tools/check.js
else skip lab "--no-lab"; fi

# --- 2. server (Node) ----------------------------------------------------------
if [ $DO_SERVER = 1 ]; then
  if [ ! -d "$REPO/server/node_modules" ]; then run server-npm-ci 300 bash -c 'cd server && npm ci --no-audit --no-fund'; fi
  run server-test 300 bash -c 'cd server && npm test'
else skip server "--no-server"; fi

# --- 3. studio (Python + throwaway Postgres 16 started by tests/conftest.py) ----
if [ $DO_STUDIO = 1 ]; then
  if [ ! -x /usr/lib/postgresql/16/bin/initdb ]; then
    skip studio-test "no /usr/lib/postgresql/16/bin/initdb (apt install postgresql-16)"
  elif [ "$(id -u)" = 0 ] && ! id pgtest >/dev/null 2>&1; then
    skip studio-test "running as root: create user first: useradd -M -s /usr/sbin/nologin pgtest"
  else
    run studio-test 900 bash -c 'cd studio && python3 -m pytest -q -p no:cacheprovider'
  fi
else skip studio "--no-studio"; fi

# --- 4. Playwright regressions (need dist/index.html from step 1) ----------------
if [ $DO_PLAY = 1 ]; then
  if ! ensure_hub; then
    skip playwright "$HUB symlink"
  elif ! python3 -c 'import playwright' 2>/dev/null; then
    skip playwright "python playwright not installed (pip install -r studio/requirements-dev.txt)"
  else
    mkdir -p "$REPO/shots"
    for s in play_run_pacing play_nav play_sim; do      # these exit 1 on failure
      run "$s" 600 python3 "tools/$s.py"
    done
    # these always exit 0 and only print results: fail on a non-empty `errors [..]` / `bad [..]` or a rationale leak
    for s in playqb playngn playmock playintr; do
      run "$s" 600 bash -c 'set -o pipefail; python3 "tools/$0.py" 2>&1 | tee /dev/stderr \
        | grep -E "(errors|bad) \[[^]]|rationale-leaks [1-9]" && exit 1 || exit ${PIPESTATUS[0]}' "$s"
    done
    if [ $FULL = 1 ]; then
      if ensure_three; then run playrun 1800 python3 tools/playrun.py
      else skip playrun "npm pack three@$THREE_VER failed"; fi
    else skip playrun "slow; use --full"; fi
  fi
else skip playwright "--no-play"; fi

# --- summary --------------------------------------------------------------------
echo; printf '%-22s %-8s %s\n' STEP RESULT SECS; printf '%.0s-' {1..38}; echo
fail=0
for i in "${!NAMES[@]}"; do
  printf '%-22s %-8s %s\n' "${NAMES[$i]}" "${RESULTS[$i]}" "${TIMES[$i]}"
  case "${RESULTS[$i]}" in FAIL|TIMEOUT) fail=1 ;; esac
done
echo "logs: $LOG_DIR"
[ $fail = 0 ] && echo "ALL PASSED" || echo "FAILURES"
exit $fail
