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

## Round 2 — Lia 12/2 (eve). Priority noted; not all immediate.

### 5. Interruption pacing [NEXT]
Space interruptions out MORE (less frequent) than current. Combine with item 3 (section-specific content). Make cadence a user setting (see item 6).

### 6. Settings / capabilities panel [NEXT]
A settings view so users customize the lab: interruption frequency on/off/pace, calm/reduced-motion, theme, sound on/off, cursor style (see bubble cursor), party mode, default section, etc. Persist to localStorage (n316e4:* keys). One place to control everything already scattered.

### 7. Burn math teaching — EXAM CRITICAL [NOW-ish, top content priority]
Lia: "You did not teach the burn math well." Current Ch21 items are accurate but the GUIDE/teaching of burn math is weak. Rebuild the burn-math teaching: step-by-step worked Parkland (4 mL x kg x %TBSA; half in first 8 h FROM TIME OF BURN; subtract prehospital fluid; rate = remaining/hours), rule of nines (adult + peds differences), urine-output targets (0.5 mL/kg/hr adult, 1 mL/kg/hr <30kg/child), with visual worked examples, not just Q&A. Pair with item 8.

### 8. Burn simulator [NEXT, pairs with 7]
Interactive burn simulator: tap body regions on a rule-of-nines diagram -> %TBSA auto-sums -> enter weight + time of burn -> Parkland calc with step-by-step feedback and first-8h vs next-16h rates + target urine output. Teaches by doing. Also: SIM LAB is TOO TOUGH -> tune sim difficulty (scaffolding / hints / difficulty levels).

### 9. Interactivity + content variety [NEXT, broad]
Lia: "It all seems like the same quizzes... interactiveness is severely lacking." Two parts:
  (a) DEDUP (uniqueness): check_repeats.js currently finds 2 PM + 18 other cross-pool repeats (burn emergent-phase order across SW/NGN/XQ; pancreatic-cancer labs QB/NGN; qb21-34/mk21-12 b39; qb51-04/ng-b15-i1; etc.). Rewrite repeats so no two items test the same fact the same way. Wire check_repeats.js into the pre-publish gate.
  (b) NEW interactive modes beyond MC quizzes: drag-to-order, labeled diagrams/hotspots, matching, timed clinical-judgment flows, the burn simulator (item 8), concept map (already queued). Design a few genuinely different interaction types.

### 10. Bubble cursor [NEXT, small/fun]
Custom cursor trailing bubbles (ties to the hero bubble theme). Toggle in settings (item 6); off under reduced-motion.

### 11. Medical-term definitions + search [NEXT]
  (a) Glossary: define medical terms so Lia can relate term -> definition; inline tap-a-term tooltip + a glossary view.
  (b) Search-word feature: search across all content (terms, questions, guide) and jump to matches.

### 12. Home "More ways to study" footer + icons [DONE 12/3, awaiting Lia's OK — Lia, handoff seq 10]
Bottom bubble-field footer behind the grid, more opaque so it never obscures the nav icons, OR restyle the icons as iOS-glass / macOS squircle. Built both: squircle glass tiles (layered gradient, inner highlight, sheen on hover/press, crisp SVG glyphs) on an opaque panel with a CSS bubble-field footer; label pills keep contrast >= 4.5 (measured min 10.1). Calm / reduced motion = static field. home2.js `wayDecorate`, css_extras.css `.b-ways/.wy-*`, tools/playhome.py `ways()`.
