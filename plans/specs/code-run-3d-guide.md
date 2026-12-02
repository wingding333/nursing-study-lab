# ROLE & OBJECTIVE

Act as a principal Three.js game developer, graphics engineer, software architect, medical educational technology specialist, and professional game UI/UX designer.

Upgrade my existing **Code Run** medical/nursing study game using the attached source code and screenshots as the baseline. Transform it into a visually polished, immersive, responsive 3D educational endless runner comparable in presentation and game feel to modern casual mobile games.

This is an upgrade, not an unrelated replacement.

# NON-NEGOTIABLE REQUIREMENTS

- Preserve existing question banks, chapter organization, NCLEX question tokens, environment selection, controls, high scores, educational functionality, and saved progress.
- Maintain one self-contained HTML/CSS/JavaScript file with a pinned Three.js CDN as the only external dependency.
- Construct all assets, models, textures, animations, environments, effects, and sounds procedurally.
- Inspect existing architecture before modifying it. Reuse reliable systems; replace inadequate systems when necessary.
- Deliver a complete playable downloadable HTML artifact, not code snippets.
- No placeholders, unfinished features, or unsupported claims of successful testing.

# VISUAL DIRECTION

Replace the existing flat, simplistic presentation with genuine 3D perspective, detailed procedural models, articulated characters, smooth animation, convincing depth, cohesive lighting, attractive materials, and professional game UI.

Use stylized, optimized 3D graphics inspired by the presentation quality of modern endless runners such as Subway Surfers and Temple Run without copying proprietary assets.

Prioritize visible improvements to character quality, environmental detail, camera perspective, movement, lighting, and game feel over adding excessive new features.

# EXISTING ENVIRONMENTS

Upgrade all three environments while maintaining a shared game engine.

**Hospital Hallway**
- Articulated nurse character wearing scrubs.
- Detailed corridors, patient rooms, medical equipment, nursing stations, carts, signage, windows, ceiling lights, and floor materials.
- Natural running, jumping, sliding, and lane-change animations.

**Inside the Body**
- Organic blood vessel environment with flowing blood cells, platelets, oxygen particles, and animated vessel surfaces.
- Expressive, anatomically inspired red blood cell protagonist.
- Organic movement, lighting, depth, and medically themed obstacles.

**Ambulance City Run**
- Detailed ambulance model with rotating wheels, suspension animation, and emergency lights.
- Procedural streets, buildings, sidewalks, traffic lights, and road markings.
- Vehicle-specific steering and obstacle avoidance rather than humanoid movement animations.

Each environment should feel visually and mechanically distinct.

# GAME ENGINE

Implement a true three-lane 3D endless runner with smooth third-person camera tracking, frame-rate-independent physics, responsive controls, object pooling, modular track generation, cached resources, bounded particles, and efficient collision detection.

Centralize game configuration and state management. Prevent duplicate event listeners, animation loops, collision events, and resource accumulation across restarts.

Target 60 FPS on typical desktop hardware and provide adaptive rendering quality for mobile.

Support keyboard, touch gestures, direct lane selection, pause/resume, and fullscreen gameplay.

# EDUCATIONAL GAMEPLAY

Learning takes priority over reaction speed.

Preserve two separate question systems:

1. **Answer gates:** Three-lane rapid-recall questions.
2. **Collectible ? tokens:** Full NCLEX-style clinical questions that pause gameplay for reading and answering.

Maintain existing question content and correct-answer mappings. Never silently alter supplied medical facts or clinical rationales.

Implement:
- Untimed question preview before entering answer gates.
- Optional continuous-running mode with adaptive reading time.
- Adjustable speeds: 0.5x, 1x, and 1.5x.
- Readable question and answer text on all supported screen sizes.
- Randomized answer positions without corrupting correct-answer mappings.
- Correct-answer rewards and meaningful visual/audio feedback.
- Incorrect-answer review showing selected answer, correct answer, and rationale.
- Missed-question repetition after intervening questions.
- Chapter-specific practice and mixed review.
- Optional no-penalty learning mode.
- Separate independent, hinted, and repeated-answer statistics.

Preserve and support all existing NCLEX question formats. Do not force complex clinical questions into three-option gate formats.

# ANSWER GATES & OBSTACLES

Create visually impressive procedural 3D answer gates with readable A/B/C labels, animated energy fields, distinct lane colors, and satisfying opening or destruction effects.

Selected-lane highlighting must not reveal correctness.

Evaluate exactly one answer per encounter. Prevent jumping or sliding from bypassing evaluation.

Generate sparse, theme-specific obstacles with guaranteed reachable safe routes. Keep question zones free of hazards.

Include coins, question tokens, Hint Beacons, Extra Shields, streak multipliers, and forgiving damage handling.

# UI/UX

Retain Code Run branding and redesign the interface into a professional game experience.

Main menu:
- Animated environment selection previews.
- Environment-specific high scores.
- Chapter selection.
- Study mode and difficulty settings.
- Study guide manager.
- Prominent Start Run button.

Gameplay:
- Minimal, unobtrusive HUD.
- Question progress, accuracy, score, streak, lives, speed, pause, and audio controls.
- Responsive question cards.
- Clear touch controls.
- Fullscreen option.

Session summary:
- First-attempt accuracy.
- Chapter performance.
- Best streak and high score.
- Missed questions with explanations.
- Retry Missed Questions.
- Play Again.

Use consistent typography, spacing, visual hierarchy, accessibility, reduced motion, adjustable text size, and color-independent feedback.

# CONTENT & PERSISTENCE

Preserve existing study content and support custom question imports through validated JSON, CSV, TXT, or pasted text.

Safely render user-provided content. Maintain versioned localStorage persistence for progress, question banks, settings, and environment-specific scores. Migrate existing saved data where feasible.

# AUDIO & GAME FEEL

Use synthesized Web Audio effects for movement, collectibles, gates, correct/incorrect answers, environmental ambience, and session completion.

Improve responsiveness through camera damping, character animation, acceleration, secondary motion, and controlled visual effects.

Include mute and volume settings.

# VALIDATION

Inspect and test wherever available tools permit. Prioritize initialization, all three environments, controls, question accuracy, NCLEX tokens, imports, state transitions, scoring, obstacle fairness, restart behavior, responsive layout, resource management, and existing-feature regressions.

Fix discovered defects. Clearly distinguish verified behavior from untested assumptions.

# EXECUTION & TOKEN EFFICIENCY

Proceed directly to implementation. Do not restate requirements, provide tutorials, generate unnecessary planning documents, or request approval for routine decisions.

Reuse existing systems and shared logic. Spend the implementation budget on visible quality, functional completeness, and reliability rather than excessive architectural complexity.

If constraints prevent implementing every optional enhancement, prioritize:
1. Existing functionality and educational accuracy.
2. Genuine 3D graphics and character animation.
3. Camera, movement, and game feel.
4. Question readability and accessibility.
5. Professional UI and visual effects.

Return only:
- Complete upgraded downloadable HTML game.
- Brief implemented-change summary.
- Actual validation results.
- Known limitations.

The finished Code Run game should feel like a professionally designed medical adventure game, not a quiz layered over a basic animated corridor.