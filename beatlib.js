// Ready-made beats and loops, written as notes and played by the app's own instruments. All music here is original.
//
// Every beat is written in C (minor unless `major`) and moved to its key when it is used. Only notes of that key are allowed, so a tuned voice always lands
// on a note of the beat. tests/beatlib.js checks this, and the rest of the rules below.
//
// Notes: bars are split by "|", "=3" repeats bar 3 of the same line. In a bar, "4:g5+c6-3!" is step 4 (of 16), those notes together, 3 steps long, accented; "?" is
//        soft. Without a length a note lasts until the next one. Without a step it starts the bar.
// Bass:  the same, but with semitones above the root of the bar's chord instead of note names, so a bass line can follow the chords of any song. "~" bends the note before to there instead of playing a new one.
// Drums: one row per sound, 16 steps a bar. x hit, X accent, o soft, 2 3 4 that many hits inside the step, t three hits over two steps.
// Parts: play  [sound id, and for a recorded one the synth sound that steps in when its recording can't be downloaded]. Drums play the kit `kit`; swing is the pattern's. "lead.v" is the thinner version for verses, where the voice needs the room.
// Arr:   section, bars, then the parts that play ("*" = every part, without the .v versions).
const READY = [
  { id: "night-bus", name: "Night bus", mood: "Dark trap", bpm: 142, key: 6, kit: "midnight", c: 0, mix: { drums: 1.12, bass: .41, lead: .39, keys: .46, pad: .22 }, chords: "c c ab g c c f g",
    drums: { k: "X......x..x..... x......x..x...x. X......x..x..... x.....x...x..x.. =1 =2 X......x..x..... x..x..x...x.....", c: "........X.......", s: "................ ..............o. ................ .............o..", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.2.x. x.x.x.x.x.x.x.x. x.x.t.x.x.x.x.34 =1 =2 x.x.x.2.x.x.t.x. x.x.x.x.x.2.3.4.", o: "................ ................ ..............x. ................" },
    drumsV: { k: "X......x..x..... x......x..x...x.", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.2.x. =1 x.x.x.x.x.x.t.x." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-6 7:0-2 10:0-5 | 0:0-6 7:0-2 10:0-3 14:-2-2 | 0:0-6 7:0-2 10:0-5 | 0:0-5 6:0-3 10:12~-3 13:0~-3 | =1 | =2 | =3 | 0:0-3 3:0-3 6:0-3 10:0-6" },
      lead: { play: ["moonstone"], notes: "0:eb6! 3:d6 6:c6 8:g5-6 | 0:eb6 3:d6 6:c6 8:d6 12:g5 | 0:eb6! 3:c6 6:ab5 8:g5-6 | 0:d6 3:bb5 6:g5 8:ab5 12:bb5 | =1 | 0:eb6 3:d6 6:c6 8:g6! 12:f6? | 0:eb6 3:c6 6:ab5 8:c6 10:ab5 12:f5 | 0:g5-6 8:d6? 12:bb5?" },
      "lead.v": { notes: "0:eb6 3:d6 6:c6 8:g5-6 | | 0:eb6? 3:c6? 6:ab5-6 | | =1 | | 8:c6? 10:ab5? 12:f5? | 0:g5-8" },
      keys: { play: ["felt", "vhs"], notes: "0:c4-6 6:g4-2 8:eb4-8 | 0:c4-6 6:g4-2 8:d4-8 | 0:ab3-6 6:eb4-2 8:c4-8 | 0:g3-6 6:d4-2 8:bb3-8 | =1 | =2 | 0:f3-6 6:c4-2 8:ab3-8 | 0:g3-6 6:d4-2 8:g4-8" },
      pad: { play: ["choir", "machine-angels"], notes: "c4+eb4+g4? | c4+g4? | c4+eb4+ab4? | bb3+d4+g4? | =1 | =2 | c4+f4+ab4? | =4" }
    }, arr: "Intro 4 lead.v pad; Hook 8 *; Verse 16 drumsV bass lead.v pad; Hook 8 *; Verse 8 drumsV bass keys; Break 4 lead pad; Hook 8 *; Outro 4 lead.v pad" },

  { id: "empty-room", name: "Empty room", mood: "Sad guitar, melodic", bpm: 150, key: 9, kit: "backseat", c: 1, mix: { drums: 1.15, bass: .44, lead: .45, bell: .35, pad: .23 }, chords: "ab bb c c ab bb eb g",
    drums: { k: "X.........x..... x.....x...x..... X.........x..x.. x.....x...x..... =1 =2 =3 x.........x..x..", c: "........X.......", r: "................ .............o..", h: "x.x.x.x.x.x.x.x. x.x.x.2.x.x.x.x. x.x.x.x.x.x.x.2. x.x.t.x.x.x.x.x. =1 =2 =3 x.x.x.x.x.t.3.4.", o: "................ ................ ................ ..............x." },
    drumsV: { k: "X.........x..... x.....x...x.....", c: "........X.......", h: "x...x...x...x... x...x...x...x.2." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-9 10:0-5 | 0:0-5 6:0-3 10:0-6 | 0:0-9 10:0-3 13:0-3 | 0:0-5 6:0-3 10:0-3 14:-2-2 | =1 | =2 | =3 | 0:0-9 10:0-2 13:12~-3" },
      lead: { play: ["clean-electric", "dew"], notes: "0:ab3! 2:eb4 4:g4 6:c5! 8:bb4 10:g4 12:eb4 14:g4? | 0:bb3! 2:f4 4:bb4 6:d5! 8:c5 10:bb4 12:f4 14:bb4? | 0:c4! 2:g4 4:bb4 6:eb5! 8:d5 10:bb4 12:g4 14:bb4? | 0:c4! 2:g4 4:c5 6:d5! 8:g4 10:c5 12:d5-4 | =1 | =2 | 0:eb4! 2:bb4 4:d5 6:g5! 8:f5 10:d5 12:bb4 14:d5? | 0:g3! 2:d4 4:g4 6:bb4! 8:d5 10:bb4 12:f4 14:g4?" },
      "lead.v": { notes: "0:ab3+eb4-6 6:c5-10 | 0:bb3+f4-6 6:d5-10 | 0:c4+g4-6 6:eb5-10 | 0:c4+g4-8 | =1 | =2 | 0:eb4+bb4-6 6:g5-10 | 0:g3+d4-8" },
      bell: { play: ["ice-palace"], notes: " | 8:f6 12:d6 | | 4:g5 8:c6 12:d6 | | 8:f6 12:g6 | | 6:d6-4 10:bb5-6" },
      pad: { play: ["strings", "paper-strings"], notes: "c4+eb4+g4? | bb3+d4+f4? | bb3+eb4+g4? | c4+eb4+g4? | =1 | =2 | =3 | bb3+d4+g4?" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass lead.v pad; Break 4 lead pad; Hook 8 *; Outro 4 lead" },

  { id: "weightless", name: "Weightless", mood: "Spacey, slow and deep", bpm: 130, key: 4, kit: "snowfall", c: 2, mix: { drums: 1.34, bass: .48, lead: .58, pad: .2, top: .22, keys: .43 }, chords: "c c ab ab f f eb bb",
    drums: { k: "X.........x..... ................ X......x........ ..........x..... X.........x..... ................ X......x........ ..........x..x..", s: "........x.......", h: "..x...x...x...x. ..x...x...x..2x. ..x...x...x...x. ..x...x...t...x.", o: "................ ................ ................ ....x..........." },
    drumsV: { k: "X.........x..... ................ X......x........ ................", s: "........x.......", h: "..x...x...x...x." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-14 | 10:0-5 | 0:0-6 7:0-8 | 10:0-3 13:7~-3 | 0:0-14 | 10:0-5 | 0:0-6 7:0-8 | 10:0-3 13:0-3" },
      lead: { play: ["zero-g"], notes: "4:g5 7:d6 10:c6-6! | 6:bb5? 9:g5-7 | 4:g5 7:eb6 10:d6-6! | 6:c6? 9:g5-7 | 4:ab5 7:eb6 10:c6-6! | 6:g5? 9:f5-7 | 4:bb5 7:g6 10:f6-6! | 6:d6? 9:c6-7" },
      "lead.v": { notes: "10:c6-6? | | 10:d6-6? | | 10:c6-6? | | 10:f6-6? | 9:c6-7?" },
      pad: { play: ["velvet"], notes: "bb3+d4+eb4+g4-32 | | g3+c4+eb4+g4-32 | | ab3+c4+eb4+g4-32 | | g3+bb3+d4+f4-16 | f3+bb3+c4+d4-16" },
      top: { play: ["choir", "machine-angels"], notes: " | 8:g5-8 | eb5-24 | | | 8:c5-8 | 0:bb4-16 | 0:d5-12" },
      keys: { play: ["felt", "vhs"], notes: "0:c4 2:g4 4:bb4 6:d5-10? | | 0:ab3 2:eb4 4:g4 6:c5-10? | | 0:f3 2:c4 4:ab4 6:eb5-10? | | 0:eb4 2:g4 4:bb4 6:d5-10? | 0:bb3 2:f4 4:c5-12?" }
    }, arr: "Intro 8 lead.v pad; Hook 8 *; Verse 16 drumsV bass lead.v pad; Hook 8 *; Verse 8 drumsV bass keys; Hook 8 *; Outro 4 keys pad" },

  { id: "sorry-again", name: "Sorry again", mood: "Heartbroken piano", bpm: 138, key: 11, kit: "round80", c: 5, mix: { drums: 1.21, bass: .44, lead: .48, keys: .33, pad: .24, bell: .3 }, chords: "f c ab bb f c ab g",
    drums: { k: "X.....x...x..... x.........x..... X.....x...x..x.. x.........x..... =1 =2 =3 x.......x.x.....", c: "........X.......", r: "................ ...o............", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.xxx.x. x.x.x.x.x.x.t.x. x.x.2.x.x.x.x.x. =1 =2 =3 x.x.x.x.x.x.3.4.", o: "................ ................ ................ ......x........." },
    drumsV: { k: "X.....x...x..... x.........x.....", c: "........X.......", h: "x...x...x...x... x...x...x.x.x..." },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-6 6:0-3 10:0-6 | 0:0-9 10:0-6 | 0:0-6 6:0-3 10:0-3 13:0-3 | 0:0-9 10:0-3 14:0-2 | =1 | =2 | =3 | 0:0-8 8:0-2 10:12~-3 13:0~-3" },
      lead: { play: ["felt", "vhs"], notes: "0:c5-4 4:ab4-2 6:c5-2 8:eb5-6! 14:d5-2 | 0:c5-4 4:g4-2 6:bb4-2 8:c5-8 | 0:c5-4 4:ab4-2 6:c5-2 8:eb5-4! 12:g5-4! | 0:f5-6 6:eb5-2 8:d5-8 | =1 | 0:c5-4 4:g4-2 6:c5-2 8:g5-8! | 0:ab5-4! 4:g5-2 6:eb5-2 8:c5-6 14:eb5-2 | 0:d5-6 6:c5-2 8:bb4-8" },
      "lead.v": { notes: "8:eb5-6? 14:d5? | 0:c5-8? | 8:eb5-4? 12:g5-4? | 0:f5-6? 6:d5-8? | =1 | =2 | 8:c5-6? 14:eb5? | 0:d5-8?" },
      keys: { play: ["felt", "vhs"], notes: "0:f3+c4+ab4-8 8:c4+eb4+ab4-8 | 0:c3+g3+eb4-8 8:g3+c4+eb4-8 | 0:ab3+eb4+g4-8 8:c4+eb4+g4-8 | 0:bb3+d4+f4-8 8:bb3+f4+bb4-8 | =1 | =2 | =3 | 0:g3+d4+f4-8 8:bb3+d4+f4-8" },
      pad: { play: ["strings", "paper-strings"], notes: "f4+ab4+c5? | eb4+g4+c5? | eb4+g4+c5? | f4+bb4+d5? | =1 | =2 | =3 | d4+g4+bb4?" },
      bell: { play: ["moonstone"], notes: " | 10:g6 12:eb6 14:c6 | | 10:f6 12:d6 14:bb5 | | 10:eb6 12:g6 | | 8:d6-8" }
    }, arr: "Intro 4 lead keys; Hook 8 *; Verse 16 drumsV bass lead.v keys; Hook 8 *; Verse 8 drumsV bass keys; Break 4 lead pad; Hook 8 *; Outro 4 lead keys" },

  { id: "overtime", name: "Overtime", mood: "Loud and fast", bpm: 160, key: 2, kit: "redroom", c: 7, mix: { drums: .97, bass: .32, lead: .39, pad: .17, top: .22 }, chords: "c c ab bb c c ab bb",
    drums: { k: "X..x..x.x..x..x. x..x..x.x..x.... X..x..x.x..x..x. x..x..x.x.x.x.x. =1 =2 =3 x..x..x.x.......", c: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.x.2.2. =1 =2 =3 x.x.x.x.2.2.3.4.", o: "..x............. ................" },
    drumsV: { k: "X..x..x.x..x.... x..x..x.x..x..x.", c: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["blown-out"], notes: "0:0-3 3:0-3 6:0-2 8:0-3 11:0-3 14:0-2 | 0:0-3 3:0-3 6:0-2 8:0-3 11:0-5 | =1 | 0:0-3 3:0-3 6:0-2 8:0-4 12:12~-2 14:0~-2 | =1 | =2 | =1 | 0:0-3 3:0-3 6:0-2 8:0-8" },
      lead: { play: ["red-eye"], notes: "0:c5! 2:eb5 3:g5 6:c6 8:bb5! 11:g5 14:eb5 | 0:c5! 2:eb5 3:g5 6:c6 8:d6! 11:bb5 14:g5 | 0:ab4! 2:eb5 3:g5 6:c6 8:bb5! 11:g5 14:eb5 | 0:bb4! 2:f5 3:bb5 6:d6 8:f6! 11:d6 14:bb5 | =1 | =2 | =3 | 0:bb4! 2:f5 3:bb5 6:d6 8:g6-3! 11:f6-5" },
      "lead.v": { notes: "0:c5 3:g5 6:c6-6 | | 0:ab4 3:g5 6:c6-6 | | 0:c5 3:g5 6:c6-6 | | 0:ab4 3:g5 6:c6-6 | 0:bb4 3:f5 6:d6-6" },
      pad: { play: ["skyline"], notes: "c4+eb4+g4 | c4+eb4+g4 | c4+eb4+ab4 | d4+f4+bb4 | =1 | =1 | =3 | =4" },
      top: { play: ["machine-angels"], notes: "g5-16 | bb5-16 | c6-16 | bb5-16 | g5-16 | d5-16 | eb5-16 | f5-16" }
    }, arr: "Intro 4 lead.v pad; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass pad; Break 4 lead top; Hook 12 *; Outro 4 lead.v" },

  { id: "cold-block", name: "Cold block", mood: "Drill", bpm: 144, key: 0, kit: "estate", c: 4, mix: { drums: 1.27, bass: .47, lead: .44, low: .38, pad: .29, top: .22 }, chords: "c c ab g c c f g",
    drums: { k: "X.....x....x.... x.....x...x..... X.....x....x.... x..x......x..... =1 =2 =3 x.....x.........", s: "........X....... ............X...", r: "......o.......o. ...o......o.....", h: "x..x..x.x..x..x. x..x..x.x..x.2x. x..x..x.x..x..x. x..x..t.x..x..x. =1 =2 =3 x..x..x.x..x3.4.", o: "................ ..............x." },
    drumsV: { k: "X.....x....x.... x.....x...x.....", s: "........X....... ............X...", h: "x..x..x.x..x..x. x..x..x.x..x..x." },
    parts: {
      bass: { play: ["door-knock"], notes: "0:0-6 6:0-4 11:0-5 | 0:0-6 6:12~-4 10:0~-6 | 0:0-6 6:0-4 11:7~-2 13:0~-3 | 0:0-3 3:0-6 10:12~-3 13:0~-3 | =1 | =2 | 0:0-6 6:0-4 11:0-5 | 0:0-6 6:12~-3 9:0~-7" },
      lead: { play: ["grand", "vhs"], notes: "0:c5! 3:g4 6:eb5-4! 11:d5 13:c5 | 0:c5! 3:g4 6:g5-4! 11:f5 13:eb5 | 0:eb5! 3:c5 6:ab4-4! 11:c5 13:eb5 | 0:d5! 3:bb4 6:g4-4! 11:bb4 13:d5 | =1 | =2 | 0:ab5! 3:f5 6:c5-4! 11:eb5 13:f5 | 0:g5! 3:d5 6:bb4-8!" },
      "lead.v": { notes: "0:c5 3:g4 6:eb5-6 | | 0:eb5 3:c5 6:ab4-6 | | =1 | | 0:ab5? 3:f5? 6:c5-6? | 0:g4-8" },
      low: { play: ["grand", "vhs"], notes: "0:c3+c4-10 | 0:c3+c4-10 | 0:ab2+ab3-10 | 0:g2+g3-10 | =1 | =1 | 0:f2+f3-10 | =4" },
      pad: { play: ["strings", "paper-strings"], notes: "eb4+g4? | eb4+g4? | c4+ab4? | bb3+g4? | =1 | =1 | c4+ab4? | d4+bb4?" },
      top: { play: ["choir", "machine-angels"], notes: "0:g5-8 8:eb5-8 | c5-16 | 0:eb5-8 8:ab5-8 | g5-16 | 0:g5-8 8:eb5-8 | c5-16 | 0:c5-8 8:f5-8 | d5-16" }
    }, arr: "Intro 4 lead low; Hook 8 *; Verse 16 drumsV bass lead.v pad; Hook 8 *; Verse 16 drumsV bass low; Break 4 pad top; Hook 8 *; Outro 4 lead.v low" },

  { id: "crooked-smile", name: "Crooked smile", mood: "Evil, bouncy", bpm: 134, key: 5, kit: "titan", c: 3, mix: { drums: 1.14, bass: .43, lead: .43, bell: .55, pad: .23 }, chords: "c c c ab c c f g",
    drums: { k: "X..x......x..... x..x....x.x..... X..x......x..... x..x......x.x... =1 =2 =3 x..x..x...x.....", c: "........X.......", s: "............o... ................", h: "x.xxx.x.x.xxx.x. x.xxx.x.x.x.t.x. x.xxx.x.x.xxx.x. x.x.2.x.x.x.x.3. =1 =2 =3 x.xxx.x.x.2.2.4.", o: "......x......... ................" },
    drumsV: { k: "X..x......x..... x..x......x.....", c: "........X.......", h: "x.xxx.x.x.xxx.x. x.xxx.x.x.x.t.x." },
    parts: {
      bass: { play: ["short-fuse"], notes: "0:0-3 3:0-6 10:0-5 | 0:0-3 3:0-5 8:0-2 10:0-3 13:-2-3 | =1 | 0:0-3 3:0-6 10:0-2 12:0-4 | =1 | =2 | =1 | 0:0-3 3:0-3 6:0-3 10:12~-2 12:0~-4" },
      lead: { play: ["grand", "vhs"], notes: "0:c4! 2:c4? 3:eb4 6:d4 8:c4! 10:g4 12:f4 14:eb4 | 0:c4! 2:c4? 3:eb4 6:d4 8:g3-6! | 0:c4! 2:c4? 3:eb4 6:d4 8:c4! 10:g4 12:ab4 14:g4 | 0:ab4! 3:g4 6:eb4 8:c4-6! | =1 | =2 | 0:f4! 2:f4? 3:ab4 6:g4 8:f4! 10:c5 12:ab4 14:f4 | 0:g4! 3:f4 6:d4 8:g3-6!" },
      "lead.v": { notes: "0:c4 2:c4? 3:eb4 6:d4 8:c4-4 | | 0:c4 2:c4? 3:eb4 6:d4 8:c4-4 | 0:ab3-6 | =1 | | 0:f4 2:f4? 3:ab4 6:g4 8:f4-4 | 0:g3-6" },
      bell: { play: ["haunted-toy"], notes: "8:g6 11:eb6 14:c6 | | 8:g6 11:ab6 14:g6 | | 8:g6 11:eb6 14:c6 | 0:d6-8 | 8:ab6 11:f6 14:c6 | 0:d6-8" },
      pad: { play: ["choir", "machine-angels"], notes: "c4+g4? | c4+g4? | c4+eb4+g4? | c4+eb4+ab4? | =1 | =1 | c4+f4+ab4? | bb3+d4+g4?" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass lead.v pad; Break 4 bell pad; Hook 8 *; Outro 4 lead.v" },

  { id: "soft-launch", name: "Soft launch", mood: "Dreamy and bright", bpm: 148, key: 1, major: 1, kit: "candy", c: 6, mix: { drums: 1.22, bass: .43, keys: .23, lead: .61, pluck: .28 }, chords: "f e d g f e a a",
    drums: { k: "X.....x...x..... x..x......x..... X.....x...x..x.. x.........x..... =1 =2 =3 x..x..x...x.....", c: "........X.......", r: "..o.......o..... ................ ..o.......o..... ......o.........", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.2. x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x. =1 =2 =3 x.x.2.x.x.t.x.3.", o: "................ ..............x." },
    drumsV: { k: "X.....x...x..... x.........x.....", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.2." },
    parts: {
      bass: { play: ["short-fuse"], notes: "0:0-5 6:0-3 10:0-5 | 0:0-3 3:0-6 10:0-6 | 0:0-5 6:0-3 10:0-3 13:0-3 | 0:0-9 10:0-6 | =1 | =2 | 0:0-5 6:0-3 10:0-3 13:0-3 | 0:0-3 3:0-3 6:0-3 10:12~-2 12:0~-4" },
      keys: { play: ["night-keys", "vhs"], notes: "0:a3+c4+e4+g4-6 6:a3+c4+e4+g4-10? | 0:g3+b3+d4-6 6:g3+b3+d4-10? | 0:f3+a3+c4+e4-6 6:f3+a3+c4+e4-10? | 0:f3+a3+b3+e4-6 6:f3+a3+b3+e4-10? | =1 | 0:g3+b3+d4+g4-6 6:g3+b3+d4+g4-10? | 0:g3+b3+c4+e4-6 6:g3+b3+c4+e4-10? | 0:g3+c4+e4-10" },
      lead: { play: ["bells", "ice-palace"], notes: "0:e6! 2:g6 4:c7 7:b6 10:g6-6 | 0:d6! 2:g6 4:b6 7:a6 10:g6-6 | 0:c6! 2:e6 4:a6 7:g6 10:e6-6 | 0:d6 3:e6 6:b5-10 | =1 | 0:d6! 2:g6 4:b6 7:d7 10:b6-6 | 0:c7! 3:b6 6:g6 9:e6-7 | 0:d6 3:e6 6:c6-10" },
      "lead.v": { notes: "0:e6? 2:g6? 4:c7-8? | | 0:c6? 2:e6? 4:a6-8? | | 0:e6? 2:g6? 4:c7-8? | | 0:c7? 3:b6? 6:g6-8? | " },
      pluck: { play: ["dew"], notes: "10:c5 12:e5 14:g5 | 0:g5-4? | 10:a4 12:c5 14:e5 | 0:d5-4? | 10:c5 12:e5 14:g5 | 0:b5-4? | 10:g5 12:e5 14:c5 | 0:b4-4? 8:c5 10:e5 12:g5-4" }
    }, arr: "Intro 4 keys lead; Hook 8 *; Verse 16 drumsV bass keys lead.v; Hook 8 *; Verse 8 drumsV bass keys; Break 4 keys lead; Hook 8 *; Outro 4 keys" },

  { id: "slow-drive", name: "Slow drive", mood: "Late-night R&B", bpm: 124, key: 3, kit: "round80", c: 5, mix: { drums: 1.25, bass: .41, keys: .26, lead: .58, pad: .3 }, chords: "ab g c bb ab g c c",
    drums: { k: "X.....x......... x.........x..x.. X.....x...x..... x..........x.... =1 =2 =3 x......x..x.....", s: "........x.......", r: "................ ..............o.", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.xx x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x. =1 =2 =3 x.x.x.x.x.t.t.t.", o: "................ ......x........." },
    drumsV: { k: "X.....x......... x.........x.....", s: "........x.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.xx" },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-6 6:0-9 | 0:0-8 10:0-3 13:0-3 | 0:0-6 6:0-3 10:0-6 | 0:0-10 11:0-5 | =1 | =2 | =3 | 0:0-7 7:0-3 10:7~-3 13:0~-3" },
      keys: { play: ["night-keys", "vhs"], notes: "0:c4+eb4+g4+bb4-6 6:c4+eb4+g4-10? | 0:bb3+d4+f4+c5-6 6:bb3+d4+f4-10? | 0:bb3+eb4+g4+d5-6 6:bb3+eb4+g4-10? | 0:ab3+d4+f4+c5-14 | =1 | 0:bb3+d4+f4+bb4-6 6:bb3+d4+f4-10? | =3 | 0:bb3+eb4+f4+g4-14" },
      lead: { play: ["clean-electric", "dew"], notes: "8:eb5 10:g5 12:bb5! 14:g5 | 0:f5-6 6:d5-6 | 8:g5 10:bb5 12:c6! 14:bb5 | 0:g5-4 4:f5-8 | 8:eb5 10:g5 12:c6! 14:bb5 | 0:g5-3 3:f5-3 6:d5-8 | 4:eb5 6:f5 8:g5-4 12:bb4-4 | 0:c5-12" },
      "lead.v": { notes: "12:bb5? 14:g5? | 0:f5-8? | | | 12:c6? 14:bb5? | 0:g5-8? | | " },
      pad: { play: ["velvet"], notes: "g4+c5? | f4+bb4? | g4+bb4? | f4+c5? | =1 | =2 | =3 | g4+c5?" }
    }, arr: "Intro 4 keys lead; Hook 8 *; Verse 16 drumsV bass keys lead.v; Hook 8 *; Verse 8 drumsV bass keys; Break 4 keys pad; Hook 8 *; Outro 4 keys" },

  { id: "turnstile", name: "Turnstile", mood: "Jersey club bounce", bpm: 140, key: 8, kit: "nineclub", c: 7, mix: { drums: 1.11, bass: .4, keys: .23, lead: .34, pad: .24 }, chords: "ab bb c c ab bb c eb",
    drums: { k: "X...x...x..x..x. x...x...x..x..x. X...x...x..x..x. x...x...x..x..x. =1 =2 =3 x...x...x.x.x.x.", c: "....x.......x...", r: "..o..o....o..o.. ..o..o....o.....", h: "..x...x...x...x. ..x...x...x...x. ..x...x...x...x. ..x...x...x.2.x.", p: "x.xxx.xxx.xxx.xx" },
    drumsV: { k: "X...x...x..x..x.", c: "....x.......x...", h: "..x...x...x...x." },
    parts: {
      bass: { play: ["short-fuse"], notes: "0:0-3 4:0-3 8:0-2 11:0-2 14:0-2 | =1 | =1 | 0:0-3 4:0-3 8:0-2 11:-2-2 14:0-2 | =1 | =1 | =1 | =1" },
      keys: { play: ["quick-stab"], notes: "0:c5+eb5+g5-2! 3:c5+eb5+g5-2 6:c5+eb5+g5-2 10:c5+eb5+g5-2 13:c5+eb5+g5-2? | 0:d5+f5+bb5-2! 3:d5+f5+bb5-2 6:d5+f5+bb5-2 10:d5+f5+bb5-2 13:d5+f5+bb5-2? | 0:eb5+g5+bb5-2! 3:eb5+g5+bb5-2 6:eb5+g5+bb5-2 10:eb5+g5+bb5-2 13:eb5+g5+bb5-2? | 0:eb5+g5+c6-2! 3:eb5+g5+c6-2 6:eb5+g5+c6-2 10:d5+g5+c6-4 | =1 | =2 | =3 | 0:eb5+g5+bb5-2! 3:eb5+g5+bb5-2 6:eb5+g5+bb5-2 10:eb5+g5+bb5-4" },
      "keys.v": { notes: "0:c4+eb4+g4-2 6:c4+eb4+g4-2? | 0:d4+f4+bb4-2 6:d4+f4+bb4-2? | 0:eb4+g4+bb4-2 6:eb4+g4+bb4-2? | 0:eb4+g4+c5-2 6:eb4+g4+c5-2? | =1 | =2 | =3 | =3" },
      lead: { play: ["talk-to-me"], notes: "0:g5-3 6:eb5-2 8:g5-3 12:bb5-3! | 0:bb5-3 6:f5-2 8:d5-6 | 0:g5-3 6:eb5-2 8:g5-3 12:c6-3! | 0:bb5-3 4:g5-8 | =1 | 0:bb5-3 6:f5-2 8:d6-6! | 0:c6-3 6:bb5-2 8:g5-3 12:eb5-3 | 0:g5-3 4:f5-3 8:eb5-6" },
      pad: { play: ["strings", "paper-strings"], notes: "c4+eb4+g4? | bb3+d4+f4? | bb3+eb4+g4? | c4+eb4+g4? | =1 | =2 | =3 | bb3+eb4+g4?" }
    }, arr: "Intro 4 keys.v pad; Hook 8 *; Verse 16 drumsV bass keys.v; Hook 8 *; Verse 8 drumsV bass pad; Break 4 lead pad; Hook 12 *; Outro 4 keys.v" },

  { id: "sunday-heat", name: "Sunday heat", mood: "Afro, warm and easy", bpm: 104, key: 7, kit: "heat", c: 4, swing: .24, mix: { drums: 1.32, bass: .48, keys: .35, lead: .54, pad: .21 }, chords: "c ab eb bb c ab f g",
    drums: { k: "X......x..x..... x..x...x..x.....", r: "...x..x.....x... ...x..x....x..x.", s: "................ ...............o", h: "..x...x...x...x. ..x...x...x..xx.", p: "x.xxx.xxx.xxx.xx", t: "................ ..........o..o.. ................ ............o.o." },
    drumsV: { k: "X......x..x..... x..x...x..x.....", r: "...x..x.....x... ...x..x....x..x.", p: "x.xxx.xxx.xxx.xx" },
    parts: {
      bass: { play: ["log-roller"], notes: "0:0-5 7:0-2 10:0-3 14:7-2 | 0:0-5 7:0-2 10:0-5 | 0:0-5 7:0-2 10:0-3 14:-5-2 | 0:0-3 3:0-3 7:0-2 10:0-5 | =1 | =2 | 0:0-5 7:0-2 10:7-3 14:0-2 | 0:0-3 3:0-3 7:0-2 10:0-5" },
      keys: { play: ["nylon", "dew"], notes: "0:c4? 3:eb4+g4 6:c5! 8:g4? 11:eb4+g4 14:bb4 | 0:ab3? 3:c4+eb4 6:ab4! 8:eb4? 11:c4+eb4 14:g4 | 0:eb4? 3:g4+bb4 6:d5! 8:bb4? 11:g4+bb4 14:c5 | 0:bb3? 3:d4+f4 6:bb4! 8:f4? 11:d4+f4 14:bb4 | =1 | =2 | 0:f3? 3:ab3+c4 6:f4! 8:c4? 11:ab3+c4 14:g4 | 0:g3? 3:bb3+d4 6:g4! 8:d4? 11:bb3+d4 14:f4" },
      lead: { play: ["dew"], notes: "2:g5 4:eb5 6:g5 8:c6-4! 14:bb5 | 0:ab5-3 4:g5-2 6:eb5-6 | 2:g5 4:bb5 6:g5 8:d6-4! 14:c6 | 0:bb5-3 4:f5-8 | 2:g5 4:eb5 6:g5 8:eb6-4! 14:d6 | 0:c6-3 4:ab5-2 6:eb5-6 | 2:f5 4:ab5 6:c6 8:ab5-4 14:g5 | 0:f5-3 4:d5-8" },
      "lead.v": { notes: "8:c6? 11:bb5? 14:g5? | | | 8:f5? 11:bb5-4? | 8:eb6? 11:c6? 14:g5? | | | 4:d5-8?" },
      pad: { play: ["choir", "machine-angels"], notes: "eb4+g4+c5? | eb4+ab4+c5? | eb4+g4+bb4? | d4+f4+bb4? | =1 | =2 | c4+f4+ab4? | d4+g4+bb4?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Break 4 keys pad; Hook 8 *; Outro 4 keys" },

  { id: "corner-store", name: "Corner store", mood: "Old school", bpm: 90, key: 5, major: 1, kit: "cratedust", swing: .6, c: 3, mix: { drums: 1.42, bass: 1.33, keys: .27, lead: .45 }, chords: "d g c a d g c c",
    drums: { k: "X......x..x..... x..x...x..x..... X......x..x..... x..x......x..x.. =1 =2 =3 x......x..x.....", s: "....X.......X... ....X..o....X... ....X.......X... ....X..o.o..X... =1 =2 =3 ....X..o....X.xo", h: "x.x.x.x.x.x.x.x.", o: "................ ..............x." },
    drumsV: { k: "X......x..x..... x..x...x..x.....", s: "....X.......X... ....X..o....X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-5 7:0-2 10:7-3 14:10-2 | 0:0-5 7:0-2 10:7-2 13:5-3 | 0:0-5 7:0-2 10:7-3 14:4-2 | 0:0-5 7:0-2 10:7-2 13:3-3 | =1 | =2 | 0:0-5 7:7-2 10:9-3 14:7-2 | 0:0-6 10:7-2 12:4-2 14:2-2" },
      keys: { play: ["night-keys", "vhs"], notes: "0:f3+a3+c4+e4-6 7:f3+a3+c4+e4-3? | 0:f3+a3+b3+e4-6 7:f3+a3+b3+e4-5? | 0:e3+g3+b3+d4-6 7:e3+g3+b3+d4-3? | 0:g3+b3+c4+e4-6 7:g3+b3+c4+e4-5? | =1 | =2 | =3 | 0:e3+a3+d4+g4-12" },
      lead: { play: ["moonstone"], notes: "4:a5 6:c6 8:e6! 11:d6 14:c6 | 0:b5-6 | 4:g5 6:b5 8:d6! 11:c6 14:b5 | 0:g5-6 10:a5 12:b5 14:c6 | 0:d6-4! 6:c6 8:a5-6 | 2:e6 4:d6 7:b5-6 | 4:g5 6:a5 8:b5 11:d6! 14:e6 | 0:d6-3 3:c6-3 6:g5-8" },
      "lead.v": { notes: "8:e6? 11:d6? 14:c6? | 0:b5-6? | | | 8:e6? 11:d6? 14:c6? | 0:b5-6? | | " }
    }, arr: "Intro 4 keys lead; Hook 4 *; Verse 16 drumsV bass keys lead.v; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Outro 4 keys" }
];

const LIB_NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, LIB_PAD = { k: 0, s: 1, c: 2, h: 3, o: 4, r: 5, p: 6, t: 7 };
const libPitch = n => { const m = /^([a-g])(b?)(\d?)$/.exec(n); if (!m) throw Error("Not a note: " + n); return LIB_NOTE[m[1]] - (m[2] ? 1 : 0) + 12 * (+(m[3] || 0) + 1); };
// How far to move a beat written in C so it fits this key. Minor music goes to a major song's own relative minor, and the other way round, so it keeps its shape.
const libShift = (b, key, scale) => { const minor = scale !== 0 && scale !== 2, k = (key + (b.major && minor ? 3 : !b.major && !minor ? 9 : 0)) % 12; return k > 6 ? k - 12 : k; };
// Bars of text to lists; "=3" stands for bar 3.
const libBars = L => { const out = []; for (const x of L) { const m = /^=(\d+)$/.exec(x.trim()); out.push(m ? out[m[1] - 1] : x.trim()); } return out; };
// The same small unevenness every time, like a player's hands.
const libHand = (i, s) => 1 + .05 * Math.sin(i * 7.3 + s * 2.1);
// A pattern whose second half repeats the first is kept once: less memory, and less to edit.
function libHalve(d) {
  while (d.bars > 1) { const h = d.bars * 8, key = L => JSON.stringify(L.map(n => [n[0], Math.round((n[1] % h) * 100), Math.round(n[2] * 100), n[4]]).sort()); if (key(d.notes.filter(n => n[1] < h)) !== key(d.notes.filter(n => n[1] >= h))) break; d.bars /= 2; d.notes = d.notes.filter(n => n[1] < h); }
  return d;
}
// Drums as pattern notes: [pad, step, length, velocity].
function libDrums(b, v = "") {
  const rows = Object.entries(b["drums" + v]).map(([r, t]) => [LIB_PAD[r], libBars(t.split(" "))]), bars = Math.max(...rows.map(r => r[1].length)), notes = [];
  for (const [pad, L] of rows) for (let q = 0; q < bars; q++) [...L[q % L.length]].forEach((c, i) => {
    if (c === ".") return; const hit = (s, vel) => notes.push([pad, q * 16 + s, 1, Math.round(Math.min(1, vel * libHand(i, q)) * 100) / 100]), n = c === "t" ? 3 : +c;
    if (n) for (let j = 0; j < n; j++) hit(i + j * (c === "t" ? 2 : 1) / n, .42 + .36 * j / (n - 1)); else hit(i, c === "X" ? .98 : c === "o" ? .34 : pad === 3 || pad === 6 ? (i % 4 ? .56 : .76) : .86);
  });
  return libHalve({ bars, notes: notes.sort((a, b) => a[1] - b[1]) });
}
// A melodic part as pattern notes: [note, step, length, velocity, slides from the note before]. roots: the pitch classes a bass line follows, so it can fit another beat; scale: the notes it may then use.
const libRoots = (b, shift) => b.chords.split(" ").map(n => ((libPitch(n) + shift) % 12 + 12) % 12);
function libPart(b, name, shift, roots = libRoots(b, shift), scale) {
  const bass = name.startsWith("bass"), L = libBars(b.parts[name].notes.split("|")), notes = [];
  const low = r => 28 + ((r - 28) % 12 + 12) % 12, own = n => { while (scale && !scale.includes(n % 12)) n--; return n; };
  L.forEach((bar, q) => {
    const T = (bar ? bar.split(/\s+/) : []).map(t => { const m = /^(?:([\d.]+):)?(.+?)(~?)(?:-([\d.]+))?([!?]?)$/.exec(bass ? t : t.replace(/^(?![\d.]+:)/, "0:")); return { s: +(m[1] || 0), n: m[2], slide: m[3], l: m[4], v: m[5] }; });
    T.forEach((t, i) => { const from = t.s, len = +(t.l || (T[i + 1]?.s ?? 16) - t.s), vel = t.v === "!" ? .92 : t.v === "?" ? .56 : bass ? .9 : .74; if (t.slide) { const h = notes.findLast(n => !n[4]), at = q * 16 + from; h[2] = at + len - h[1]; notes.push([own(low(roots[q % roots.length]) + +t.n), at, Math.min(1, len), vel, 1]); return; }
      (bass ? [own(low(roots[q % roots.length]) + +t.n)] : t.n.split("+").map(n => libPitch(n) + shift)).forEach((n, k) => notes.push([n, Math.round((q * 16 + from + k * .035) * 1000) / 1000, Math.round((len - k * .035) * 1000) / 1000, Math.round(vel * (bass ? 1 : libHand(q * 16 + t.s, k)) * 100) / 100])); });
  });
  return libHalve({ bars: L.length, notes });
}
// The song plan: [{ name, bars, at, parts }], with "*" written out.
function libPlan(b) {
  let at = 0; return b.arr.split(";").map(x => { const [name, bars, ...p] = x.trim().split(/\s+/), s = { name, bars: +bars, at, parts: p.flatMap(k => k === "*" ? ["drums", ...Object.keys(b.parts).filter(q => !q.includes("."))] : [k]) }; at += s.bars; return s; });
}
// The whole song as tracks: [{ part, clips: [[pattern, from bar, to bar]] }]. Drums and bass stop a beat early before every hook, and an effects track leads into it.
function libLayout(b) {
  const plan = libPlan(b), T = new Map(["drums", ...Object.keys(b.parts).filter(k => !k.includes(".")), "fx"].map(part => [part, { part, clips: [] }]));
  const add = (part, pat, from, to) => { const L = T.get(part).clips, z = L.at(-1); if (z && z[0] === pat && z[2] === from) z[2] = to; else L.push([pat, from, to]); };
  plan.forEach((s, i) => {
    for (const p of s.parts) { const part = p.startsWith("drums") ? "drums" : p.split(".")[0]; add(part, p, s.at, s.at + s.bars - (plan[i + 1]?.name === "Hook" && (part === "drums" || part === "bass") ? .25 : 0)); }
    if (s.name === "Hook") { add("fx", "rise", s.at - 2, s.at); add("fx", "hit", s.at, s.at + 4); }
  });
  return [...T.values()].filter(t => t.clips.length);
}
// A riser that peaks on the bar line, and the crash after it. RISE: how long the riser lasts, in seconds.
// The build-ups play the nineclub kit, with a big low hit on pad 14.
const RISE = 1.9, FXPADS = { 14: { h: 116 } };
function libFx(b, name) { return name === "rise" ? { bars: 2, notes: [[15, Math.max(0, Math.round((32 - RISE * b.bpm / 15) * 100) / 100), 1, .8]] } : { bars: 4, notes: [[12, 0, 1, .7], [14, 0, 1, .55]] }; }
const libPat = (b, name, shift) => name === "rise" || name === "hit" ? libFx(b, name) : name.startsWith("drums") ? libDrums(b, name.slice(5)) : libPart(b, name, shift);
const libGain = (b, part) => part === "fx" ? .3 : b.mix?.[part] ?? .4;

// ---------- in the app
const barLen = () => 4 * spb(), soundName = id => soundBy(id)?.name || id;
// What plays a part: the pattern's own fields. fx is the build-ups track.
const libSound = (b, part) => part === "fx" ? { inst: 9, kit: "nineclub", pads: FXPADS } : part.startsWith("drums") ? { inst: 9, kit: b.kit, swing: b.swing || 0 } : { inst: 7, snd: { id: b.parts[part.split(".")[0]].play[0] }, swing: b.swing || 0 };
// Renders a pattern of the open song and returns its id and its audio.
// spare: the synth sound to use when a recording can't be downloaded.
async function libAdd(q, spare) {
  const pid = "d" + Date.now().toString(36) + (libAdd.n = (libAdd.n || 0) + 1).toString(36); (song.pats ??= {})[pid] = q;
  try { return { pat: pid, src: await renderPat(pid) }; } catch (e) { if (!spare) throw e; song.pats[pid] = { ...q, snd: { id: spare } }; return { pat: pid, src: await renderPat(pid) }; }
}
const libName = q => q.inst === 7 ? soundName(q.snd.id) : "Drums";
// Adds one looping pattern track. from, to: bars.
async function addPart(type, name, clip, inst, bars, notes, from, to, gain, color) {
  const t = addTrack(type, name); Object.assign(t.p, INST_FX[inst], { gain }); if (color) t.color = color;
  t.clips.push({ id: newClip(), ...await libAdd({ inst, bars, notes }), start: Math.round(from * barLen()), off: 0, len: Math.round((to - from) * barLen()), gain: 1, loop: true, name: clip }); return t;
}
async function layBeat(b) {
  const shift = libShift(b, b.key, b.major ? 0 : 1), roots = libRoots(b, shift); Object.assign(song, { bpm: b.bpm, key: b.key, scale: b.major ? 0 : 1, grid: 0, alt: null }); if (song.name === "New song") song.name = b.name;
  for (const { part, clips } of libLayout(b)) {
    const drums = part === "drums" || part === "fx", play = libSound(b, part), t = addTrack(drums ? "drums" : "keys"), made = {}; let q;
    for (const [p, from, to] of clips) {
      made[p] ??= await libAdd({ ...play, ...libPat(b, p, shift), ...(drums ? {} : { roots }) }, b.parts[part]?.play[1]); q = song.pats[made[p].pat];
      t.clips.push({ id: newClip(), ...made[p], start: Math.round(from * barLen()), off: 0, len: Math.round((to - from) * barLen()), gain: 1, loop: true, name: p === "rise" ? "Rise" : p === "hit" ? "Hit" : /V$|\.v$/.test(p) ? "Verse" : b.name });
    }
    t.name = part === "fx" ? "Build-ups" : libName(q); Object.assign(t.p, fxOf(q), { gain: libGain(b, part) });
  }
}
async function useBeat(i) {   // into a new song from the home screen, or into the open one
  const b = READY[i], need = libLayout(b).length + (song?.tracks.some(t => t.type === "vocal") ? 0 : 1), fresh = !song; if (fresh) await begin(blank(), true); if (song.tracks.length > MAX - need) throw Error(`${MAX} tracks is the limit`); toast("Laying down the beat", 20000); snap(); await layBeat(b);
  const v = song.tracks.find(t => t.type === "vocal") || addTrack("vocal"); song.tracks = [v, ...song.tracks.filter(t => t !== v)]; sel = v.id; if (sheet) closeSheet(); commit(); studio(); fitZoom(); seek(0); play(); toast("Press the red button when you're ready", 3500);
}
const beatTiles = () => `<div class="bts">${READY.map((b, i) => `<button data-beat="${i}" style="--c:${COLORS[b.c]}">${cover(b.name)}<b>${b.name}</b><small>${b.mood}, ${b.bpm}</small></button>`).join("")}</div>`;

// Loops: every beat taken apart. A tap puts a loop in the song, in the song's key and tempo. Another one takes its place, and tapping it again takes it out.
const LOOP_TABS = [["drums", "Drums", ["drums"]], ["bass", "808s", ["bass"]], ["lead", "Melodies", ["lead"]], ["chords", "Chords", ["keys", "low", "pad"]]]; let loopTab = 0;
const loopTrack = kind => song.tracks.find(t => t.kind === kind && t.clips.some(c => song.pats?.[c.pat]?.from)), loopPat = t => t && song.pats[t.clips.find(c => song.pats[c.pat]?.from).pat];
// The chords the song already has, from its chord or melody loops.
const songRoots = () => { for (const t of [loopTrack("chords"), loopTrack("lead"), ...song.tracks]) for (const c of t && t.kind !== "bass" ? t.clips : []) { const r = song.pats?.[c.pat]?.roots; if (r) return r; } };
const songNotes = () => SCALES[song.scale][1].map(n => (n + song.key) % 12);
// How a melody sits on the notes already there: the share of its time spent a semitone from a held note. 0 is perfect.
function libRub(d, others) {
  let bad = 0, all = 0; for (const q of others) { const span = Math.min(d.bars, q.bars) * 16; for (const [n, s, l] of d.notes) for (const [m, u, k] of q.notes) { const o = Math.min(s % span + l, u % span + k) - Math.max(s % span, u % span); if (o <= 0) continue; all += o; if ([1, 11].includes(Math.abs(n - m) % 12)) bad += o; } }
  return all ? bad / all : 0;
}
function loopSheet() {
  if (!allSounds().some(s => s.rec)) loadLib().then(() => { if (sheet?.kind === "loops") openSheet("loops"); }).catch(() => {});   // names of the recorded instruments
  const [kind, , parts] = LOOP_TABS[loopTab], cur = loopTrack(kind), now = loopPat(cur)?.from, rest = song.tracks.filter(t => t !== cur && t.type !== "vocal" && t.clips.length), hum = tuned(kind), pats = L => L.flatMap(t => [...new Set(t.clips.map(c => c.pat))].map(p => song.pats?.[p]).filter(Boolean)), used = new Set(pats(rest).map(q => q.from?.split(".")[0]).filter(Boolean)), others = pats(rest.filter(t => t.type === "keys" && t.kind !== "bass"));
  const L = READY.map(b => ({ b, p: parts.find(k => k === "drums" || b.parts[k]) })).filter(x => x.p); for (const x of L) { x.rub = hum && others.length ? libRub(libPart(x.b, x.p, libShift(x.b, song.key, song.scale)), others) : 0; x.far = rest.length ? Math.abs(Math.log2(x.b.bpm / song.bpm)) : 0; x.fits = rest.length && (used.has(x.b.id) || x.rub < .04 && x.far < .25); }
  L.sort((a, b) => used.has(b.b.id) - used.has(a.b.id) || Math.round(a.rub * 20 + a.far * 4) - Math.round(b.rub * 20 + b.far * 4));
  return { title: "Loops", in: 1, play: 1, html: `<div class="seg" role="tablist">${LOOP_TABS.map(([k, n], i) => `<button data-lt="${i}" class="${i === loopTab ? "on" : ""}">${n}</button>`).join("")}</div><div class="vibes">${L.map(({ b, p, fits }) => `<button class="vb${now === b.id + "." + p ? " on" : ""}" data-loop="${b.id}.${p}" style="--v:${COLORS[b.c]}">${cover(b.name)}<b>${b.name}</b><small>${hum && fits ? "Fits your song" : hum ? soundName(b.parts[p].play[0]) : b.mood}</small></button>`).join("")}</div>`,
    on(el) { el.addEventListener("click", async e => { const tab = e.target.closest("[data-lt]"), x = e.target.closest("[data-loop]"); if (tab) { loopTab = +tab.dataset.lt; return openSheet("loops"); } if (!x || busy) return; busy = true; const y = $(".vibes", el).scrollTop; try { await useLoop(kind, x.dataset.loop); if (sheet?.kind === "loops") { openSheet("loops"); $(".sheet .vibes").scrollTop = y; } } catch (z) { fail(z); } finally { busy = false; } }); } };
}
async function useLoop(kind, id) {
  const [bid, p] = id.split("."), b = READY.find(q => q.id === bid), drums = kind === "drums", first = !song.tracks.some(t => t.clips.length); let t = loopTrack(kind); await Host.start(); if (!t && song.tracks.length >= MAX) throw Error(`${MAX} tracks is the limit`); snap();
  if (t && loopPat(t).from === id) { song.tracks = song.tracks.filter(q => q !== t); if (!tr()) sel = song.tracks[0]?.id ?? 0; return commit(); }
  if (first) Object.assign(song, { bpm: b.bpm, key: b.key, scale: b.major ? 0 : 1, alt: null });
  const shift = libShift(b, song.key, song.scale), bass = kind === "bass", roots = bass && songRoots() || libRoots(b, shift), made = await libAdd({ ...libSound(b, p), ...(drums ? libDrums(b) : libPart(b, p, shift, roots, bass && songNotes())), from: id, ...(drums ? {} : { roots }) }, b.parts[p]?.play[1]), got = song.pats[made.pat], bar = Math.round(barLen());
  if (!t) { const len = Math.max(bar * 16, Math.round((songEnd() - song.grid) / bar) * bar); t = addTrack(drums ? "drums" : "keys"); t.kind = kind; t.clips = [{ id: newClip(), start: song.grid, off: 0, len, gain: 1, loop: true }]; }
  t.name = libName(got); t.p = { ...fxOf(got), gain: libGain(b, p), pocket: t.p.pocket ?? .5 }; t.clips.forEach(c => Object.assign(c, made, { name: b.name }));
  // A new melody brings its own chords, so an 808 loop that is already there moves to them.
  const low = tuned(kind) && loopTrack("bass"), q = loopPat(low), want = low && songRoots(); if (want && String(q.roots) !== String(want)) { const [i, k] = q.from.split("."), B = READY.find(x => x.id === i), next = await libAdd({ ...q, ...libPart(B, k, libShift(B, song.key, song.scale), want, songNotes()), roots: want }, B.parts[k].play[1]); low.clips.forEach(c => Object.assign(c, next)); }
  sel = t.id; commit(); fitZoom(); if (!st[1]) { seek(song.grid); play(); }
}
const tuned = kind => kind === "lead" || kind === "chords";
