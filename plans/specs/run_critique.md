# Code Run v6 critique (12/4)

Reference images: NOT viewed. curl to the remote image URLs in references.tsv was refused by the session proxy
(403); art was judged against the written takeaways in AI_BRIEF.md / references.tsv and general knowledge of the genre.

## Met
- Articulated heroes per world (nurse, red blood cell, ambulance), faces visible in the menu.
- Large lettered A/B/C gates; selected lane highlight is neutral.
- Answer dock sits below the playfield (checked by playrun geometry assertion).
- No bloom unless Party mode; scrolling sign text removed.

## Still short of commercial runners
- Nurse arms and legs are now skinned (no joint seams); head, torso, hands and shoes are still primitive-built. Slide reads as a dive.
- Four skin tones, three hair styles, three builds; one face; no facial expressions beyond a menu blink.
- Hallway is one 24 m module repeating; no reception / ward / surgery level variety. Daylight windows and floor reflections are painted, not simulated.
- Body-vessel floor is plain.
- City buildings are boxes with repeated window texture; ambulance front is simpler than its rear.
- Gate signs crowd the hero just before the pass.
- No 0.5x/1x/1.5x speed names.
- DRILLS cards, interactive drag/hotspot items and phone-call interruptions are not in the game bank.
- Not tested on real GPU hardware or a real phone; frame rate unmeasured.

## Question bank (all chapters filter)
| Chapter | A/B/C gate | ? token / boss | Total |
|---|---|---|---|
| 50 | 60 | 318 | 378 |
| 51 | 41 | 285 | 326 |
| 21 | 62 | 355 | 417 |

## Added 12/4 (second round)
Coin trails (+10 each, no heart or streak effect); question import (JSON/CSV/TXT/paste, max 220-char question, 90-char answer, one correct + 2 or more wrong, 200 per set, 600 total, key n316e4:runimport v1);
Hint Beacon (rules out one wrong answer; hinted correct scores half); Extra Shield (absorbs the next wrong-answer heart); volume; fullscreen with CSS fallback.
