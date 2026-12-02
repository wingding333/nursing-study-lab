# Home hero: bubble background (2026-12-02, seq 5)

Lia 12/2: "forget the tubes it looks terrible … it should just be a bubble background with varied colors and bubble sizes."
Bubble tubes (canvas 2D v2, then a WebGL tube stage) are removed. KEEP LIST change: bubble tubes → bubble background.

## What it is
- Full-hero WebGL background (`build/mod_bubbles.js`, `build/css_bubbles.css`; container from `tubesHTML()` in app.js).
- 40 soap bubbles, each with its own hue (rim shifts slightly around the edge), radius 8–68 px (phone ×0.7),
  slow rise (14–44 px/s, big bubbles slower) with sway; transparent body, colored rim, highlight + small back reflection.
- Dark: hero #141126, bubbles glow. Light: hero white, saturated rims, white highlights.
- Readability: bubbles at 50% strength behind the text column (desktop), 60% everywhere on phone; progress panel
  is an 82% surface with blur.
- Calm mode / reduced motion: one still frame. Off-screen or hidden tab: paused. No WebGL: plain panel.
- Text: theme ink, solid countdown numeral (no gradient text), sentence-case meta line, no button pulse.

## ADR-5: WebGL shader for the bubble field
- Why: smooth per-pixel rims/highlights for 40 bubbles at 60 fps, one draw call.
- Alternatives: canvas 2D (one radial gradient per bubble per frame, flatter look); 40 CSS elements (many animated
  layers, no rim color shift); Three.js (~670 KB for one effect).
- Trade-offs: ~6 KB code; GPU work while visible (DPR capped at 1.5, paused off-screen); fallback is a plain panel.

## Revision 12/2 (Lia: "look like the bubbles inside the sensory tubes, just no tubes … relaxing"; "more 3d and realistic";
photo of her purple LED tube: dense small glowing bubbles in dark water)
- Hero = the lit water: near-black with an LED-colored haze, brighter toward the bottom.
- 5 depth layers of rising bubbles (one bokeh layer out of focus + 4 sharp layers, 1.6–15 px radius), each with a lit rim,
  white specular highlight and soft glow halo; ~1,500 bubbles visible on desktop.
- LED color cycles slowly (12 s hold, eased fade; 285→320→232→190→160→45), three zones slightly offset for variation.
- Rendering: one bubble per grid cell per layer (bubble always inside its cell → one lookup per layer per pixel);
  each column rises at its own speed so no grid shows. Cost: 5 lookups/pixel vs 78–114 bubble tests in the earlier versions.
- Phone: bubbles ×0.75; text column dims bubbles to 45% (desktop) / 60% (phone).
