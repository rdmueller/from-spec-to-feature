# From spec to feature

**[Watch the film](https://rdmueller.github.io/from-spec-to-feature/)** · [To take home](https://rdmueller.github.io/from-spec-to-feature/take-home.html) · [Sources and raw data](https://rdmueller.github.io/from-spec-to-feature/sources.html) · [Speaker's guide](https://rdmueller.github.io/from-spec-to-feature/guide.html)

[![An anchor on the sea floor, held by a red thread. Headline: Tools drift, names hold](share.jpg)](https://rdmueller.github.io/from-spec-to-feature/)

Spec-driven agentic coding with semantic anchors, for JavaLand (2 March 2027) and JCON Europe (29 April 2027). A talk about AI is submitted half a year before it is given, and tools do not wait that long. So this one asks what you can still rely on when everything drifts. Three things hold for every model: it knows the methods, so a name is enough (**semantic anchors**). It does not know you, so write down what your words mean in every project (**semantic contracts**). It makes mistakes, fewer and fewer, so check them (**correction loops**). The example is a library that lends chainsaws.

One page, two ways to use it:

- **Film.** Twenty-seven minutes in German, twenty-six in English, narrated by Ralf ex Machina, the cloned voice of the speaker, with music. `T` switches music and sounds off, the voice stays.
- **Stage.** The same scenes, but each one waits for a click, the speaker talks, and the machine talks back. There are four versions:

| Version | Link | Scenes | Plan | Slot |
|---|---|---|---|---|
| Long, for JavaLand | `?stage=long` | 34 | 95 min | 100 min |
| Long, with the clock | `?stage=long-clock` | 32 | 91 min | 100 min |
| Short, for JCON | `?stage=short` | 23 | 40 min | 45 min |
| Short, with the clock | `?stage=short-clock` | 24 | 40 min | 45 min |

`&lang=en` starts in English. The film and the long version show the whole way with the chainsaw: the spec, the test that fails, the feature, the checks, and old code that never had a spec. The versions with the clock play a second small program through, from the first question to the green test, including the crash demo. The start page has a switch for it. The minutes are calculated from the recordings and the notes (`js/plan.js`), not rehearsed. Where a title would give the answer away, it asks first.

**A dialogue on stage.** Ralf ex Machina interrupts the false ending, claims three times to be done, and insists that it always sticks to the rules, almost always. The speaker says a sentence and clicks, the machine answers; a click while it is talking cuts it short. Pictures that move have their sounds, there is no music. `T` switches all of it off, and the clicks for the machine disappear with it. The lines are in `js/dialog.js`.

**Your time on stage.** Enter the end of your slot on the start page, on stage with `E` and four digits, or in the link as `&end=14:45`. The speaker's window then counts to that end and says how much time you have to spare or how much to cut: a late start does not move the next speaker. Without an end it counts from your first click.

The slide has a small sign for you next to its number: a dot means keep going, fast forward with a 3 means that three minutes have to go, pause with a 3 means that you are three minutes ahead and can slow down. The time for questions is not counted as ahead. `U` hides the sign.

| Key on stage | Action |
|--------------|--------|
| `→` / `←`, `Space`, page keys of a presenter | Next / previous step |
| `N` / `P` | Speaker's guide in the page / in a window of its own, with the plan and your time |
| `O` | Overview, click a scene to jump there |
| `U` | Hide or show the sign for your pace |
| `E`, then `1445` | The end of your slot is 14:45. `E` and `Enter` forgets it |
| `T` / `C` | Dialogue and sounds on or off / captions for the machine |
| `V` | The machine speaks this scene, as in the film |
| `B` / `F` / `L` | Black / fullscreen / language |

**The live demo** is one field in every version except the short one with the clock. Type a term from the audience and press `Enter`: [claude.ai](https://claude.ai) opens with the question filled in. Send it, tap the sound wave symbol, and Claude tells the room. Without a network, `Enter` shows 18 recorded runs per term instead. `Esc` leaves the field, so that the keys above work again.

**The crash demo** belongs to the versions with the clock. It is a small Java program, `crash-demo.jar`, linked from the guide and from *To take home*. It runs two clocks that the same model wrote, one without a spec and one with it, each in a process of its own. The space bar starts both, kills them (`kill -9`) and launches them again: one is back at 45:00, the other goes on. The slide plays a recorded run, in case Java fails on stage. `sh crash/build.sh` builds the file. It is in the repository, with its sources inside, and a test checks that they are up to date.

**The speaker's guide** has an example, a question for the room, a bridge, a story of the speaker's own or an idea for one, and something to drop for each scene. The plan has time for some of the questions and stories, the others are marked as spares. The stage shows the guide with `N` and `P`, the page [Speaker's guide](https://rdmueller.github.io/from-spec-to-feature/guide.html) in one piece, with a checklist for the demo.

Circles are handles: drag them to move the noise or the initial error.

**Talk it over.** At the end of the film and on *To take home* there is a [TalkItOver](https://raifdmueller.github.io/talkitover/) button. It hands the talk to the viewer's own Claude or ChatGPT, which then asks what they want to use it for. On stage, the last slide has a QR code to that page. What the LLM reads is in `text/`, written from the talk by `node tools/texts.mjs`; a test fails when it is out of date. A link with `?from=95` opens the film at second 95.

**Without a network:** the page [To take home](https://rdmueller.github.io/from-spec-to-feature/take-home.html) saves the whole talk as one file. `node tools/bundle.mjs` writes the same file to `dist/`.

## What is real

- **The run and the interviews.** `Implement UC-3.` is a recorded run of Claude Code, one of ten, and the test on the slide is the one it wrote. The fifteen interviews in which the model asks about the missing rule, and the fifteen with the purpose, are in `data/interview`.
- **The measurements.** Ten models from six vendors, nine prompts, three runs each. The prompts and the counting are code in [`evals/`](evals/README.md), all 270 answers are in `data/`, and a test compares them with the numbers on the slides. More evals ask whether rule and check have to agree, what the tool already brings along, how many tokens a contract costs, what a single contract does, whether one adds content as well (in our small tasks it does not), and whether a different wording helps (sometimes).
- **The twenty runs** of four frameworks and plain Claude Code are the speaker's own measurement and not published.
- **The clock.** `example/` is the Java project as the workflow left it: interview, spec, ADRs, code, 121 tests, the records of three reviews. The stage quotes from these files.
- **The sources.** [Sources and raw data](https://rdmueller.github.io/from-spec-to-feature/sources.html) lists them statement by statement and says what the film simplifies. [To take home](https://rdmueller.github.io/from-spec-to-feature/take-home.html) has the project file, the prompts and the anchors.

## How it is made

Every scene is a function of the seconds since each of its cues. In the film the narration fires the cues, on stage the click does, so there is one set of scenes and both can run backwards. The red thread is one line of 200 points that every scene only bends into shape.

The music is computed in the browser, from the same cues. Its tune breaks off at the false ending and only reaches its last chord with the last words of the film. Where the channel is noisy, notes come out wrong. A sound is only there when something in the picture moves, and the music stays 15 dB or more below the voice. The stage has no music. It plays the sounds of a cue when the speaker clicks, taken from the same score.

```
js/script.js           narration in two languages, with cues
js/clock.js            the text of the scenes with the clock
js/dialog.js           what the machine says on stage, and the sentence of the speaker before it
js/scenes/             the scenes; deep.js and harness.js hold those that only the stage shows
js/notes.js            the speaker's guide and the minutes; guide.js shows it as a page
js/plan.js             how long each scene needs, checked against the plan
js/sets.js             which scenes each stage shows, and what the speaker says instead of the narrator
js/engine.js           scenes, transitions, handles
js/thread.js           the red thread
js/world.js            boats, sea and anchors (three.js); places.js has the library and the road
js/score.js            music and sounds of the film
js/sound.js            plays narration, score, and on stage the lines and sounds of a click
js/data.js             the results behind the strips and dots
evals/                 the evals: prompts, runs, counting
js/stage-clock.js      the clock on the slides, checked against the examples in the specification
js/crash-log.js        a recorded run of the crash demo, played by the slide
crash/                 the crash demo: two answers of the measurement, unchanged, and the window around them
js/bundle.js           packs the talk into one file, in the browser and in Node
js/rail.js             the line above the title in the third part: which question is being answered
js/ask.js              the button for the viewer's own LLM: its prompt and the files it names
tools/texts.mjs        writes these files to text/
tools/narrate.mjs      records the narration
```

To change the narration, edit `js/script.js` and run the tool with your own key:

```bash
ELEVENLABS_API_KEY=... node tools/narrate.mjs --verify
```

There are no marks for emphasis: the model exaggerates them. If a take sounds wrong, `seed` in the script picks another one.

## Run it locally

The site is static and has no build step:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The tests need nothing but Node:

```bash
node --test tests/*.test.mjs
```

## Where it comes from

The talk grew up in [retro-video-demo-new](https://github.com/rdmueller/retro-video-demo-new), next to the films about the history of video games that its stories mention. Its history came along. An earlier version is [still there to compare](https://rdmueller.github.io/retro-video-demo-new/talk-v1/).

## Credits

- [three.js](https://threejs.org/) (MIT license, see `vendor/THREE-LICENSE`) and [TalkItOver](https://github.com/raifdmueller/talkitover) (MIT license, in the head of `vendor/talkitover.js`).
- [Atkinson Hyperlegible Next and Mono](https://github.com/googlefonts/atkinson-hyperlegible-next) (SIL Open Font License, see `fonts/LICENSE`).
- The narration is a cloned voice, used with the speaker's consent and synthesised with [ElevenLabs](https://elevenlabs.io/). Music and sounds are computed in the browser.
