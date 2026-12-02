# Backlog — noticed improvements (Lia, 12/2). Not all immediate.

Priority tag: [NOW] in progress this session · [NEXT] soon / auto-resume · [LATER] queued.

## 1. Break-time experience [NEXT]
Make the study break genuinely welcoming and rewarding, not a blank pause.
- **Mindful study quotes:** research and include a rotating set of real mindfulness/study-focus quotes (attributed, accurate — no fabricated attributions). Show one per break.
- **Break icon = breathing exercise:** replace the current break icon with an animated breathing guide — either a **breathing circle** (expand on inhale / hold / contract on exhale) or a **box-breathing** guide (4-4-4-4, animated square tracing). Offer both; let the user pick, or alternate.
- **Mandalas:** sometimes show a relaxing mandala (animated or colorable) as the break visual, rotated in with the breathing guide.
- **Tone / reward:** frame the break as earned — praise the user for "locking in" / focused study. Positive, warm microcopy (respect existing neutral-UI elsewhere; the break is the one place warmth is wanted).
- Respect calm/reduced-motion (static breathing guide + still mandala).
- Audio: Lia will add an audio plugin — leave a hook for optional calming audio during the break.

## 2. Cross-pool question repeats — quizzes ↔ Patient of the Moment [NOW — CRITICAL]
Lia reports questions repeating from the quiz bank (QB) into the "Patient of the Moment" (PM) section. The uniqueness rule (AGENT_BRIEF / CLAUDE.md hard rules) was meant to prevent this; check.js only caught stem-level near-dups (Jaccard > 0.42) + dup ids, NOT the same scenario/tested fact reused with a reworded stem across pools. GAP being fixed this session:
- Agent re-audits all pools for repeated scenario/tested-fact across QB/SW/PM/TR/MK/NGN/XQ/drills/sim and rewrites the PM repeats (PM is the mover; QB is the main bank) with new scenarios/facts, keeping each on its topic's blueprint focus + accurate fx tags.
- New reusable detector `tools/check_repeats.js`: flags cross-pool fx-tag collisions and high scenario-overlap even when stems differ, so this can't silently recur. Wire into the pre-publish check routine.

## 3. Section-specific interruptions [NEXT]
Interruptions (intr feature) should STILL fire while the user is inside a chapter section — but the interrupting content must come from THAT section/chapter, not generic/global. Make intr content-aware of the active chapter/section. Lia will add an audio plugin to assist (leave an audio hook).

## 4. Security — now a CRITICAL part [NEXT]
Protect the lab's and Studio's content/code from copying. Reality per ADR-1 (single-file artifact): a shipped artifact exposes everything in it, so the only real lever is server-side.
- **Content protection:** serve questions WITHOUT answers/rationales in the client where protection matters; the exam-content-server returns answer keys only on validated/authorized requests (keep the public pool payload answer-free, resolve answers server-side on submit). Keep bundled-offline mode for exam day (trade-off: offline mode can't hide answers).
- **Build protection (Studio):** production build with minify + no sourcemaps + javascript-obfuscator (string-array/rc4, control-flow flattening, hex rename) — see copyguard-app scaffold already delivered.
- **UI deterrents:** user-select:none, blocked right-click / devtools shortcuts — casual-only; document a11y trade-off.
- Decide which pieces apply to the artifact lab vs the separate Studio/server, and wire accordingly. (copyguard-app/ and server/ already contain the building blocks.)
