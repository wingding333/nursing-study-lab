# Code Run redesign brief (Lia, 12/2) — consumer-appeal pass

Supersedes the look/feel guidance in code-run-3d-guide.md where they conflict; engine rules (hearts/obstacles/boss) are unchanged and still binding.

## Art direction — stylized-medical × neon-arcade hybrid
- Base world reads as a sleek hospital (clean surfaces, clinical palette: white/steel/soft teal) lit with neon-arcade accents (glowing lane gates, saturated speed trails, rim light, bloom). Dark environment so neon pops.
- **Party mode** (toggle, alongside Chill/Normal/Fast or as a separate switch): extra saturation, confetti/particles, strobing lane lights, music-forward, faster color cycling. Must respect calm/reduced-motion (party mode disabled or heavily damped when reduced-motion is set).

## Mascot — customizable nurse avatar
- Runner is a nurse character (scrubs). Readable silhouette at small phone size.
- Customization as an engagement/progression hook: unlockable scrub colors / accessories, selected on the pre-run card; persist choice in localStorage (`n316e4:runSkin`). Ship 3–5 skins to start; structure so more can be added as data.

## World — hospital ward, themed by chapter
- Lane environment segments themed to the chapter the questions come from: Ch 50 liver ward, Ch 51 biliary/pancreas, Ch 21 burn unit. Swap environment dressing (wall color, props, signage) per active chapter segment; keep track geometry constant so difficulty is stable.
- Obstacles are in-world props (gurneys, supply carts, mop signs) — never cover the gate answer panel (known v3 gap; enforce panel z-order/placement).

## Juice priorities (ALL four — Lia)
1. **Hit feedback & FX:** screen shake (scaled, off in reduced-motion), particle burst on correct/wrong/obstacle, brief hit-stop on wrong/obstacle, full-screen color flash (green correct / red wrong / amber obstacle).
2. **Combo/streak system:** escalating combo meter for consecutive correct gates; visual tiers (color/size/trail intensity) + gentle speed ramp with the combo; reset on wrong/obstacle. Combo multiplies score (keep obstacle −50 and heart rules intact).
3. **Animated HUD & icons:** chunky themed hearts (pulse on gain/loss), animated score counter (roll-up), speed indicator, combo gauge, A/B/C gate badges with motion. Readable on 390px.
4. **Sound design:** WebAudio — short synthesized SFX (correct chime, wrong buzz, obstacle thud, heart gain, combo tier-up) + optional low-key music loop, all behind a mute toggle (default respects a stored pref; start muted if autoplay is blocked). Artifact audio is limited to what WebAudio/base64 allows — no external files.

## Non-negotiables (unchanged)
- 5 hearts; hearts lost ONLY for wrong answers (gates + boss); obstacles −50 pts + streak reset at EVERY speed; boss correct +1 heart (max 5).
- Question text + 3 answers readable while running; gate panel never occluded.
- 2D v3 renderer stays as WebGL/CDN-fail fallback.
- Screenshots + clips to Lia for OK before any publish.
