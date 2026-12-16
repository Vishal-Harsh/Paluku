# Offline speaking release • 16 December 2026

Tested the installed app in fresh headless Edge profiles on Windows. All reported results below are from this release. Earlier reports and counts below are historical.

- zip-test.cjs opened a fresh extraction of Paluku-Voice.zip with networking disabled, loaded the voice model, transcribed the first reply, found all 48 lessons, six missions and 342 audio keys, and observed no HTTP requests.
- maya-test.cjs used Edge's virtual microphone with a synthetic Telugu WAV through the capture, WebM decoding, local recognition and assessment path. It accepted Baagaa unnaanu. Actual audio inputs for Pani chestunnaaru and Pani chestunnaanu triggered a ru/nu correction and an accepted match respectively. Silence, requested help and skipped tests did not earn independent spoken passes. Checked nine varied replies, 24 conversation starting points with eight scripted turns each, name handling, corrections, a question, unknown input, the story path, and no text form on spoken tests.
- voice-bench.cjs passed 41 of 48 synthetic clips through an independent first-pass recognition and matching check. Seven mismatches remained for Arthamaindi, Naaku idli ishtam, Office ki veltunnaanu, Oka ticket ivvandi, Rendu ticketlu ivvandi, Raanu and Traffic valla aalasyamaindi. This is not a human recognition rate. Input and synthesis errors both affect the result. The same recognizer helped select audio takes, so this check cannot establish naturalness or pronunciation correctness.
- Six scenario tests with four supplied responses each passed through the transcript handler. These 24 responses were simulated. Story duration measures recorded spans and is not evidence of coherent or fluent speech.
- Existing regression suites passed. class-test.cjs exercised 383 practice checks and 48 recall items. teacher-test.cjs exercised 139 earlier exercises. test.cjs exercised 900 original graded tasks. All 342 audio entries decoded. click.cjs verified backup/restore and spoke through no real microphone. spoken-test.cjs and voice-test.cjs exercised earlier recall and simulated transcripts.
- NOT TESTED with a human learner, the user's microphone, varied room noise, other accents, physical mobile hardware or weeks of independent conversation. No native-speaker review. No phoneme-level diagnosis. The dialogue engine is rule-based and may misunderstand unsupported sentences. The app cannot certify fluency.

# Hindi speaking release • 16 December 2026

All runs used new headless Edge profiles. The older report below is historical. This version includes recorded synthetic examples and narrated stories. Counts from different suites overlap and should be read separately.

| Suite | Result |
|---|---|
| node class-test.cjs | Passed 48 lessons. 144 teaching screens, 383 regular checks and 48 checkpoint items. Tested all 24 starting topics over six turns each, eight sound contrasts, letter examples, alternative answers, out-of-scope replies, targeted correction, saved completion and resume. Tested in a 375px viewport. No overflow on lesson screens. |
| node voice-test.cjs | Passed 120 simulated Telugu transcripts on each of index.html and Paluku.html. Tested incorrect ending feedback, recognition unavailable, learner questions, personalised reply, lesson resume via backup, speaking progress, and offline player selection on 72 story lines. |
| node teacher-test.cjs | Older guided section passed 139 checks and 70 text lines. Browser decoded 275 audio keys, 0.936 to 3.276 seconds per MP3. Some keys share the same take. |
| node click.cjs Paluku.html | Passed actual interaction through legacy greeting lesson 13/13, JSON download and reimport, reload, theme and search. |
| node spoken-test.cjs | Passed 78 model lines and 78 recall turns for 13 older exchanges. |
| node test.cjs | 828 unit exercises and 72 level-test answers passed. Includes XP, progress, streak freeze and review interval checks. |

The new class test combines direct browser clicks on the first lesson with programmatic interaction for full course coverage. It intentionally reverses the first answer, tests “Nenu chaduvutunnanu” and checks the follow-up question. Most automated checks use the app's own data to verify behaviour. They cannot independently certify Telugu grammar. Screenshots saved as hindi-mobile.png, hindi-line.png and hindi-desktop.png.

Audio decoding, non-silence and normal/slow playback tested. Several examples were checked by ear including the opening two topics. Selected alternate takes for unclear words. Actual personal microphone recognition, real phone hardware, full native linguistic validation and multi-week retention — NOT TESTED. Recording was exercised with a synthetic microphone. Speech recognition tests supplied transcripts directly to the browser event handler. No acoustic pronunciation score is claimed.

# Offline Edge checks • 16 December 2026

Tested with Node and playwright-core in fresh headless Microsoft Edge profiles against a local file. Reproduce in the development folder with node test.cjs followed by node click.cjs. The current tests run against all 12 units without rewriting the course.

| Check | Result |
|---|---|
| Unit 1 sample before expansion | 69 graded tasks passed |
| Full build, each unit added in order | 12 × 69 = 828 graded tasks passed |
| A1, A2, B1 final tests | 3 × 24 = 72 passed |
| Total for complete build | 900 passed. Sample counted once. 36 self-reported speaking prompts excluded |
| Answer coverage | Every regular key was submitted. Checked choice inclusion, word-bank construction, several keys against course fields and Latin typed forms. Automatic checks share the course source and cannot establish linguistic accuracy |
| Placement, unlocks and failed tests | Correct run reached 60 slots, all-wrong unit test stayed locked. Placement passed all 24 items |
| Speech | 296 word, phrase and chart inputs checked for text routing with simulated speech dispatch. No playable files or external audio links. Edge reported no Telugu voice. Text fallback worked. Voice quality, word timing and microphone recognition remain unverified |
| Progress | XP, reload with 60 completions, wrong-answer review, gap schedule 1/3/7/14/30, synthetic missed day and freeze, goal reached, progress and league rendering passed. Time counted during a live lesson |
| Phone-width clicks | 375px. Opened tracing, used story controls, completed first lesson 13/13 including matching, bank and typing. Actual JSON download and reimport preserved 67 XP, 1 completion and recorded seconds. Mother search returned అమ్మ. Theme toggle passed |
| Presentation | Inspected desktop and narrow Edge screenshots. All unit notes, chart dialogs and all six dialogue lines per story opened. No physical phone, paper printer, external clipboard, accessibility audit, multi-week real use or cross-browser verification |

The 900 count covers the normal path. Random distractors, every alternative spelling, optional branches and visual accuracy of all animations were not exhaustively tested. English grading uses model wording with limited variants. A correct paraphrase can be rejected.

Portable speaking path tested in headless Edge at 375px via spoken-test.cjs. 78 model lines and 78 hidden-answer rounds, review priority, Roman Hindi search and 416 XP after reload passed. Recording UI produced an audio element with a synthetic microphone. Real sound and pronunciation are unverified.




