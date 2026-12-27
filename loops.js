// The rest of the loop library: more ready-made beats, then loops on their own. Same notation and rules as beatlib.js, which loads first. All music here is original.
// style and mood are what people browse by: see LOOP_STYLES and LOOP_MOODS in beatlib.js.
READY.push(
  { id: "pay-phone", name: "Pay phone", skip: "chords", style: "Memphis", mood: "Dark", bpm: 136, key: 3, kit: "round80", c: 7, mix: { drums: 1.01, bass: .35, lead: .5, pad: .18 }, chords: "c c ab g c c f g",
    drums: { k: "X.....x..x..x... x..x......x..... =1 x..x..x...x.x... =1 =2 =1 x..x..x.x.x.....", c: "........X.......", s: "................ ..............oo", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.xxx. x.x.x.x.x.x.x.x. x.x.x.x.t.x.xxxx", p: "x..x..x...x..x.. ................ x..x..x...x..x.. ..........x.x.x." },
    drumsV: { k: "X.....x..x..x... x..x......x.....", c: "........X.......", h: "x.x.x.x.x.x.x.x.", p: "x..x..x...x..x.. ................" },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-5 6:0-3 9:0-3 12:0-4 | 0:0-3 3:0-6 10:7-3 13:0-3 | 0:0-5 6:0-3 9:0-3 12:0-4 | 0:0-3 3:0-3 6:0-4 10:-2-2 12:0-4 | =1 | =2 | =3 | 0:0-3 3:0-3 6:0-2 8:0-2 10:12~-3 13:0~-3" },
      lead: { play: ["haunted-toy"], notes: "0:c5! 3:c5? 4:eb5 6:d5 8:c5 10:g4 12:ab4! 14:g4 | 0:c5! 3:c5? 4:eb5 6:d5 8:g5-6! 14:f5 | 0:eb5! 3:eb5? 4:g5 6:f5 8:eb5 10:c5 12:d5! 14:c5 | 0:bb4! 3:bb4? 4:d5 6:c5 8:g4-8 | =1 | =2 | 0:ab5! 3:ab5? 4:g5 6:f5 8:eb5 10:c5 12:f5! 14:eb5 | 0:d5! 3:d5? 4:f5 6:eb5 8:d5-3 11:bb4-5" },
      "lead.v": { notes: "0:c5 3:c5? 4:eb5 6:d5 8:c5-6 | | 0:eb5 3:eb5? 4:g5 6:f5 8:eb5-6 | " },
      pad: { play: ["choir-oo", "machine-angels"], notes: "c4+eb4+g4? | | c4+eb4+ab4? | bb3+d4+g4? | c4+eb4+g4? | | c4+f4+ab4? | bb3+d4+g4?" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass pad; Break 4 lead pad; Hook 8 *; Outro 4 lead.v" },

  { id: "no-caller-id", name: "No caller ID", style: "Detroit", mood: "Hype", bpm: 100, key: 1, kit: "backseat", c: 6, mix: { drums: 1.1, bass: .38, lead: .42, pad: .24 }, chords: "c c ab g c c f g",
    drums: { k: "X..x..x...x..x.. x..x..x.x...x... X..x..x...x..x.. x.x...x..x.x.... =1 =2 =3 x..x..x.x.x.x.x.", c: "....X.......X...", h: "x.xxx.xxx.xxx.xx x.xxx.xxx.x2x.xx", o: "................ ......x.........", r: ".......o........ ...............o" },
    drumsV: { k: "X..x..x...x..x.. x..x..x.x...x...", c: "....X.......X...", h: "x.xxx.xxx.xxx.xx" },
    parts: {
      bass: { play: ["short-fuse"], notes: "0:0-2 3:0-2 6:0-2 10:12-2 13:0-2 | 0:0-2 3:0-2 6:0-2 8:7-2 12:10-2 14:7-2 | 0:0-2 3:0-2 6:0-2 10:12-2 13:0-2 | 0:0-2 2:0-2 6:0-2 9:-2-2 11:0-3 | =1 | =2 | =3 | 0:0-2 3:0-2 6:0-2 8:0-2 10:3-2 12:5-2 14:7-2" },
      lead: { play: ["punch-piano", "vhs"], notes: "0:c4+c5-1! 3:c4+c5-1 6:eb4+eb5-1! 8:d4+d5-1 11:c4+c5-1 14:g4-1 | 0:c4+c5-1! 3:c4+c5-1 6:g4+g5-1! 8:f4+f5-1 11:eb4+eb5-1 14:d4-1 | 0:ab3+ab4-1! 3:c4+c5-1 6:eb4+eb5-1! 8:d4+d5-1 11:c4+c5-1 14:ab4-1 | 0:g3+g4-1! 3:bb3+bb4-1 6:d4+d5-1! 8:f4+f5-1 11:d4+d5-3 | =1 | =2 | 0:f4+f5-1! 3:f4+f5-1 6:ab4+ab5-1! 8:g4+g5-1 11:f4+f5-1 14:eb4-1 | 0:g4+g5-1! 2:g4+g5-1 4:f4+f5-1 6:d4+d5-1! 9:bb3+bb4-1 11:g3+g4-4" },
      "lead.v": { notes: "0:c4-1 3:c4-1 6:eb4-1 8:d4-1 11:c4-1 | | 0:ab3-1 3:c4-1 6:eb4-1 8:d4-1 11:c4-1 | 0:g3-1 3:bb3-1 6:d4-3" },
      pad: { play: ["pizz", "quick-stab"], notes: "2:eb5+g5-1? 5:eb5+g5-1? 10:eb5+g5-1? 13:eb5+g5-1? | =1 | 2:eb5+ab5-1? 5:eb5+ab5-1? 10:eb5+ab5-1? 13:eb5+ab5-1? | 2:d5+g5-1? 5:d5+g5-1? 10:d5+g5-1? 13:d5+g5-1? | =1 | =1 | 2:f5+ab5-1? 5:f5+ab5-1? 10:f5+ab5-1? 13:f5+ab5-1? | =4" }
    }, arr: "Intro 2 lead; Hook 4 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 16 drumsV bass lead.v pad; Hook 8 *; Outro 2 lead" },

  { id: "skate-lot", name: "Skate lot", style: "Jerk", mood: "Bright", bpm: 146, key: 9, major: 1, kit: "candy", c: 3, mix: { drums: 1.01, bass: .36, lead: .41, keys: .3 }, chords: "f g a e f g c c",
    drums: { k: "X..x..x...x..x.. x..x..x...x..... X..x..x...x..x.. x..x..x..x..x.x. =1 =2 =3 x.....x...x.....", c: "....X..x....X... ....X.....x.X... ....X..x....X... ....X..x..x.X.x.", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.xxx.x. =1 x.x.x.2.x.x.x.x.", n: "..........o..... ..o.............", o: "................ ..............x." },
    drumsV: { k: "X..x..x...x..x.. x..x..x...x.....", c: "....X..x....X... ....X.....x.X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["two-floors"], notes: "0:0-3 3:0-3 6:0-4 10:0-3 13:0-3 | 0:0-3 3:0-3 6:0-4 10:7-5 | =1 | 0:0-3 3:0-3 6:0-3 9:0-3 12:12~-4 | =1 | =2 | =1 | 0:0-5 6:0-4 10:7-3 13:12-3" },
      lead: { play: ["one-up"], notes: "0:a5! 2:c6 3:e6 5:c6 6:a5 8:g5! 10:a5 13:c6-3 | 0:b5! 2:d6 3:g6 5:d6 6:b5 8:a5! 10:b5 13:d6-3 | 0:c6! 2:e6 3:a6 5:e6 6:c6 8:b5! 10:c6 13:e6-3 | 0:b5! 2:e6 3:g6 5:e6 6:b5 8:g5-8 | =1 | =2 | 0:e6! 2:g6 3:c7 5:g6 6:e6 8:d6! 10:e6 13:g6-3 | 0:e6! 3:d6 6:c6-10" },
      "lead.v": { notes: "0:a5 2:c6 3:e6-5 | | 0:c6 2:e6 3:a6-5 | | =1 | | 0:e6 2:g6 3:c7-5 | " },
      keys: { play: ["glass-keys", "vhs"], notes: "0:a3+c4+e4+g4-6 6:a3+c4+e4+g4-9? | 0:b3+d4+g4-6 6:b3+d4+g4-9? | 0:c4+e4+g4+a4-6 6:c4+e4+g4+a4-9? | 0:b3+e4+g4-6 6:b3+e4+g4-9? | =1 | =2 | 0:g3+c4+e4+g4-6 6:g3+c4+e4+g4-9? | 0:g3+b3+c4+e4-15" }
    }, arr: "Intro 4 keys lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass keys; Hook 8 *; Outro 4 keys" },

  { id: "group-chat", name: "Group chat", skip: "chords bass", style: "Trap", mood: "Hype", bpm: 156, key: 5, kit: "backseat", c: 0, mix: { drums: .97, bass: .36, lead: .27, bell: .28, pad: .19 }, chords: "c c ab bb c c ab g",
    drums: { k: "X..x..x..x..x... x..x..x.x....... X..x..x..x..x... x..x..x.x.x.x... =1 =2 =3 x.x.x.x.........", c: "........X.......", w: "................ ............x.xx", h: "xxxxx.xxxxxxx.xx xxxxx.xxxxxx2.2.", p: "....x.......x... ....x.......x.x." },
    drumsV: { k: "X..x..x..x..x... x..x..x.x.......", c: "........X.......", h: "xxxxx.xxxxxxx.xx" },
    parts: {
      bass: { play: ["door-knock"], notes: "0:0-3 3:0-3 6:0-3 9:0-3 12:0-4 | 0:0-3 3:0-3 6:0-2 8:0-6 | =1 | 0:0-3 3:0-3 6:0-2 8:0-2 10:0-2 12:12~-4 | =1 | =2 | =1 | 0:0-2 2:0-2 4:0-2 6:0-8" },
      lead: { play: ["brass-stabs", "eighty-four"], notes: "0:c4+g4+c5-2! 3:c4+g4+c5-2 6:eb4+g4+eb5-2! 10:d4+g4+d5-2 | 0:c4+g4+c5-2! 3:c4+g4+c5-2 6:g4+c5+g5-4! | 0:c4+eb4+c5-2! 3:c4+eb4+c5-2 6:eb4+ab4+eb5-2! 10:eb4+ab4+eb5-2 | 0:d4+f4+d5-2! 3:d4+f4+d5-2 6:f4+bb4+f5-4! | =1 | =2 | =3 | 0:d4+g4+d5-2! 3:d4+g4+d5-2 6:g4+bb4+g5-6!" },
      "lead.v": { notes: "0:c4+g4-2? 3:c4+g4-2? | | 0:c4+eb4-2? 3:c4+eb4-2? | 0:d4+f4-2? 3:d4+f4-2? | =1 | | =3 | 0:d4+g4-2?" },
      bell: { play: ["ice-palace"], notes: "8:g5 9:g5 10:eb5 12:c5 | 10:eb6 12:d6 14:c6 | 8:ab5 9:ab5 10:eb5 12:c5 | 10:f6 12:d6 14:bb5 | =1 | =2 | =3 | 12:g5 13:bb5 14:d6" },
      pad: { play: ["choir-hits", "machine-angels"], notes: "0:c5+eb5+g5-4 | | 0:c5+eb5+ab5-4 | 0:d5+f5+bb5-4 | =1 | | =3 | 0:d5+g5+bb5-4" }
    }, arr: "Intro 4 bell; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 16 drumsV bass bell; Hook 8 *; Outro 4 bell" },

  { id: "cloud-cover", name: "Cloud cover", style: "Cloud", mood: "Spacey", bpm: 122, key: 8, major: 1, kit: "snowfall", c: 4, mix: { drums: 1.17, bass: .41, lead: .3, pad: .14, keys: .38 }, chords: "f f c c f f e a",
    drums: { k: "X.......x..x.... ..........x..... X.......x..x.... ......x...x..x..", s: "........x.......", h: "..x...x...x...x. ..x...x...x.x.x.", r: "................ .....o.....o....", z: "o.o.o.o.o.o.o.o." },
    drumsV: { k: "X.......x..x.... ..........x.....", s: "........x.......", z: "o.o.o.o.o.o.o.o." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-7 8:0-3 11:0-5 | 10:0-6 | 0:0-7 8:0-3 11:0-5 | 6:0-4 10:0-3 13:0-3 | =1 | =2 | 0:0-7 8:0-3 11:0-5 | 0:0-4 6:0-4 10:0-6" },
      lead: { play: ["night-whistle"], notes: "0:e5-6! 6:g5-4 10:a5-6 | 0:g5-10 12:e5-4 | 0:d5-6! 6:e5-4 10:g5-6 | 0:e5-14 | 0:e5-6! 6:g5-4 10:c6-6 | 0:a5-10 12:g5-4 | 0:b5-6! 6:g5-4 10:e5-6 | 0:c5-14" },
      "lead.v": { notes: "| 8:e5-8? | | | | 8:a5-8? | | 0:c5-10?" },
      pad: { play: ["choir-oo", "breathe"], notes: "c4+e4+a4-32 | | b3+e4+g4-32 | | c4+e4+a4-32 | | b3+e4+g4 | c4+e4+a4" },
      keys: { play: ["harp", "zero-g"], notes: "0:f3 2:c4 4:e4 6:g4 8:a4 10:c5-6? | 0:e5-6? | 0:c3 2:g3 4:d4 6:e4 8:g4 10:b4-6? | 0:d5-6? | =1 | =2 | 0:e3 2:b3 4:d4 6:g4 8:b4-8? | 0:a3 2:e4 4:g4 6:c5 8:e5-8?" }
    }, arr: "Intro 8 keys pad; Hook 8 *; Verse 16 drumsV bass pad; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 pad" },

  { id: "paper-lantern", name: "Paper lantern", style: "Trap", mood: "Dark", bpm: 140, key: 2, kit: "midnight", c: 5, mix: { drums: 1.15, bass: .36, lead: .47, top: .24, pad: .3 }, chords: "c c f f ab bb c c",
    drums: { k: "X.....x......x.. ..x...x...x..... X.....x......x.. ..x...x.x....... =1 =2 =3 ..x...x...x.x.x.", s: "........X.......", h: "x.x.x.x.x.t.x.x. x.x.x.x.x.x.x.3. x.x.x.x.x.x.x.x. x.x.x.x.2.x.4.x.", q: "...o......o..... ................", o: "................ ..............x. ................ ................" },
    drumsV: { k: "X.....x......x.. ..x...x...x.....", s: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.3." },
    parts: {
      bass: { play: ["glider"], notes: "0:0-6 6:0-7 13:0-3 | 2:0-4 6:0-4 10:12~-6 | 0:0-6 6:0-7 13:0-3 | 2:0-4 6:0-2 8:7~-4 12:0~-4 | =1 | =2 | 0:0-6 6:0-7 13:7-3 | 2:0-4 6:0-4 10:-2-2 12:0-4" },
      lead: { play: ["koto", "dew"], notes: "0:c5! 1:d5? 2:eb5 6:g5 8:f5! 10:eb5 12:c5-4 | 4:g4 6:bb4 8:c5-8 | 0:f5! 1:g5? 2:ab5 6:c6 8:bb5! 10:ab5 12:f5-4 | 4:c5 6:eb5 8:f5-8 | 0:ab5! 2:g5 4:eb5 8:c5! 10:eb5 12:ab4-4 | 0:bb4! 2:d5 4:f5 8:bb5-4! 12:f5-4 | 0:g5! 1:f5? 2:eb5 6:d5 8:c5! 10:bb4 12:g4-4 | 4:bb4 6:d5 8:c5-8" },
      "lead.v": { notes: "| 4:g4 6:bb4 8:c5-8? | | 4:c5 6:eb5 8:f5-8? | | | | 4:bb4 6:d5 8:c5-8?" },
      top: { play: ["flute", "night-whistle"], notes: "| 0:g5-4 4:bb5-2 6:c6-8 | | 0:ab5-4 4:c6-2 6:bb5-8 | | 8:d6-8 | | 0:eb6-3 3:d6-3 6:c6-8" },
      pad: { play: ["tremolo", "dead-planet"], notes: "c4+g4? | c4+g4? | c4+f4+ab4? | c4+f4+ab4? | c4+eb4+ab4? | d4+f4+bb4? | c4+eb4+g4? | c4+g4?" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v pad; Hook 8 *; Verse 8 drumsV bass top; Break 4 lead pad; Hook 8 *; Outro 4 lead.v" },

  { id: "late-reply", name: "Late reply", style: "Drill", mood: "Chill", bpm: 141, key: 10, kit: "estate", c: 1, mix: { drums: 1.21, bass: .4, keys: .22, lead: .51, pad: .2 }, chords: "ab g c c f g ab bb",
    drums: { k: "X.....x...x..... ...x..x......... X.....x...x..... ...x..x..x..x... =1 =2 =3 ...x..x...x.x...", s: "......X.....X... ........X.....x.", h: "x..x..x.x..x..x. x..x..x.x..x.2x.", r: "...o......o..... ................", o: "................ ..........x....." },
    drumsV: { k: "X.....x...x..... ...x..x.........", s: "......X.....X... ........X.....x.", h: "x..x..x.x..x..x." },
    parts: {
      bass: { play: ["glider"], notes: "0:0-6 6:0-4 10:7~-6 | 3:0-3 6:0-7 13:12~-3 | 0:0-6 6:0-4 10:12~-3 13:0~-3 | 3:0-3 6:0-3 9:0-3 12:-5-4 | =1 | =2 | =1 | 3:0-3 6:0-4 10:0-2 12:12~-4" },
      keys: { play: ["reed-keys", "vhs"], notes: "0:c4+eb4+g4+bb4-10 11:c4+eb4+g4-4? | 0:bb3+d4+f4+g4-14? | 0:bb3+eb4+g4+d5-10 11:bb3+eb4+g4-4? | 0:bb3+eb4+g4+c5-14 | 0:ab3+c4+eb4+g4-10 11:ab3+c4+eb4-4? | 0:bb3+d4+f4-14 | =1 | 0:ab3+d4+f4+c5-14" },
      lead: { play: ["vocal-chops", "talk-to-me"], notes: "0:g4! 3:c5 6:eb5-4! 11:d5 14:c5 | 3:d5 6:bb4-8 | 0:g4! 3:c5 6:g5-4! 11:f5 14:eb5 | 3:d5 6:c5-8 | 0:ab4! 3:c5 6:eb5-4! 11:d5 14:c5 | 3:d5 6:f5-8 | 0:g4! 3:c5 6:eb5-4! 11:g5 14:eb5 | 3:f5 6:d5-8" },
      "lead.v": { notes: "| 3:d5? 6:bb4-6? | | 3:d5? 6:c5-6? | | 3:d5? 6:f5-6? | | " },
      pad: { play: ["strings", "paper-strings"], notes: "eb4+g4+c5? | d4+f4+bb4? | eb4+g4+bb4? | eb4+g4+c5? | c4+eb4? | d4+f4+bb4? | eb4+g4+c5? | d4+f4+bb4?" }
    }, arr: "Intro 4 keys lead; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 16 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "fuse-box", name: "Fuse box", style: "Rage", mood: "Spacey", bpm: 152, key: 11, kit: "redroom", c: 4, mix: { drums: .99, bass: .41, lead: .33, pad: .16, top: .14 }, chords: "ab ab bb bb c c g g",
    drums: { k: "X.....x...x..x.. x..x..x......... X.....x...x..x.. x..x..x...x.x.x. =1 =2 =3 x.x.x...x.x.....", c: "....X.......X...", w: "................ ..............xx", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.2.x.2.2.", o: "..x...x...x...x. ..x...x...x....." },
    drumsV: { k: "X.....x...x..x.. x..x..x.........", c: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["shredder"], notes: "0:0-5 6:0-3 10:0-3 13:0-3 | 0:0-3 3:0-3 6:0-9 | =1 | 0:0-3 3:0-3 6:0-3 10:0-2 12:0-2 14:0-2 | =1 | =2 | =1 | 0:0-2 2:0-2 4:0-3 8:0-2 10:12~-3 13:0~-3" },
      lead: { play: ["neon-sign"], notes: "0:eb5! 1:g5? 2:c6 3:g5? 4:eb5 5:g5? 6:c6! 8:eb6 10:d6 12:c6! 14:g5 | 0:eb5! 1:g5? 2:c6 3:g5? 4:eb5 5:g5? 6:c6! 8:g6-6 | 0:f5! 1:bb5? 2:d6 3:bb5? 4:f5 5:bb5? 6:d6! 8:f6 10:eb6 12:d6! 14:bb5 | 0:f5! 1:bb5? 2:d6 3:bb5? 4:f5 5:bb5? 6:d6! 8:f6-6 | 0:g5! 1:c6? 2:eb6 3:c6? 4:g5 5:c6? 6:eb6! 8:g6 10:f6 12:eb6! 14:c6 | 0:g5! 1:c6? 2:eb6 3:c6? 4:g5 5:c6? 6:eb6! 8:bb6-6 | 0:g5! 1:bb5? 2:d6 3:bb5? 4:g5 5:bb5? 6:d6! 8:g6 10:f6 12:d6! 14:bb5 | 0:d6-4! 4:f6-4 8:g6-8" },
      "lead.v": { notes: "0:eb5 2:c6 4:eb5 6:c6-4 | | 0:f5 2:d6 4:f5 6:d6-4 | | 0:g5 2:eb6 4:g5 6:eb6-4 | | 0:g5 2:d6 4:g5 6:d6-4 | " },
      pad: { play: ["sunrise"], notes: "c4+eb4+g4+c5-32 | | d4+f4+bb4-32 | | c4+eb4+g4-32 | | bb3+d4+g4-32 | " },
      top: { play: ["laser-cut"], notes: "| 12:c5-2 14:eb5-2 | | 12:d5-2 14:f5-2 | | 12:eb5-2 14:g5-2 | | 0:g5-8" }
    }, arr: "Intro 4 pad lead.v; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass pad; Break 4 lead pad; Hook 12 *; Outro 4 pad" },

  { id: "balcony", name: "Balcony", style: "Latin", mood: "Chill", bpm: 94, key: 9, kit: "heat", c: 6, mix: { drums: 1.32, bass: .38, lead: .5, keys: .41, pad: .35 }, chords: "c ab eb bb c ab f g",
    drums: { k: "X...x...x...x...", s: "...x..x....x..x. ...x..x....x..x. ...x..x....x..x. ...x..x....x.xx.", h: "..x...x...x...x.", z: "x.o.x.o.x.o.x.o.", p: "................ .........x..x...", r: "................ ................ ................ ..........o....." },
    drumsV: { k: "X...x...x...x...", s: "...x..x....x..x.", z: "x.o.x.o.x.o.x.o." },
    parts: {
      bass: { play: ["butter"], notes: "0:0-3 3:0-3 6:7-2 8:0-3 11:0-3 14:7-2 | =1 | =1 | 0:0-3 3:0-3 6:7-2 8:0-4 12:0-2 14:0-2 | =1 | =1 | 0:0-3 3:0-3 6:7-2 8:0-3 11:0-3 14:7-2 | 0:0-3 3:0-3 6:3-2 8:5-3 11:7-4" },
      lead: { play: ["muted-trumpet", "siren-song"], notes: "0:g5-3! 3:f5-3 6:eb5-6 14:d5-2 | 0:c5-6! 8:eb5-3 11:c5-5 | 0:g5-3! 3:bb5-3 6:g5-6 14:f5-2 | 0:d5-6! 8:f5-3 11:d5-5 | 0:g5-3! 3:ab5-3 6:g5-6 14:eb5-2 | 0:c6-6! 8:bb5-3 11:ab5-5 | 0:ab5-3! 3:g5-3 6:f5-6 14:eb5-2 | 0:d5-12" },
      "lead.v": { notes: "| 8:eb5-3? 11:c5-5? | | 8:f5-3? 11:d5-5? | | 8:bb5-3? 11:ab5-5? | | " },
      keys: { play: ["archtop", "dew"], notes: "0:c4 3:eb4 6:g4 8:c5 11:g4 14:eb4 | 0:ab3 3:c4 6:eb4 8:ab4 11:eb4 14:c4 | 0:eb3 3:bb3 6:eb4 8:g4 11:eb4 14:bb3 | 0:bb3 3:d4 6:f4 8:bb4 11:f4 14:d4 | =1 | =2 | 0:f3 3:c4 6:f4 8:ab4 11:f4 14:c4 | 0:g3 3:d4 6:f4 8:g4 11:bb4 14:g4" },
      pad: { play: ["velvet"], notes: "eb4+g4? | c4+eb4? | bb3+g4? | d4+f4? | =1 | =2 | c4+f4? | d4+g4?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "long-way-home", name: "Long way home", style: "Afro", mood: "Chill", bpm: 112, key: 5, kit: "rooftop", c: 2, mix: { drums: 1.04, bass: .4, keys: .27, lead: .54, pad: .22 }, chords: "c c f f ab ab g g",
    drums: { k: "X...x...x...x...", h: "..x...x...x...x.", z: "xoxoxoxoxoxoxoxo", r: "...x..x...x..x.. ...x..x....x....", p: "................ ......x..x..x...", c: "................ ............x..." },
    drumsV: { k: "X...x...x...x...", z: "xoxoxoxoxoxoxoxo", r: "...x..x...x..x.. ...x..x....x...." },
    parts: {
      bass: { play: ["log-roller"], notes: "3:0-1 6:0-2 9:0-1 11:12-1 13:0-3 | 3:0-1 6:0-1 7:0-1 10:7-2 12:0-1 13:-2-2 | 3:0-1 6:0-2 9:0-1 11:12-1 13:0-3 | 3:0-1 6:0-1 7:0-1 10:7-2 12:3-1 13:0-3 | =1 | 3:0-1 6:0-1 7:0-1 10:7-2 12:0-1 13:12-2 | =1 | 0:0-1 3:0-1 6:0-1 7:0-1 9:12-1 10:12-1 12:7-1 13:0-3" },
      keys: { play: ["night-keys", "vhs"], notes: "2:eb4+g4+bb4+d5-3 7:eb4+g4+bb4+d5-5? | 2:eb4+g4+bb4+c5-3 7:eb4+g4+bb4+c5-7? | 2:eb4+ab4+c5-3 7:eb4+ab4+c5-5? | 2:eb4+ab4+c5-3 7:f4+ab4+c5-7? | 2:eb4+g4+c5-3 7:eb4+g4+c5-5? | 2:c4+eb4+g4+bb4-3 7:c4+eb4+g4+bb4-7? | 2:d4+f4+bb4+c5-3 7:d4+f4+bb4-5? | 2:d4+f4+g4+bb4-3 7:d4+f4+g4+bb4-7?" },
      lead: { play: ["kalimba", "raindrop"], notes: "0:g5! 3:bb5 6:c6 8:g5? 11:eb5 14:g5 | 0:bb5! 3:g5 6:eb5-8 | 0:ab5! 3:c6 6:eb6 8:c6? 11:ab5 14:c6 | 0:bb5! 3:ab5 6:f5-8 | 0:eb5! 3:ab5 6:c6 8:ab5? 11:g5 14:eb5 | 0:c6! 3:bb5 6:g5-8 | 0:d5! 3:g5 6:bb5 8:g5? 11:f5 14:d5 | 0:f5! 3:d5 6:g5-8" },
      "lead.v": { notes: "| 0:bb5? 3:g5? 6:eb5-6? | | 0:bb5? 3:ab5? 6:f5-6? | | | | " },
      pad: { play: ["first-frost"], notes: "g4+c5? | g4+bb4? | ab4+c5? | ab4+c5? | eb4+c5? | eb4+c5? | d4+bb4? | d4+bb4?" }
    }, arr: "Intro 8 keys pad; Hook 8 *; Verse 16 drumsV keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "sugar-crash", name: "Sugar crash", style: "Hyperpop", mood: "Bright", bpm: 164, key: 4, major: 1, kit: "arcade", c: 1, mix: { drums: 1.14, bass: .29, lead: .41, keys: .23, top: .1 }, chords: "f g e a f g c c",
    drums: { k: "X.......X.....x. X.......X..x.... X.......X.....x. X.......X.x.x.x.", s: "....X.......X...", h: "..x...x...x...x. ..x...x...x.x.x.", v: "x.x.x.x.x.x.x.x.", y: "x............... ................ ................ ................" },
    drumsV: { k: "X.......X.....x. X.......X..x....", s: "....X.......X...", h: "..x...x...x...x." },
    parts: {
      bass: { play: ["coin-op"], notes: "0:0-2 2:12-2 4:0-2 6:12-2 8:0-2 10:12-2 12:0-2 14:12-2 | =1 | =1 | =1 | =1 | =1 | =1 | 0:0-2 2:12-2 4:0-2 6:12-2 8:0-2 10:0-2 12:7-2 14:7-2" },
      lead: { play: ["pogo"], notes: "0:c6! 3:b5 6:a5 8:c6! 11:e6 14:d6 | 0:b5! 3:a5 6:g5 8:b5! 11:d6-5 | 0:b5! 3:a5 6:g5 8:e5! 11:g5 14:b5 | 0:c6! 3:b5 6:a5-8 | =1 | 0:b5! 3:d6 6:g6 8:d6! 11:b5-5 | 0:e6! 3:d6 6:c6 8:g5! 11:c6 14:d6 | 0:e6-4! 4:d6-4 8:c6-8" },
      "lead.v": { notes: "0:c6? 3:b5? 6:a5-6? | | 0:b5? 3:a5? 6:g5-6? | | =1 | | 0:e6? 3:d6? 6:c6-6? | " },
      keys: { play: ["skyline"], notes: "a3+c4+f4 | b3+d4+g4 | b3+e4+g4 | c4+e4+a4 | =1 | =2 | c4+e4+g4 | c4+e4+g4" },
      top: { play: ["circuit"], notes: "0:f5 1:a5 2:c6 3:f6 4:c6 5:a5 6:f5 7:a5 8:c6 9:f6 10:c6 11:a5 12:f5 13:a5 14:c6 15:a5 | 0:g5 1:b5 2:d6 3:g6 4:d6 5:b5 6:g5 7:b5 8:d6 9:g6 10:d6 11:b5 12:g5 13:b5 14:d6 15:b5 | 0:e5 1:g5 2:b5 3:e6 4:b5 5:g5 6:e5 7:g5 8:b5 9:e6 10:b5 11:g5 12:e5 13:g5 14:b5 15:g5 | 0:a5 1:c6 2:e6 3:a6 4:e6 5:c6 6:a5 7:c6 8:e6 9:a6 10:e6 11:c6 12:a5 13:c6 14:e6 15:c6 | =1 | =2 | 0:g5 1:c6 2:e6 3:g6 4:e6 5:c6 6:g5 7:c6 8:e6 9:g6 10:e6 11:c6 12:g5 13:c6 14:e6 15:c6 | =7" }
    }, arr: "Intro 4 top; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass top; Break 4 keys lead; Hook 12 *; Outro 4 keys" },

  { id: "attic-dust", name: "Attic dust", style: "Lo-fi", mood: "Chill", bpm: 82, key: 10, major: 1, kit: "lamplight", swing: .55, c: 5, mix: { drums: 1.41, bass: .43, keys: .33, lead: .54 }, chords: "d g e a d g c c",
    drums: { k: "X.....xx..x..... x......x..x..... X.....xx..x..... x..x...x..x...x.", s: "....X.......X... ....X.......X..o", h: "x.x.x.x.x.x.x.x. x.x.x.xxx.x.x.x.", r: "................ ..........o.....", f: "o..............." },
    drumsV: { k: "X.....xx..x..... x......x..x.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["upright-bass", "butter"], notes: "0:0-4 4:7-2 6:10-2 8:12-4 12:10-2 14:7-2 | 0:0-4 4:4-2 6:7-2 8:10-4 12:9-2 14:7-2 | 0:0-4 4:7-2 6:10-2 8:12-4 12:10-2 14:7-2 | 0:0-4 4:3-2 6:7-2 8:10-4 12:7-4 | =1 | =2 | 0:0-4 4:4-2 6:7-2 8:9-4 12:7-2 14:4-2 | 0:0-8 10:7-2 12:4-2 14:2-2" },
      keys: { play: ["tape-piano", "vhs"], notes: "0:f3+a3+c4+e4-7 10:f3+a3+c4+e4-5? | 0:f3+a3+b3+e4-7 7:f3+a3+b3+e4-8? | 0:g3+b3+d4-7 10:g3+b3+d4+g4-5? | 0:g3+c4+e4-7 7:g3+c4+e4-8? | =1 | =2 | 0:e3+g3+b3+d4-7 10:e3+g3+b3+d4-5? | 0:e3+a3+b3+d4-14" },
      lead: { play: ["vibes", "moonstone"], notes: "4:e5 6:f5 8:a5-4! 12:g5 14:f5 | 0:e5-3 3:d5-5 10:b4 12:d5-4 | 4:d5 6:e5 8:g5-4! 12:b5 14:g5 | 0:e5-3 3:c5-9 | 4:e5 6:f5 8:c6-4! 12:a5 14:f5 | 0:g5-3 3:e5-5 10:d5 12:b4-4 | 0:c5-3 3:d5-3 6:e5-4 12:g5 14:a5 | 0:g5-10" },
      "lead.v": { notes: "| | 8:g5-4? 12:b5? 14:g5? | 0:e5-8? | | | | 0:g5-8?" }
    }, arr: "Intro 4 keys; Hook 4 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 4 *; Outro 4 keys" },

  { id: "trophy-room", name: "Trophy room", style: "Trap", mood: "Hype", bpm: 150, key: 7, kit: "titan", c: 3, mix: { drums: 1.12, bass: .38, lead: .36, keys: .31, top: .29 }, chords: "c c ab ab f f g g",
    drums: { k: "X.........x..... x.....x...x..x.. X.........x..... x..x..x...x.x... =1 =2 =3 x.x.x.....x.x.x.", s: "........X.......", c: "........x....... ........x.....x.", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x. x.x.x.x.x.x.x.x. x.x.2.x.x.x.4.4.", t: "................ ................ ................ ............x.x.", y: "x............... ................ ................ ................" },
    drumsV: { k: "X.........x..... x.....x...x..x..", s: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x." },
    parts: {
      bass: { play: ["beast"], notes: "0:0-9 10:0-6 | 0:0-6 6:0-4 10:0-3 13:0-3 | =1 | 0:0-3 3:0-3 6:0-4 10:0-2 12:-5-4 | =1 | =2 | =1 | 0:0-2 2:0-2 4:0-6 10:0-2 12:12~-2 14:0~-2" },
      lead: { play: ["brass", "eighty-four"], notes: "0:c4+c5-6! 6:g4+g5-4 10:f4+f5-2 12:eb4+eb5-4 | 0:d4+d5-6! 6:eb4+eb5-4 10:c4+c5-6 | 0:eb4+eb5-6! 6:c5+c6-4 10:bb4+bb5-2 12:ab4+ab5-4 | 0:g4+g5-6! 6:ab4+ab5-4 10:eb4+eb5-6 | 0:f4+f5-6! 6:ab4+ab5-4 10:g4+g5-2 12:f4+f5-4 | 0:eb4+eb5-6! 6:f4+f5-4 10:c4+c5-6 | 0:d4+d5-6! 6:g4+g5-4 10:f4+f5-2 12:d4+d5-4 | 0:g4+g5-14!" },
      "lead.v": { notes: "0:c4-6? 6:g4-4? 10:f4-2? 12:eb4-4? | | | | 0:f4-6? 6:ab4-4? 10:g4-2? 12:f4-4? | | | " },
      keys: { play: ["drill-strings", "paper-strings"], notes: "0:c4+g4-1! 2:c4+g4-1? 4:c4+g4-1 6:c4+g4-1? 8:eb4+g4-1! 10:eb4+g4-1? 12:d4+g4-1 14:d4+g4-1? | =1 | 0:c4+ab4-1! 2:c4+ab4-1? 4:c4+ab4-1 6:c4+ab4-1? 8:eb4+ab4-1! 10:eb4+ab4-1? 12:c4+ab4-1 14:c4+ab4-1? | =3 | 0:c4+f4-1! 2:c4+f4-1? 4:c4+f4-1 6:c4+f4-1? 8:ab4+f4-1! 10:ab4+f4-1? 12:c4+f4-1 14:c4+f4-1? | =5 | 0:d4+g4-1! 2:d4+g4-1? 4:d4+g4-1 6:d4+g4-1? 8:bb4+g4-1! 10:bb4+g4-1? 12:f4+g4-1 14:f4+g4-1? | =7" },
      top: { play: ["church-bells", "iron-gate"], notes: "0:c5-16 | | 0:ab4-16 | | 0:f5-16 | | 0:g4-16 | " }
    }, arr: "Intro 4 keys top; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Outro 4 keys" },

  { id: "glass-tower", name: "Glass tower", style: "Rage", mood: "Bright", bpm: 150, key: 6, major: 1, kit: "redroom", c: 4, mix: { drums: .99, bass: .34, lead: .49, pad: .14 }, chords: "f f g g a a e e",
    drums: { k: "X..x...x..x..... X..x...x..x..x.. X..x...x..x..... X..x..x...x.x... =1 =2 =3 X.x.X.x.........", c: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x.", o: "..............x. ................", y: "x............... ................ ................ ................ x............... ................ ................ ................" },
    drumsV: { k: "X..x...x..x..... X..x...x..x..x..", c: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["blown-out"], notes: "0:0-3 3:0-4 7:0-3 10:0-6 | 0:0-3 3:0-4 7:0-3 10:0-3 13:0-3 | =1 | =2 | =1 | =2 | =1 | 0:0-2 2:0-2 4:0-2 6:0-10" },
      lead: { play: ["bells", "ice-palace"], notes: "0:c6! 3:a5 6:e6 8:c6? 10:a5 12:g5! 14:a5 | 0:c6! 3:a5 6:f6-8 | 0:b5! 3:g5 6:d6 8:b5? 10:g5 12:e5! 14:g5 | 0:b5! 3:d6 6:g6-8 | 0:c6! 3:a5 6:e6 8:c6? 10:a5 12:b5! 14:c6 | 0:e6! 3:c6 6:a5-8 | 0:b5! 3:g5 6:e6 8:b5? 10:g5 12:d6! 14:b5 | 0:g5! 3:b5 6:e6-8" },
      "lead.v": { notes: "0:c6? 3:a5? 6:e6-6? | | 0:b5? 3:g5? 6:d6-6? | | 0:c6? 3:a5? 6:e6-6? | | 0:b5? 3:g5? 6:e6-6? | " },
      pad: { play: ["skyline"], notes: "0:a3+c4+f4+a4-3! 3:a3+c4+f4+a4-3 6:a3+c4+f4+a4-10 | a3+c4+f4 | 0:b3+d4+g4+b4-3! 3:b3+d4+g4+b4-3 6:b3+d4+g4+b4-10 | b3+d4+g4 | 0:c4+e4+a4-3! 3:c4+e4+a4-3 6:c4+e4+a4-10 | c4+e4+a4 | 0:b3+e4+g4-3! 3:b3+e4+g4-3 6:b3+e4+g4-10 | b3+e4+g4" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass pad; Break 4 lead pad; Hook 12 *; Outro 4 lead.v" },

  { id: "turbine", name: "Turbine", style: "Rage", mood: "Dark", bpm: 166, key: 8, kit: "titan", c: 7, mix: { drums: 1.05, bass: .38, lead: .19, bell: .19, top: .14 }, chords: "c c c c ab ab bb g",
    drums: { k: "X.....X..x..X... x..x..X.....x.x. =1 x..x..X..x.x.... =1 =2 =3 x.x.x.x.xxxx....", c: "....X.......X...", h: "xxxxxxxxxxxxxxxx xxxxxxxxxxxxxx2.", q: "................ ............x..x" },
    drumsV: { k: "X.....X..x..X... x..x..X.....x.x.", c: "....X.......X...", h: "x.xxx.xxx.xxx.xx" },
    parts: {
      bass: { play: ["shredder"], notes: "0:0-6 6:0-3 9:0-3 12:0-4 | 0:0-3 3:0-3 6:0-6 12:0-2 14:-2-2 | =1 | 0:0-3 3:0-3 6:0-3 9:0-2 11:12~-5 | =1 | 0:0-3 3:0-3 6:0-6 12:0-4 | 0:0-6 6:0-3 9:0-3 12:0-4 | 0:0-2 2:0-2 4:0-2 6:0-2 8:0-8" },
      lead: { play: ["chainsaw"], notes: "0:c3-6! 6:c3-3 9:eb3-3 12:d3-4 | 0:c3-3! 3:c3-3 6:g3-6! 12:f3-4 | 0:c3-6! 6:c3-3 9:eb3-3 12:f3-4 | 0:g3-3! 3:g3-3 6:c4-10! | 0:ab2-6! 6:c3-3 9:eb3-3 12:d3-4 | 0:c3-3! 3:c3-3 6:ab3-6! 12:g3-4 | 0:bb2-6! 6:d3-3 9:f3-3 12:d3-4 | 0:g3-3! 3:f3-3 6:d3-10!" },
      "lead.v": { notes: "0:c3-6? 6:c3-3? 9:eb3-3? 12:d3-4? | | =1 | | 0:ab2-6? 6:c3-3? 9:eb3-3? 12:d3-4? | | | " },
      bell: { play: ["laser-cut"], notes: "| 8:g5-1 9:g5-1 10:c6-1 12:bb5-3 | | 8:g5-1 9:g5-1 10:eb6-1 12:d6-3 | | 8:ab5-1 9:ab5-1 10:c6-1 12:bb5-3 | | 8:d5-1 9:f5-1 10:g5-1 12:bb5-3" },
      top: { play: ["machine-angels"], notes: "c5+g5-32 | | c5+eb5-32 | | ab4+eb5-32 | | bb4+f5 | bb4+d5" }
    }, arr: "Intro 4 top bell; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass top; Break 4 top bell; Hook 12 *; Outro 4 top" },

  { id: "mirage", name: "Mirage", style: "Psychedelic", mood: "Dark", bpm: 146, key: 3, kit: "titan", c: 5, mix: { drums: 1.12, bass: .42, lead: .28, keys: .35, pad: .31 }, chords: "c c ab ab f f g g",
    drums: { k: "X............x.. x.....x...x..... X............x.. x.....x......... =1 =2 =3 x..x..x...x..x..", s: "........X.......", c: "................ ........x.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.xxx.x.x. x.x.x.x.x.x.x.x. x.x.t.x.x.x.x.4.", t: "................ ................ ................ ..........x.x.x.", y: "x............... ................ ................ ................ ................ ................ ................ ................", o: "................ ................ ......x......... ................" },
    drumsV: { k: "X............x.. x.....x...x.....", s: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.xxx.x.x." },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-12 13:0-3 | 0:0-6 6:0-4 10:0-6 | 0:0-12 13:7-3 | 0:0-6 6:0-10 | =1 | =2 | 0:0-12 13:7-3 | 0:0-3 3:0-3 6:0-4 10:12~-3 13:0~-3" },
      lead: { play: ["overheat"], notes: "0:g4-6! 6:c5-4 10:bb4-2 12:g4-4 | 0:f4-4! 4:eb4-4 8:g4-8 | 0:g4-6! 6:eb5-4 10:d5-2 12:c5-4 | 0:bb4-4! 4:ab4-4 8:c5-8 | 0:c5-6! 6:f5-4 10:eb5-2 12:c5-4 | 0:bb4-4! 4:ab4-4 8:f4-8 | 0:g4-6! 6:d5-4 10:f5-2 12:eb5-4 | 0:d5-14!" },
      "lead.v": { notes: "| 8:g4-8? | | 8:c5-8? | | 8:f4-8? | | 0:d5-8?" },
      keys: { play: ["chapel-club"], notes: "0:c4+eb4+g4-2! 6:c4+eb4+g4-2 12:c4+eb4+g4-3? | 4:c4+eb4+g4-2? 10:d4+f4+g4-3 | 0:c4+eb4+ab4-2! 6:c4+eb4+ab4-2 12:c4+eb4+ab4-3? | 4:c4+eb4+ab4-2? 10:eb4+g4+ab4-3 | 0:c4+f4+ab4-2! 6:c4+f4+ab4-2 12:c4+f4+ab4-3? | 4:c4+f4+ab4-2? 10:c4+eb4+f4-3 | 0:bb3+d4+g4-2! 6:bb3+d4+g4-2 12:bb3+d4+g4-3? | 4:bb3+d4+g4-2? 10:d4+f4+g4-3" },
      pad: { play: ["deep-end"], notes: "c4+g4-32 | | ab3+eb4-32 | | f3+c4-32 | | g3+d4-32 | " }
    }, arr: "Intro 8 pad keys; Hook 8 *; Verse 16 drumsV bass pad; Hook 8 *; Break 4 lead.v pad; Verse 16 drumsV bass keys; Hook 8 *; Outro 8 pad lead.v" },

  { id: "canyon", name: "Canyon", style: "Psychedelic", mood: "Spacey", bpm: 134, key: 0, kit: "backseat", c: 6, mix: { drums: 1.12, bass: .42, lead: .43, top: .13, pad: .23 }, chords: "f f c c ab ab eb bb",
    drums: { k: "X.....x..x...... ..x...x......x.. X.....x..x...... ..x...x...x..... =1 =2 =3 x..x..x..x..x...", s: "........X.......", h: "x.x.x.x.x.x.x.x. x.xxx.x.x.x.2.x. x.x.x.x.x.x.x.x. x.x.t.x.x.xxx.4.", p: "...x............ ............x... ...x............ ................", z: "....o.......o..." },
    drumsV: { k: "X.....x..x...... ..x...x......x..", s: "........X.......", h: "x.x.x.x.x.x.x.x. x.xxx.x.x.x.2.x." },
    parts: {
      bass: { play: ["beast"], notes: "0:0-6 6:0-3 9:0-6 | 2:0-4 6:0-6 13:0-3 | 0:0-6 6:0-3 9:0-6 | 2:0-4 6:0-4 10:7~-6 | =1 | =2 | =1 | 0:0-3 3:0-3 6:0-3 9:0-3 12:0-4" },
      lead: { play: ["twang", "vhs"], notes: "0:f3+c4! 3:ab4 6:c5 9:g4 12:ab4-4 | 0:c4! 3:ab4 6:eb5 9:c5 12:ab4-4 | 0:c4+g4! 3:bb4 6:eb5 9:d5 12:bb4-4 | 0:g4! 3:bb4 6:c5 9:g4 12:eb4-4 | 0:ab3+eb4! 3:g4 6:c5 9:bb4 12:g4-4 | 0:eb4! 3:g4 6:eb5 9:c5 12:g4-4 | 0:eb4+bb4! 3:d5 6:g5 9:f5 12:d5-4 | 0:bb3+f4! 3:bb4 6:d5 9:c5 12:bb4-4" },
      "lead.v": { notes: "0:f3+c4 3:ab4 6:c5-9? | | 0:c4+g4 3:bb4 6:eb5-9? | | 0:ab3+eb4 3:g4 6:c5-9? | | 0:eb4+bb4 3:d5 6:g5-9? | " },
      top: { play: ["choir-oo", "breathe"], notes: "ab4+c5 | ab4+c5 | 0:g4+bb4-12 12:g4+c5-4 | g4+eb5 | c5+eb5 | c5+eb5 | bb4 | bb4+d5" },
      pad: { play: ["dead-planet"], notes: "f3+c4-32 | | c4+g4-32 | | ab3+eb4-32 | | eb3+bb3 | f3+bb3" }
    }, arr: "Intro 4 lead pad; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass pad; Break 4 lead top; Hook 8 *; Outro 4 lead.v top" },

  { id: "black-moon", name: "Black moon", style: "Psychedelic", mood: "Dark", bpm: 154, key: 11, kit: "midnight", c: 0, mix: { drums: 1.06, bass: .39, lead: .3, keys: .32, top: .23 }, chords: "c c eb eb f f ab g",
    drums: { k: "X.....x......... x.....x..x..x... X.....x......... x..x..x..x...... =1 =2 =3 x.x...x..x..x.x.", s: "........X.......", n: "........x.......", h: "x..x..x.x..x..x. x..x..x.x.x.t.x. x..x..x.x..x..x. x..x..x.xxx.3.4.", t: "................ ................ ................ ............x.xx", y: "x............... ................ ................ ................ ................ ................ ................ ................" },
    drumsV: { k: "X.....x......... x.....x..x..x...", s: "........X.......", h: "x..x..x.x..x..x." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-6 6:0-10 | 0:0-6 6:0-3 9:0-3 12:0-4 | 0:0-6 6:0-10 | 0:0-3 3:0-3 6:0-3 9:0-7 | =1 | =2 | =1 | 0:0-6 6:0-3 9:12~-3 12:0~-4" },
      lead: { play: ["talk-to-me"], notes: "0:c5-5! 6:g4-2 8:bb4-3 12:c5-4 | 0:eb5-5! 6:d5-2 8:c5-7 | 0:bb4-5! 6:g4-2 8:bb4-3 12:eb5-4 | 0:f5-5! 6:eb5-2 8:bb4-7 | 0:c5-5! 6:ab4-2 8:c5-3 12:f5-4 | 0:g5-5! 6:f5-2 8:c5-7 | 0:eb5-5! 6:c5-2 8:ab4-3 12:c5-4 | 0:d5-5! 6:bb4-2 8:g4-7" },
      "lead.v": { notes: "| 8:c5-7? | | 8:bb4-7? | | 8:c5-7? | | 8:g4-7?" },
      keys: { play: ["soft-organ", "chapel-club"], notes: "c4+eb4+g4? | c4+d4+g4? | bb3+eb4+g4? | bb3+eb4+f4? | c4+f4+ab4? | c4+eb4+ab4? | c4+eb4+ab4? | bb3+d4+g4?" },
      top: { play: ["glass-sky", "first-frost"], notes: "0:g5-16 | | 0:bb5-16 | | 0:ab5-16 | | 0:c6-16 | 0:bb5-16" }
    }, arr: "Intro 8 keys top; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass lead.v; Break 4 lead top; Hook 8 *; Outro 4 keys" },

  // Digicore: rage drums under bright video game melodies, mostly major, with a change of pace inside the song.
  { id: "save-point", name: "Save point", skip: "bass", style: "Digicore", mood: "Bright", bpm: 150, key: 1, major: 1, kit: "redroom", c: 3, mix: { drums: 1.01, bass: .37, lead: .44, keys: .24, top: .13 }, chords: "f c g a f c g g",
    drums: { k: "X.....x...X..x.. x..x......X..... X.....x...X..x.. x..x..x...x.x...", c: "....X.......X...", h: "x.xxx.x.x.xxx.x. x.x.x.3.x.x.x.4.", q: "................ ................ ................ ..........x..x..", y: "x............... ................ ................ ................" },
    drumsV: { k: "X.....x...X..x.. x..x......X.....", c: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.x.3.x.x.x.x." },
    parts: {
      bass: { play: ["blown-out"], notes: "0:0-6 6:0-4 10:0-3 13:0-3 | 0:0-3 3:0-7 10:0-4 14:-1-2 | 0:0-6 6:0-4 10:0-3 13:0-3 | 0:0-3 3:0-7 10:0-2 12:-2-2 14:-4-2 | =1 | =2 | =3 | 0:0-3 3:0-3 6:0-4 10:0-2 12:12~-2 14:0~-2" },
      lead: { play: ["one-up"], notes: "0:a5-3! 3:c6-3 6:a5-2 8:g5-4 12:f5-2 14:g5-2 | 0:e5-6! 6:g5-2 8:c6-6 14:b5-2 | 0:b5-3! 3:d6-3 6:b5-2 8:a5-4 12:g5-4 | 0:e6-6! 6:c6-2 8:a5-8 | =1 | 0:e5-3! 3:g5-3 6:e6-6 12:d6-2 14:c6-2 | 0:d6-6! 6:b5-2 8:g5-4 12:a5-2 14:b5-2 | 0:d6-12!" },
      "lead.v": { notes: "| 8:c6-6? 14:b5-2? | | 8:a5-8? | | 6:e6-6? 12:d6-4? | | " },
      keys: { play: ["skyline"], notes: "0:f3+a3+c4+g4-10 10:f3+a3+c4-6? | 0:e3+g3+c4+g4-10 10:e3+g3+c4-6? | 0:d3+g3+b3+g4-10 10:d3+g3+b3-6? | 0:e3+a3+c4+g4-10 10:e3+a3+c4-6? | =1 | =2 | =3 | 0:d3+g3+c4-8 8:d3+g3+b3-8" },
      top: { play: ["circuit"], notes: "0:f5 2:c6 3:a5 5:g5 6:c6 8:f5 10:c6 11:a5 13:g5 14:c6 | 0:e5 2:c6 3:g5 5:e5 6:c6 8:e5 10:c6 11:g5 13:e5 14:c6 | 0:d5 2:b5 3:g5 5:d5 6:b5 8:d5 10:b5 11:g5 13:d5 14:b5 | 0:e5 2:c6 3:a5 5:e5 6:c6 8:e5 10:c6 11:a5 13:e5 14:c6 | =1 | =2 | =3 | =3" }
    }, arr: "Intro 4 top keys; Hook 8 *; Verse 16 drumsV bass top; Hook 8 *; Verse 8 drumsV bass keys lead.v; Break 4 keys lead; Hook 12 *; Outro 4 top" },

  { id: "boss-fight", name: "Boss fight", style: "Digicore", mood: "Hype", bpm: 160, key: 4, kit: "titan", c: 7, mix: { drums: 1.01, bass: .35, keys: .34, lead: .38, pad: .23 }, chords: "c c ab bb c c f g",
    drums: { k: "X..x..X...x..x.. X..x..X...x.x.x. X..x..X...x..x.. xxxxxxxx........ =1 =2 =3 xxxxxxxxxxxx....", s: "....X.......X...", h: "x...x...x...x...", y: "x............... ................ x............... ................", t: "................ ................ ................ ........x.x.x.x." },
    drumsV: { k: "X..x..X...x..x.. X..x..X...x.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x." },
    parts: {
      bass: { play: ["short-fuse"], notes: "0:0-3 3:0-3 6:0-4 10:0-3 13:0-3 | =1 | =1 | 0:0-3 3:0-3 6:0-4 10:0-2 12:2-2 14:0-2 | =1 | =1 | =1 | 0:0-8 8:0-2 10:0-2 12:3-2 14:-2-2" },
      keys: { play: ["power-chords", "overheat"], notes: "0:c3-3! 3:c3-1? 4:c3-1? 6:c3-4! 10:eb3-3! 13:f3-3! | 0:c3-3! 3:c3-1? 4:c3-1? 6:c3-4! 10:bb2-3! 13:g2-3! | 0:ab2-3! 3:ab2-1? 4:ab2-1? 6:ab2-4! 10:c3-3! 13:ab2-3! | 0:bb2-3! 3:bb2-1? 4:bb2-1? 6:bb2-4! 10:d3-3! 13:bb2-3! | =1 | =2 | 0:f2-3! 3:f2-1? 4:f2-1? 6:f2-4! 10:ab2-3! 13:c3-3! | 0:g2-8! 8:g2-2! 10:g2-2! 12:bb2-2! 14:f2-2!" },
      lead: { play: ["one-up"], notes: "0:c6 1:g5 2:eb6 3:g5 4:d6 5:g5 6:c6-2 8:bb5 9:g5 10:c6-4 | 0:c6 1:g5 2:eb6 3:g5 4:f6 5:g5 6:eb6-2 8:d6-2 10:bb5-4 | 0:c6 1:ab5 2:eb6 3:ab5 4:d6 5:ab5 6:c6-2 8:bb5 9:ab5 10:c6-4 | 0:d6 1:bb5 2:f6 3:bb5 4:eb6 5:bb5 6:d6-2 8:c6-2 10:d6-4 | =1 | 0:c6 1:g5 2:g6 3:g5 4:f6 5:g5 6:eb6-2 8:f6-2 10:g6-6! | 0:ab6-4! 4:g6-2 6:f6-4 10:eb6-2 12:f6-4 | 0:d6-8! 8:g6-2 10:f6-2 12:d6-2 14:bb5-2" },
      "lead.v": { notes: "| 10:c6-1? 11:d6-1? 12:eb6-4? | | 10:d6-1? 11:eb6-1? 12:f6-4? | | 10:c6-1? 11:d6-1? 12:eb6-4? | | " },
      pad: { play: ["choir-hits", "machine-angels"], notes: "0:c4+g4-4 | | 0:ab3+eb4-4 | | 0:c4+g4-4 | | 0:f4+c5-4 | 0:g4+d5-4" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass keys; Break 4 lead pad; Hook 12 *; Outro 4 lead" },

  { id: "heart-piece", name: "Heart piece", style: "Digicore", mood: "Sad", bpm: 144, key: 10, major: 1, kit: "candy", c: 1, mix: { drums: 1.18, bass: .39, keys: .3, lead: .29, pad: .18 }, chords: "a f c g a f c e",
    drums: { k: "X......x..x..... ..x....x..x...x. X......x..x..... ..x....x..x.x...", s: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.xxx.x.x.x.3. x.x.x.x.x.x.x.x. x.x.xxx.x.3.x.6.", o: "................ ..............x." },
    drumsV: { k: "X......x..x..... ..x....x..x...x.", s: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.xxx.x.x.x.3." },
    parts: {
      bass: { play: ["two-floors"], notes: "0:0-7 7:0-3 10:0-6 | 2:0-5 7:0-3 10:0-4 14:12-2 | 0:0-7 7:0-3 10:0-6 | 2:0-5 7:0-3 10:0-4 14:2-2 | =1 | =2 | =3 | 2:0-5 7:0-3 10:0-6" },
      keys: { play: ["zero-g"], notes: "0:a4-3 3:e5-3 6:c5-2 8:b4-3 11:e5-3 14:c5-2 | 0:a4-3 3:f5-3 6:c5-2 8:g4-3 11:e5-3 14:c5-2 | 0:g4-3 3:e5-3 6:c5-2 8:b4-3 11:e5-3 14:g4-2 | 0:g4-3 3:d5-3 6:b4-2 8:a4-3 11:d5-3 14:b4-2 | =1 | =2 | =3 | 0:g4-3 3:e5-3 6:b4-2 8:g4-3 11:d5-3 14:b4-2" },
      lead: { play: ["siren-song"], notes: "0:e5-6! 6:d5-2 8:c5-6 14:d5-2 | 0:c5-4! 4:a4-10 | 0:g5-6! 6:e5-2 8:d5-4 12:c5~-4 | 0:d5-12! 14:d5-2 | 0:e5-6! 6:g5-2 8:a5-6 14:g5-2 | 0:e5-4! 4:c5-8 12:d5-2 14:e5-2 | 0:g5-4! 4:e5-4 8:d5-4 12:e5~-4 | 0:b4-12!" },
      "lead.v": { notes: "| 4:c5-2? 6:a4-8? | | 8:d5-2? 10:b4-6? | | 4:c5-2? 6:a4-8? | | " },
      pad: { play: ["machine-angels"], notes: "a4+c5+e5? | a4+c5+f5? | g4+c5+e5? | g4+b4+d5? | =1 | =2 | =3 | g4+b4+e5?" }
    }, arr: "Intro 4 keys pad; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Break 4 keys lead; Hook 8 *; Outro 4 keys" },

  { id: "lag-spike", name: "Lag spike", style: "Digicore", mood: "Hype", bpm: 156, key: 6, kit: "redroom", c: 0, mix: { drums: .98, bass: .36, lead: .4, bell: .26, keys: .25 }, chords: "c c eb eb f f ab bb",
    drums: { k: "X..x......x..x.. x.....x..x...... X..x......x..x.. x.x...x.x...xxxx", s: "........X.......", c: "........X.......", h: "xxxxxxxxxxxxxxxx xxxxxx3.xxxxxx4.", q: "................ ............x.x." },
    drumsV: { k: "X..x......x..x.. x.....x..x......", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.3.x.x.x.4." },
    parts: {
      bass: { play: ["blown-out"], notes: "0:0-3 3:0-6 10:0-3 13:12-3 | 0:0-6 6:0-3 9:0-7 | 0:0-3 3:0-6 10:0-3 13:12-3 | 0:0-2 2:0-4 6:0-2 8:0-4 12:0-1 13:0-1 14:0-1 15:0-1 | =1 | =2 | =1 | =4" },
      lead: { play: ["red-eye"], notes: "0:g5-2! 2:g5-1 3:g5-3 6:f5-2 8:eb5-2 10:f5-3 13:eb5-3 | 0:c5-6! 8:eb5-2 10:f5-2 12:g5-4 | 0:bb5-2! 2:bb5-1 3:bb5-3 6:g5-2 8:f5-2 10:g5-3 13:f5-3 | 0:eb5-6! 8:f5-2 10:g5-2 12:bb5-4 | 0:c6-2! 2:c6-1 3:c6-3 6:bb5-2 8:ab5-2 10:bb5-3 13:ab5-3 | 0:f5-6! 8:g5-2 10:ab5-2 12:c6-4 | 0:eb6-2! 2:eb6-1 3:eb6-3 6:c6-2 8:bb5-2 10:c6-6 | 0:d6-8! 8:c6-2 10:bb5-2 12:f5-4" },
      bell: { play: ["gold-teeth"], notes: "| 0:c6 2:eb6 4:g6 6:eb6 | | 0:eb6 2:g6 4:bb6 6:g6 | | 0:f6 2:ab6 4:c7 6:ab6 | | 0:bb5 1:d6 2:f6 3:bb6 4:f6 5:d6 6:bb5" },
      keys: { play: ["skyline"], notes: "c4+eb4+g4 | | bb3+eb4+g4 | | c4+f4+ab4 | | c4+eb4+ab4 | bb3+d4+f4" }
    }, arr: "Intro 4 bell keys; Hook 8 *; Verse 16 drumsV bass bell; Hook 8 *; Verse 8 drumsV bass keys; Break 4 keys lead; Hook 12 *; Outro 4 keys" },

  // The verse is trap, the hook turns into a dance floor.
  { id: "final-form", name: "Final form", style: "Digicore", mood: "Bright", bpm: 148, key: 8, major: 1, kit: "nineclub", c: 4, mix: { drums: 1.19, bass: .39, keys: .19, lead: .41, pad: .23 }, chords: "a f g c a f g e",
    drums: { k: "X...X...X...X... X...X...X...X.x.", c: "....X.......X...", o: "..x...x...x...x.", h: "x.x.x.x.x.x.x.x.", y: "x............... ................ ................ ................ ................ ................ ................ ................" },
    drumsV: { k: "X......x..x..... x.....x...x.....", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.3.x.6." },
    parts: {
      bass: { play: ["short-fuse"], notes: "2:0-2 6:0-2 10:0-2 14:0-2 | =1 | =1 | =1 | =1 | =1 | =1 | 2:0-2 6:0-2 10:0-2 12:3-2 14:7-2" },
      keys: { play: ["neon-sign"], notes: "0:a4+c5+e5-2 3:a4+c5+e5-2 6:a4+c5+e5-2 10:a4+c5+e5-2 13:g4+c5+e5-2 | 0:a4+c5+f5-2 3:a4+c5+f5-2 6:a4+c5+f5-2 10:a4+c5+f5-2 13:a4+c5+e5-2 | 0:g4+b4+d5-2 3:g4+b4+d5-2 6:g4+b4+d5-2 10:g4+b4+d5-2 13:a4+b4+d5-2 | 0:g4+c5+e5-2 3:g4+c5+e5-2 6:g4+c5+e5-2 10:g4+c5+e5-2 13:g4+b4+d5-2 | =1 | =2 | =3 | 0:g4+b4+e5-2 3:g4+b4+e5-2 6:g4+b4+e5-2 10:g4+b4+e5-2 13:g4+b4+e5-3" },
      lead: { play: ["ice-palace"], notes: "0:e6-2! 2:a6-4 6:e6-2 8:d6-2 10:c6-2 12:d6-2 14:e6-2 | 0:c6-2! 2:f6-4 6:c6-2 8:a5-2 10:c6-6 | 0:d6-2! 2:g6-4 6:d6-2 8:c6-2 10:b5-2 12:c6-2 14:d6-2 | 0:e6-6! 6:d6-2 8:c6-2 10:g5-6 | =1 | 0:c6-2! 2:f6-4 6:e6-2 8:f6-2 10:a6-6 | 0:g6-4! 4:d6-2 6:b5-2 8:d6-2 10:g6-2 12:a6-2 14:b6-2 | 0:g6-4! 4:e6-4 8:b5-8" },
      "lead.v": { notes: "0:e5-6? 6:d5-2? 8:c5-8? | | 0:d5-6? 6:c5-2? 8:b4-8? | | 0:e5-6? 6:d5-2? 8:c5-8? | | | " },
      pad: { play: ["sunrise"], notes: "a3+e4+c5? | a3+f4+c5? | b3+g4+d5? | c4+g4+e5? | =1 | =2 | =3 | b3+g4+e5?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV pad lead.v; Break 4 pad keys; Hook 12 *; Outro 4 pad" },

  // Country and rock, on real guitars, basses and pianos.
  { id: "gravel-road", name: "Gravel road", style: "Country", mood: "Sad", bpm: 138, key: 7, major: 1, kit: "backseat", c: 5, mix: { drums: 1.15, bass: .42, keys: .3, lead: .48, low: .37 }, chords: "c g a f c g f f",
    drums: { k: "X.........x..... ..x...x...x..... X.........x..... ..x...x...x..x..", n: "........X.......", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x. x.x.x.x.x.x.x.x. x.x.3.x.x.x.x.3." },
    drumsV: { k: "X.........x..... ..x...x...x.....", n: "........X.......", h: "x...x...x...x..." },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-9 10:0-6 | 2:0-4 6:0-4 10:0-6 | =1 | 2:0-4 6:0-4 10:0-6 | =1 | =2 | =1 | 2:0-4 6:0-4 10:0-2 12:2-2 14:7-2" },
      keys: { play: ["acoustic", "dew"], notes: "0:c3-8 2:g3 4:c4 6:e4 8:c3-8 10:g3 12:c4 14:d4 | 0:g2-8 2:g3 4:b3 6:d4 8:g2-8 10:g3 12:b3 14:d4 | 0:a2-8 2:g3 4:c4 6:e4 8:a2-8 10:g3 12:c4 14:e4 | 0:f2-8 2:f3 4:a3 6:c4 8:f2-8 10:f3 12:a3 14:c4 | =1 | =2 | 0:f2-8 2:f3 4:a3 6:c4 8:f2-8 10:g3 12:a3 14:c4 | 0:f2-8 2:f3 4:a3 6:c4 8:f2-8 10:a3 12:c4 14:d4" },
      lead: { play: ["slide-guitar", "siren-song"], notes: "0:e5-6! 6:g5-2 8:e5-8 | 0:d5-4! 4:b4-10 | 0:c5-6! 6:d5-2 8:e5-6 14:d5-2 | 0:c5-4! 4:a4-10 | 0:e5-6! 6:g5-2 8:a5-4 12:g5-4 | 0:d5-6! 6:e5-2 8:d5-2 10:b4-6 | 0:c5-4! 4:a4-4 8:c5-4 12:d5-4 | 0:c5-14!" },
      "lead.v": { notes: "| | 10:e5-2? 12:d5-4? | 0:c5-4? 4:a4-8? | | | 10:c5-2? 12:d5-4? | 0:c5-10?" },
      low: { play: ["acoustic-strum", "vhs"], notes: "0:c3-8! 8:c3-3 11:c3-5? | 0:g2-8! 8:g2-3 11:g2-5? | 0:a2-8! 8:a2-3 11:a2-5? | 0:f2-8! 8:f2-3 11:f2-5? | =1 | =2 | =4 | =4" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "front-porch", name: "Front porch", style: "Country", mood: "Bright", bpm: 104, key: 2, major: 1, kit: "livehall", c: 2, mix: { drums: 1.5, bass: 1.5, keys: .27, low: .4, lead: .47 }, chords: "c f c g a f g c",
    drums: { k: "X.......X......." , s: "..o.X.oo..o.X.o.", h: "x.x.x.x.x.x.x.x.", y: "x............... ................ ................ ................ ................ ................ ................ ................" },
    drumsV: { k: "X.......X.......", r: "....X.......X...", h: "..x...x...x...x." },
    parts: {
      bass: { play: ["pick-bass", "butter"], notes: "0:0-6 8:-5-6 | 0:0-6 8:7-6 | 0:0-6 8:-5-4 12:4-2 14:5-2 | 0:0-6 8:-5-6 | 0:0-6 8:-5-6 | 0:0-6 8:7-6 | 0:0-6 8:-5-4 12:2-2 14:4-2 | 0:0-6 8:-5-4 12:0-4" },
      keys: { play: ["banjo", "raindrop"], notes: "0:g4 1:c5 2:e4 3:g4 4:c4 5:g4 6:e4 7:c5 8:g4 9:e4 10:c4 11:g4 12:e4 13:c5 14:g4 15:e4 | 0:a4 1:c5 2:f4 3:a4 4:c4 5:a4 6:f4 7:c5 8:a4 9:f4 10:c4 11:a4 12:f4 13:c5 14:a4 15:f4 | =1 | 0:g4 1:b4 2:d4 3:g4 4:b3 5:g4 6:d4 7:b4 8:g4 9:d4 10:b3 11:g4 12:d4 13:b4 14:g4 15:d4 | 0:a4 1:c5 2:e4 3:a4 4:c4 5:a4 6:e4 7:c5 8:a4 9:e4 10:c4 11:a4 12:e4 13:c5 14:a4 15:e4 | =2 | =4 | =1" },
      low: { play: ["acoustic-strum", "vhs"], notes: "4:c3-3! 7:c3-1? 12:c3-4! | 4:f2-3! 7:f2-1? 12:f2-4! | =1 | 4:g2-3! 7:g2-1? 12:g2-4! | 4:a2-3! 7:a2-1? 12:a2-4! | =2 | =4 | =1" },
      lead: { play: ["harmonica", "night-whistle"], notes: "0:e5-4! 4:g5-4 8:g5-6 14:a5-2 | 0:c6-4! 4:a5-4 8:f5-8 | 0:e5-4! 4:g5-4 8:e5-4 12:c5-4 | 0:d5-14! | 0:c5-4! 4:e5-4 8:a5-6 14:g5-2 | 0:f5-4! 4:a5-4 8:c6-8 | 0:b5-4! 4:a5-2 6:g5-2 8:f5-4 12:d5-4 | 0:c5-14!" },
      "lead.v": { notes: "| | | 0:d5-6? 6:e5-2? 8:d5-6? | | | | 0:c5-10?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass low lead.v; Hook 8 *; Outro 4 keys" },

  { id: "last-call", name: "Last call", style: "Country", mood: "Sad", bpm: 74, key: 0, major: 1, kit: "livehall", c: 6, mix: { drums: 1.5, bass: 1.19, keys: .28, lead: .55, pad: .22 }, chords: "c e a f c g f g",
    drums: { k: "X.....x.X.......", s: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.xx", y: "x............... ................ ................ ................", t: "................ ................ ................ .............xx." },
    drumsV: { k: "X.......X.......", r: "....x.......x...", h: "x...x...x...x..." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-6 6:0-2 8:7-6 14:4-2 | 0:0-6 6:0-2 8:7-6 14:3-2 | 0:0-6 6:0-2 8:7-6 14:-2-2 | 0:0-6 6:0-2 8:7-4 12:9-2 14:7-2 | 0:0-6 6:0-2 8:7-6 14:-1-2 | 0:0-6 6:0-2 8:7-6 14:-2-2 | 0:0-6 6:0-2 8:7-4 12:4-4 | 0:0-6 6:0-2 8:-5-4 12:2-2 14:4-2" },
      keys: { play: ["studio-upright", "vhs"], notes: "0:e4+g4+c5-4! 4:g4-2? 6:e4+c5-2 8:e4+g4+c5-4 12:g4-2? 14:d5-2 | 0:e4+g4+b4-4! 4:g4-2? 6:e4+b4-2 8:e4+g4+b4-4 12:g4-2? 14:b4-2 | 0:e4+a4+c5-4! 4:a4-2? 6:e4+c5-2 8:e4+a4+c5-4 12:b4-2? 14:c5-2 | 0:f4+a4+c5-4! 4:a4-2? 6:f4+c5-2 8:f4+a4+c5-4 12:g4-2? 14:a4-2 | =1 | 0:d4+g4+b4-4! 4:g4-2? 6:d4+b4-2 8:d4+g4+b4-4 12:a4-2? 14:b4-2 | =4 | 0:d4+g4+c5-6! 6:d4+g4+b4-8" },
      lead: { play: ["slide-guitar", "siren-song"], notes: "0:g5-6! 6:e5-2 8:d5-2 10:c5-6 | 0:b4-6! 6:d5-2 8:e5-8 | 0:c5-4! 4:e5-4 8:a5-6 14:g5-2 | 0:f5-4! 4:e5-2 6:c5-10 | 0:g5-6! 6:a5-2 8:g5-2 10:e5-6 | 0:d5-6! 6:e5-2 8:b4-8 | 0:c5-4! 4:d5-4 8:f5-4 12:e5-4 | 0:d5-14!" },
      "lead.v": { notes: "| 8:e5-2? 10:d5-2? 12:b4-4? | | 8:c5-2? 10:a4-6? | | 8:d5-2? 10:b4-6? | | " },
      pad: { play: ["gospel-organ", "chapel-club"], notes: "g3+c4+e4? | g3+b3+e4? | a3+c4+e4? | a3+c4+f4? | =1 | g3+b3+d4? | =4 | =6" }
    }, arr: "Intro 4 keys; Hook 4 *; Verse 8 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "garage-door", name: "Garage door", style: "Rock", mood: "Hype", bpm: 168, key: 9, major: 1, kit: "livehall", c: 7, mix: { drums: 1.29, bass: 1.26, keys: .34, lead: .49 }, chords: "c g a f c g f f",
    drums: { k: "X.....x.X.x.....", s: "....X.......X...", o: "x...x...x...x...", y: "x............... ................ ................ ................ x............... ................ ................ ................", t: "................ ................ ................ ................ ................ ................ ................ ........x.x.xxxx" },
    drumsV: { k: "X.....x.X.x.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["pick-bass", "short-fuse"], notes: "0:0-2 2:0-2 4:0-2 6:0-2 8:0-2 10:0-2 12:0-2 14:-1-2 | 0:0-2 2:0-2 4:0-2 6:0-2 8:0-2 10:0-2 12:0-2 14:0-2 | 0:0-2 2:0-2 4:0-2 6:0-2 8:0-2 10:0-2 12:-2-2 14:-4-2 | 0:0-2 2:0-2 4:0-2 6:0-2 8:0-4 12:4-2 14:7-2 | =1 | =2 | 0:0-2 2:0-2 4:0-2 6:0-2 8:0-2 10:0-2 12:4-2 14:2-2 | 0:0-6 8:2-4 12:2-2 14:4-2" },
      keys: { play: ["power-chords", "overheat"], notes: "0:c3-6! 6:c3-2! 8:c3-4! 12:c3-2? 14:c3-2? | 0:g2-6! 6:g2-2! 8:g2-4! 12:g2-2? 14:g2-2? | 0:a2-6! 6:a2-2! 8:a2-4! 12:a2-2? 14:a2-2? | 0:f2-6! 6:f2-2! 8:f2-4! 12:f2-2? 14:f2-2? | =1 | =2 | =4 | 0:f2-8! 8:g2-8!" },
      "keys.v": { notes: "0:c3-2? 2:c3-2? 4:c3-2? 6:c3-2? 8:c3-2? 10:c3-2? 12:c3-2? 14:c3-2? | 0:g2-2? 2:g2-2? 4:g2-2? 6:g2-2? 8:g2-2? 10:g2-2? 12:g2-2? 14:g2-2? | 0:a2-2? 2:a2-2? 4:a2-2? 6:a2-2? 8:a2-2? 10:a2-2? 12:a2-2? 14:a2-2? | 0:f2-2? 2:f2-2? 4:f2-2? 6:f2-2? 8:f2-2? 10:f2-2? 12:f2-2? 14:f2-2? | =1 | =2 | =4 | =4" },
      lead: { play: ["distorted-guitar", "overheat"], notes: "0:e5-4! 4:g5-2 6:e5-2 8:c5-8 | 0:d5-4! 4:g5-2 6:d5-2 8:b4-8 | 0:e5-4! 4:g5-2 6:a5-2 8:g5-4 12:e5-4 | 0:c5-4! 4:d5-2 6:c5-10 | 0:e5-4! 4:g5-2 6:e5-2 8:c6-8 | 0:b5-4! 4:g5-2 6:d5-2 8:g5-8 | 0:a5-4! 4:g5-4 8:f5-4 12:e5-4 | 0:c5-6! 8:d5-6" },
      "lead.v": { notes: "| | | 8:c5-2? 10:d5-2? 12:e5-4? | | | | " }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys.v; Hook 8 *; Verse 8 drumsV bass keys.v lead.v; Break 4 lead; Hook 16 *; Outro 4 keys" },

  { id: "slow-burn", name: "Slow burn", style: "Rock", mood: "Dark", bpm: 84, key: 4, kit: "livehall", c: 5, mix: { drums: 1.5, bass: 1.5, keys: .4, low: .29, lead: .47 }, chords: "c ab eb bb c ab f g",
    drums: { k: "X.....x..x.x....", s: "....X.......X...", o: "x...x...x...x...", y: "x............... ................ ................ ................ ................ ................ ................ ................", t: "................ ................ ................ ................ ................ ................ ................ ............xxx." },
    drumsV: { k: "X.......x.x.....", r: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["growl-bass", "tube-heart"], notes: "0:0-6 6:0-3 9:0-2 11:0-5 | =1 | =1 | 0:0-6 6:0-3 9:0-2 11:0-3 14:-3-2 | =1 | =1 | =1 | 0:0-6 6:0-3 9:0-2 11:3-3 14:-2-2" },
      keys: { play: ["clean-electric", "dew"], notes: "0:c3-8 2:g3 4:c4 6:eb4 8:d4-4 12:g3 14:c4 | 0:ab2-8 2:eb3 4:c4 6:eb4 8:d4-4 12:eb3 14:c4 | 0:eb3-8 2:bb3 4:eb4 6:g4 8:f4-4 12:bb3 14:eb4 | 0:bb2-8 2:f3 4:bb3 6:d4 8:c4-4 12:f3 14:bb3 | =1 | =2 | 0:f2-8 2:c3 4:ab3 6:c4 8:bb3-4 12:c3 14:ab3 | 0:g2-8 2:d3 4:bb3 6:d4 8:f4-4 12:d4 14:bb3" },
      low: { play: ["power-chords", "overheat"], notes: "0:c3-6! 6:c3-3! 9:c3-2! 11:c3-5! | 0:ab2-6! 6:ab2-3! 9:ab2-2! 11:ab2-5! | 0:eb3-6! 6:eb3-3! 9:eb3-2! 11:eb3-5! | 0:bb2-6! 6:bb2-3! 9:bb2-2! 11:bb2-5! | =1 | =2 | 0:f2-6! 6:f2-3! 9:f2-2! 11:f2-5! | 0:g2-6! 6:g2-3! 9:g2-2! 11:g2-5!" },
      lead: { play: ["distorted-guitar", "overheat"], notes: "0:g5-8! 8:f5-2 10:eb5-6 | 0:c5-10! 12:d5-2 14:eb5-2 | 0:g5-6! 6:bb5-2 8:g5-8 | 0:f5-10! 12:eb5-2 14:d5-2 | 0:eb5-8! 8:g5-2 10:c6-6 | 0:bb5-4! 4:ab5-4 8:g5-8 | 0:ab5-6! 6:g5-2 8:f5-4 12:eb5-4 | 0:d5-14!" },
      "lead.v": { notes: "| | 8:g5-2? 10:f5-6? | | | | 8:f5-2? 10:eb5-6? | 0:d5-10?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 8 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "leather-seat", name: "Leather seat", style: "Rock", mood: "Hype", bpm: 112, key: 11, kit: "livehall", c: 4, mix: { drums: 1.5, bass: 1.11, lead: .48, keys: .26, low: .28 }, chords: "c c eb f c c bb f",
    drums: { k: "X..x....X.x.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.x.", y: "x............... ................ ................ ................", q: "x...x...x...x..." },
    drumsV: { k: "X..x....X.x.....", s: "....X.......X...", h: "x...x...x...x..." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-2 3:0-3 6:3-2 8:5-2 10:3-2 12:0-4 | 0:0-2 3:0-3 6:3-2 8:0-2 10:-2-2 12:0-4 | 0:0-2 3:0-3 6:4-2 8:0-4 12:0-4 | 0:0-2 3:0-3 6:2-2 8:0-4 12:-2-4 | =1 | =2 | 0:0-2 3:0-3 6:2-2 8:0-4 12:0-4 | 0:0-2 3:0-3 6:3-2 8:5-2 10:3-2 12:0-4" },
      lead: { play: ["twang", "vhs"], notes: "0:c4-2! 3:c4-3 6:eb4-2 8:f4-2 10:eb4-2 12:c4-4 | 0:c4-2! 3:c4-3 6:eb4-2 8:c4-2 10:bb3-2 12:c4-4 | 0:eb4-2! 3:eb4-3 6:g4-2 8:bb4-4 12:g4-4 | 0:f4-2! 3:f4-3 6:g4-2 8:f4-4 12:eb4-4 | =1 | 0:c4-2! 3:c4-3 6:eb4-2 8:g4-4 12:bb4-4 | 0:bb4-2! 3:bb4-3 6:c5-2 8:bb4-2 10:f4-6 | 0:f4-2! 3:f4-3 6:ab4-2 8:bb4-2 10:ab4-2 12:f4-4" },
      "lead.v": { notes: "0:c4-2? 3:c4-3? 6:eb4-2? | | 0:c4-2? 3:c4-3? 6:eb4-2? | | 0:c4-2? 3:c4-3? 6:eb4-2? | | 0:c4-2? 3:c4-3? 6:eb4-2? | " },
      keys: { play: ["gospel-organ", "chapel-club"], notes: "4:g4+c5+eb5-2! 12:g4+c5+eb5-3! | 4:g4+c5+eb5-2! 12:g4+c5+eb5-3! | 4:g4+bb4+eb5-2! 12:g4+bb4+eb5-3! | 4:ab4+c5+f5-2! 12:ab4+c5+f5-3! | =1 | =2 | 4:f4+bb4+d5-2! 12:f4+bb4+d5-3! | 4:ab4+c5+f5-2! 8:ab4+c5+f5-8!" },
      low: { play: ["muted-guitar", "quick-stab"], notes: "0:c3 2:c3? 3:g3 5:c3? 6:c4 8:c3 10:c3? 11:g3 13:bb3 14:c4 | =1 | 0:eb3 2:eb3? 3:bb3 5:eb3? 6:eb4 8:eb3 10:eb3? 11:bb3 13:d4 14:eb4 | 0:f3 2:f3? 3:c4 5:f3? 6:f4 8:f3 10:f3? 11:c4 13:eb4 14:f4 | =1 | =1 | 0:bb2 2:bb2? 3:f3 5:bb2? 6:bb3 8:bb2 10:bb2? 11:f3 13:ab3 14:bb3 | =4" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass low; Hook 8 *; Verse 8 drumsV bass low lead.v; Hook 8 *; Outro 4 lead" },

  { id: "mixtape-heart", name: "Mixtape heart", style: "Rock", mood: "Sad", bpm: 154, key: 3, major: 1, kit: "round80", c: 1, mix: { drums: 1.04, bass: .37, keys: .24, lead: .53, low: .29 }, chords: "f g a e f g c c",
    drums: { k: "X.....x......... X.....x...x..... X.....x......... X..x..x...x...x.", c: "........X.......", s: "........X....... ........X.....o. ........X....... ........X...o.o.", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.3.x.x. x.x.x.x.x.x.x.x. x.x.x.6.x.x.x.3.", y: "x............... ................ ................ ................" },
    drumsV: { k: "X.....x......... X.....x...x.....", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.3.x.x." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-6 6:0-10 | 0:0-6 6:0-4 10:0-6 | 0:0-6 6:0-8 14:-2-2 | 0:0-6 6:0-4 10:0-4 14:3-2 | 0:0-6 6:0-10 | 0:0-6 6:0-4 10:0-6 | 0:0-6 6:0-10 | 0:0-3 3:0-3 6:0-4 10:7-4 14:4-2" },
      keys: { play: ["muted-guitar", "pogo"], notes: "0:f4 2:a4 3:c5 5:a4 6:e5 8:f4 10:a4 11:c5 13:a4 14:c5 | 0:g4 2:b4 3:d5 5:b4 6:e5 8:g4 10:b4 11:d5 13:b4 14:d5 | 0:a4 2:c5 3:e5 5:c5 6:g5 8:a4 10:c5 11:e5 13:c5 14:e5 | 0:g4 2:b4 3:e5 5:b4 6:g5 8:g4 10:b4 11:e5 13:b4 14:d5 | =1 | =2 | 0:g4 2:c5 3:e5 5:c5 6:g5 8:g4 10:c5 11:e5 13:c5 14:e5 | 0:g4 2:c5 3:e5 5:c5 6:g5 8:g4 10:c5 11:d5 13:c5 14:b4" },
      lead: { play: ["clean-electric", "zero-g"], notes: "0:c5-4! 4:a4-4 8:c5-4 12:e5-4 | 0:d5-6! 6:b4-2 8:g4-8 | 0:c5-4! 4:e5-4 8:g5-6 14:e5-2 | 0:e5-6! 6:d5-2 8:b4-8 | 0:c5-4! 4:a4-4 8:c5-4 12:a5-4 | 0:g5-6! 6:d5-2 8:b4-4 12:d5-4 | 0:e5-6! 6:d5-2 8:c5-8 | 0:g4-14!" },
      "lead.v": { notes: "| 8:d5-2? 10:b4-6? | | 8:e5-2? 10:b4-6? | | 8:d5-2? 10:g4-6? | | " },
      low: { play: ["power-chords", "overheat"], notes: "f2! | g2! | a2! | e2! | f2! | g2! | c3! | c3!" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Break 4 keys lead; Hook 8 *; Outro 4 keys" },

  // More for the styles that had only one or two.
  { id: "wrong-number", name: "Wrong number", style: "Melodic", mood: "Sad", bpm: 142, key: 6, kit: "midnight", c: 3, mix: { drums: 1.11, bass: .38, keys: .27, lead: .26, pad: .19 }, chords: "f ab eb bb f ab c g",
    drums: { k: "X.......x.x..... ..x...x.....x... X.......x.x..... ..x...x.x...x.x.", s: "........X....... ........X......o", h: "x.x.x.x.x.x.x.x. x.x.x.4.x.x.x.x. x.x.x.x.x.x.x.x. x.t.x.x.x.x.6.x.", o: "................ ................ ................ ..........x....." },
    drumsV: { k: "X.......x.x..... ..x...x.....x...", s: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.4.x.x.x.x." },
    parts: {
      bass: { play: ["glider"], notes: "0:0-8 8:0-2 10:0-6 | 2:0-4 6:0-6 12:0-4 | 0:0-8 8:0-2 10:0-4 14:2~-2 | 2:0-4 6:0-6 12:0-2 14:-3~-2 | =1 | =2 | 0:0-8 8:0-2 10:0-6 | 2:0-4 6:0-6 12:0-2 14:-2~-2" },
      keys: { play: ["nylon", "dew"], notes: "0:f3-8 2:c4 3:ab4 5:c4 6:g4-2 8:f3-8 10:c4 11:ab4 13:c4 14:g4 | 0:ab3-8 2:eb4 3:c5 5:eb4 6:bb4-2 8:ab3-8 10:eb4 11:c5 13:eb4 14:bb4 | 0:eb3-8 2:bb3 3:g4 5:bb3 6:f4-2 8:eb3-8 10:bb3 11:g4 13:bb3 14:f4 | 0:bb3-8 2:f4 3:d5 5:f4 6:c5-2 8:bb3-8 10:f4 11:d5 13:f4 14:c5 | =1 | =2 | 0:c3-8 2:g3 3:eb4 5:g3 6:d4-2 8:c3-8 10:g3 11:eb4 13:g3 14:d4 | 0:g3-8 2:d4 3:bb4 5:d4 6:f4-2 8:g3-8 10:d4 11:bb4 13:d4 14:g4" },
      lead: { play: ["talk-to-me"], notes: "0:c5-3! 3:eb5-3 6:f5-4 10:eb5-2 12:c5-4 | 0:c5-3! 3:eb5-3 6:ab5-6 12:g5-2 14:f5-2 | 0:g5-6! 6:f5-2 8:eb5-2 10:bb4-6 | 0:d5-6! 6:f5-2 8:d5-8 | 0:c5-3! 3:eb5-3 6:f5-4 10:g5-2 12:ab5-4 | 0:c6-6! 6:bb5-2 8:ab5-4 12:g5-4 | 0:g5-4! 4:eb5-4 8:c5-8 | 0:d5-12!" },
      "lead.v": { notes: "| | 8:eb5-2? 10:bb4-6? | | | 8:ab5-4? 12:g5-4? | | " },
      pad: { play: ["harp-fog", "breathe"], notes: "c4+f4+ab4? | c4+eb4+ab4? | bb3+eb4+g4? | bb3+d4+f4? | =1 | =2 | c4+eb4+g4? | bb3+d4+g4?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass pad lead.v; Break 4 keys pad; Hook 8 *; Outro 4 keys" },

  { id: "half-awake", name: "Half awake", style: "Melodic", mood: "Chill", bpm: 128, key: 2, major: 1, kit: "snowfall", c: 5, mix: { drums: 1.19, bass: .45, keys: .33, lead: .49, pad: .17 }, chords: "e f a g e f c c",
    drums: { k: "X.........x..... ......x...x..... X.........x..x.. ......x...x.....", s: "........X.......", h: "x..x..x.x..x..x. x..x..x.x.x.3.x.", q: "................ ............x..." },
    drumsV: { k: "X.........x..... ......x...x.....", s: "........X.......", h: "x..x..x.x..x..x." },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-10 10:0-6 | 6:0-4 10:0-6 | 0:0-10 10:0-6 | 6:0-4 10:0-4 14:2-2 | =1 | =2 | 0:0-10 10:0-3 13:0-3 | 6:0-4 10:0-2 12:2-4" },
      keys: { play: ["hand-pan", "dew"], notes: "0:e3 3:b3 6:g4 9:d4 12:b3 14:g3 | 0:f3 3:c4 6:a4 9:e4 12:c4 14:a3 | 0:a3 3:e4 6:c5 9:g4 12:e4 14:c4 | 0:g3 3:d4 6:b4 9:a4 12:d4 14:b3 | =1 | =2 | 0:g3 3:e4 6:c5 9:g4 12:e4 14:c4 | 0:g3 3:e4 6:d5 9:g4 12:e4 14:d4" },
      lead: { play: ["cello", "siren-song"], notes: "0:g4-6! 6:b4-2 8:d5-8 | 0:c5-10! 10:a4-6 | 0:c5-6! 6:d5-2 8:e5-8 | 0:d5-10! 10:b4-6 | 0:g4-6! 6:b4-2 8:e5-8 | 0:f5-6! 6:e5-2 8:c5-8 | 0:e5-8! 8:d5-4 12:c5-4 | 0:g4-14!" },
      "lead.v": { notes: "| 0:c5-10? | | 0:b4-10? | | 0:c5-10? | | " },
      pad: { play: ["breathe"], notes: "g3+b3+e4? | a3+c4+f4? | a3+c4+e4? | g3+b3+d4? | =1 | =2 | g3+c4+e4? | =7" }
    }, arr: "Intro 4 keys pad; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "north-side", name: "North side", style: "Drill", mood: "Dark", bpm: 143, key: 1, kit: "estate", c: 0, mix: { drums: 1.22, bass: .42, keys: .32, lead: .46, pad: .22 }, chords: "c c f f ab ab g g",
    drums: { k: "X.....x...x..... ...x..x.....x... X.....x...x..x.. ...x..x..x..x...", s: "......X......... ....X.....X.....", h: "x..x..x.x..x..x. x..x..x.x.3.x.x. x..x..x.x..x..x. x..x..x.t...x.4.", q: "..............x. ................" },
    drumsV: { k: "X.....x...x..... ...x..x.....x...", s: "......X......... ....X.....X.....", h: "x..x..x.x..x..x. x..x..x.x.3.x.x." },
    parts: {
      bass: { play: ["door-knock"], notes: "0:0-6 6:0-4 10:12~-3 13:0~-3 | 3:0-3 6:0-6 12:0-2 14:3~-2 | 0:0-6 6:0-4 10:0-3 13:12~-3 | 3:0-3 6:0-3 9:-2-3 12:0-4 | =1 | 3:0-3 6:0-6 12:0-2 14:2~-2 | =3 | 3:0-3 6:0-3 9:3-3 12:0-4" },
      keys: { play: ["drill-strings", "paper-strings"], notes: "0:c4 2:g4 3:eb4 6:c4 8:ab4 9:g4 11:eb4 14:d4 | 0:c4 2:g4 3:eb4 6:c4 8:bb4 9:g4 11:d4 14:eb4 | 0:f4 2:c5 3:ab4 6:f4 8:bb4 9:ab4 11:f4 14:g4 | 0:f4 2:c5 3:ab4 6:f4 8:eb5 9:c5 11:ab4 14:g4 | 0:ab3 2:eb4 3:c4 6:ab3 8:g4 9:eb4 11:c4 14:bb3 | 0:ab3 2:eb4 3:c4 6:eb4 8:ab4 9:g4 11:eb4 14:c4 | 0:g3 2:d4 3:bb3 6:g3 8:f4 9:d4 11:bb3 14:c4 | 0:g3 2:d4 3:bb3 6:d4 8:g4 9:f4 11:d4 14:bb3" },
      lead: { play: ["pan-flute", "night-whistle"], notes: "0:g5-6! 6:ab5-2 8:g5-3 11:eb5-5 | 0:d5-6! 6:eb5-2 8:c5-8 | 0:f5-6! 6:g5-2 8:ab5-3 11:c6-5 | 0:bb5-3! 3:ab5-3 6:f5-10 | 0:eb5-6! 6:g5-2 8:ab5-3 11:g5-5 | 0:c5-14! | 0:d5-6! 6:f5-2 8:g5-3 11:bb5-5 | 0:g5-14!" },
      "lead.v": { notes: "| 8:c5-6? | | 6:f5-8? | | 8:c5-6? | | " },
      pad: { play: ["choir-oo", "machine-angels"], notes: "c4+g4? | c4+eb4? | c4+f4? | f4+ab4? | c4+eb4? | eb4+ab4? | d4+g4? | bb3+d4?" }
    }, arr: "Intro 4 keys pad; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass pad lead.v; Hook 8 *; Outro 4 keys" },

  { id: "gate-code", name: "Gate code", style: "Drill", mood: "Hype", bpm: 140, key: 11, kit: "titan", c: 7, mix: { drums: 1.1, bass: .41, lead: .41, keys: .29, pad: .22 }, chords: "c bb ab g c bb f g",
    drums: { k: "X..x..x......x.. ..x...x..x...... X..x..x......x.. ..x...x..x..x.x.", s: "......X......... ....X......X....", h: "x..x..x..x..x.x. x..x..x..x..x.3.", y: "x............... ................ ................ ................", r: "..........x..x.. ................" },
    drumsV: { k: "X..x..x......x.. ..x...x..x......", s: "......X......... ....X......X....", h: "x..x..x..x..x.x." },
    parts: {
      bass: { play: ["beast"], notes: "0:0-3 3:0-3 6:0-7 13:0-3 | 2:0-4 6:0-3 9:0-5 14:-2~-2 | 0:0-3 3:0-3 6:0-7 13:0-3 | 2:0-4 6:0-3 9:0-3 12:3-2 14:0-2 | =1 | =2 | =1 | 2:0-4 6:0-3 9:0-3 12:12~-2 14:0~-2" },
      lead: { play: ["iron-gate"], notes: "0:c5-3! 3:g5-3 6:eb5-6 12:d5-4 | 0:bb4-3! 3:f5-3 6:d5-10 | 0:ab4-3! 3:eb5-3 6:c5-6 12:bb4-4 | 0:g4-3! 3:d5-3 6:bb4-10 | 0:c5-3! 3:g5-3 6:eb5-6 12:g5-4 | 0:bb5-3! 3:f5-3 6:d5-10 | 0:ab5-3! 3:f5-3 6:c5-6 12:eb5-4 | 0:d5-14!" },
      "lead.v": { notes: "0:c5-3? 3:g5-3? 6:eb5-8? | | 0:ab4-3? 3:eb5-3? 6:c5-8? | | 0:c5-3? 3:g5-3? 6:eb5-8? | | 0:ab5-3? 3:f5-3? 6:c5-8? | " },
      keys: { play: ["brass-stabs", "eighty-four"], notes: "0:c3+c4-2! 6:c3+c4-2 13:g3-2 | 0:bb2+bb3-2! 6:bb2+bb3-2 9:f3-2 | 0:ab2+ab3-2! 6:ab2+ab3-2 13:eb3-2 | 0:g2+g3-2! 6:g2+g3-2 9:d3-2 12:g3-2 | =1 | =2 | 0:f3+f4-2! 6:f3+f4-2 13:c4-2 | =4" },
      pad: { play: ["monks", "dead-planet"], notes: "c3+g3? | bb2+f3? | ab2+eb3? | g2+d3? | =1 | =2 | f2+c3? | =4" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass pad; Hook 12 *; Outro 4 pad" },

  { id: "last-train", name: "Last train", style: "R&B", mood: "Chill", bpm: 86, key: 3, major: 1, swing: .35, kit: "lamplight", c: 6, mix: { drums: 1.48, bass: 1.16, keys: .31, lead: .5, pad: .31 }, chords: "f e d c f e a g",
    drums: { k: "X.....x..x...... X..x......x.....", s: "....X.......X... ....X..o....X...", h: "x.x.x.x.x.x.x.x. x.x.xxx.x.x.x.x.", r: "..........o....." },
    drumsV: { k: "X.....x..x...... X..x......x.....", n: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-5 6:0-2 8:7-2 10:9-2 12:7-4 | 0:0-5 6:0-2 8:7-2 10:10-2 12:7-4 | 0:0-5 6:0-2 8:7-2 10:10-2 12:3-4 | 0:0-5 6:0-2 8:4-2 10:7-2 12:4-4 | =1 | =2 | 0:0-5 6:0-2 8:7-2 10:10-2 12:3-4 | 0:0-5 6:0-2 8:7-2 10:9-2 12:7-2 14:4-2" },
      keys: { play: ["glass-keys", "vhs"], notes: "0:a3+c4+e4+g4-6! 7:a3+c4+e4+g4-8? | 0:g3+b3+d4+g4-6! 7:g3+b3+d4+g4-8? | 0:f3+a3+c4+e4-6! 7:f3+a3+c4+e4-8? | 0:e3+g3+b3+d4-6! 7:e3+g3+b3+d4-8? | =1 | =2 | 0:g3+c4+e4+b4-6! 7:g3+c4+e4+a4-8? | 0:f3+a3+c4+e4-6! 7:f3+a3+b3+d4-8?" },
      lead: { play: ["trumpet", "night-whistle"], notes: "4:e5-2 6:g5-4! 10:e5-2 12:c5-4 | 0:d5-6! 6:b4-8 | 4:c5-2 6:e5-4! 10:f5-2 12:a5-4 | 0:g5-6! 6:e5-8 | 4:e5-2 6:g5-4! 10:a5-2 12:c6-4 | 0:b5-6! 6:g5-8 | 0:c6-3! 3:b5-3 6:a5-4 10:e5-6 | 0:d5-12!" },
      "lead.v": { notes: "| 8:b4-6? | | 8:e5-6? | | 8:g5-6? | | " },
      pad: { play: ["velvet"], notes: "c4+e4? | b3+d4? | a3+c4? | g3+b3? | c4+e4? | b3+d4? | c4+e4? | a3+d4?" }
    }, arr: "Intro 4 keys; Hook 4 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 4 *; Outro 4 keys" },

  { id: "rear-view", name: "Rear view", style: "R&B", mood: "Hype", bpm: 108, key: 9, kit: "nineclub", c: 2, mix: { drums: 1.17, bass: .34, keys: .27, lead: .3, pad: .21 }, chords: "c f c f ab g c c",
    drums: { k: "X..x..x...x..... X..x..x...x..x..", s: "....X.......X...", c: "....X.......X...", h: "x.xxx.xxx.xxx.xx", o: "................ ..............x." },
    drumsV: { k: "X..x..x...x.....", c: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["rubber-band"], notes: "0:0-2 3:0-1 4:12-1 6:10-2 8:7-1 10:0-2 13:-2-1 14:0-2 | =1 | =1 | 0:0-2 3:0-1 4:12-1 6:10-2 8:7-1 10:0-2 12:2-2 14:3-2 | 0:0-2 3:0-1 4:12-1 6:11-2 8:7-1 10:0-2 13:-1-1 14:0-2 | 0:0-2 3:0-1 4:12-1 6:10-2 8:7-1 10:0-2 12:3-2 14:7-2 | =1 | =1" },
      keys: { play: ["funk-box"], notes: "0:eb4+g4 2:eb4+g4? 3:g4+bb4! 6:eb4+g4 8:f4 9:eb4+g4! 12:c4 14:eb4+g4 | 0:eb4+ab4 2:eb4+ab4? 3:ab4+c5! 6:eb4+ab4 8:g4 9:eb4+ab4! 12:c4 14:eb4+ab4 | =1 | =2 | =2 | 0:d4+f4 2:d4+f4? 3:f4+bb4! 6:d4+f4 8:g4 9:d4+f4! 12:bb3 14:d4+f4 | =1 | =1" },
      lead: { play: ["talk-to-me"], notes: "2:g5-2! 4:bb5-2 6:c6-4 10:bb5-2 12:g5-4 | 2:ab5-2! 4:g5-2 6:f5-10 | 2:g5-2! 4:bb5-2 6:c6-4 10:eb6-2 12:d6-4 | 2:c6-2! 4:ab5-2 6:f5-10 | 0:c6-4! 4:bb5-2 6:ab5-4 10:g5-6 | 0:g5-4! 4:f5-2 6:d5-10 | 2:eb5-2! 4:f5-2 6:g5-4 10:f5-2 12:eb5-4 | 0:c5-12!" },
      "lead.v": { notes: "| 6:f5-8? | | 6:f5-8? | | 6:d5-8? | | " },
      pad: { play: ["paper-strings"], notes: "eb5+g5? | f5+ab5? | eb5+g5? | f5+ab5? | c5+eb5? | d5+g5? | eb5+g5? | eb5+g5?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass pad lead.v; Hook 8 *; Outro 4 keys" },

  { id: "read-receipt", name: "Read receipt", style: "R&B", mood: "Sad", bpm: 134, key: 7, kit: "round80", c: 1, mix: { drums: 1.23, bass: .45, keys: .28, lead: .5, pad: .24 }, chords: "ab bb g c ab bb c c",
    drums: { k: "X............x.. ..x.......x..... X............x.. ..x...x...x.....", n: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.3.x.x.x.x.t. x.x.x.x.x.x.x.x. x.6.x.x.x.x.x.x.", z: "..o...o...o...o." },
    drumsV: { k: "X............x.. ..x.......x.....", n: "........X.......", h: "x...x...x...x..." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-13 13:0-3 | 2:0-8 10:0-6 | 0:0-13 13:0-3 | 2:0-8 10:0-6 | =1 | =2 | 0:0-13 13:0-3 | 2:0-4 6:0-4 10:0-4 14:-2-2" },
      keys: { play: ["funk-keys", "vhs"], notes: "0:g3+c4+eb4+bb4-12 12:g3+c4+eb4-4? | 0:ab3+c4+d4+f4-12 12:f4-2? 14:g4-2? | 0:f3+bb3+d4+g4-12 12:d4-2? 14:f4-2? | 0:g3+bb3+eb4-12 12:d4-2? 14:c4-2? | =1 | =2 | 0:g3+bb3+eb4-12 12:g3+bb3+d4-4? | 0:g3+bb3+c4+eb4-14" },
      lead: { play: ["vocal-chops", "talk-to-me"], notes: "0:c5-3! 3:eb5-3 6:g5-2 8:eb5-6 | 0:d5-3! 3:f5-3 6:bb5-2 8:f5-6 | 0:bb4-3! 3:d5-3 6:g5-2 8:f5-2 10:d5-6 | 0:eb5-8! | 0:c5-3! 3:eb5-3 6:ab5-2 8:g5-6 | 0:f5-3! 3:g5-3 6:bb5-2 8:c6-6 | 0:g5-3! 3:eb5-3 6:c5-8 | 8:g4-2 10:bb4-2 12:c5-4" },
      "lead.v": { notes: "| 8:f5-6? | | 0:eb5-8? | | 8:g5-6? | | " },
      pad: { play: ["first-frost"], notes: "c5+g5? | d5+f5? | d5+g5? | eb5+g5? | c5+g5? | d5+f5? | eb5+g5? | c5+g5?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "sky-mall", name: "Sky mall", style: "Plugg", mood: "Spacey", bpm: 152, key: 5, major: 1, kit: "candy", c: 3, mix: { drums: 1.34, bass: .42, keys: .22, lead: .5, pad: .24 }, chords: "c e f f c e a g",
    drums: { k: "X.......x....x.. ....x.....x..... X.......x....x.. ....x..x..x...x.", n: "........X.......", c: "................ ........X.......", h: "x.x.x.x.x.x.x.x. x.xxx.x.x.x.x.3. x.x.x.x.x.x.x.x. x.xxx.x.x.6.x.x.", r: "..x..x.......... ..........x..x.." },
    drumsV: { k: "X.......x....x.. ....x.....x.....", n: "........X.......", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-7 8:0-4 13:0-3 | 4:0-5 10:0-6 | 0:0-7 8:0-4 13:0-3 | 4:0-5 10:0-3 13:-1-3 | =1 | =2 | 0:0-7 8:0-4 13:-2-3 | 4:0-3 7:0-3 10:0-3 14:2-2" },
      keys: { play: ["night-keys", "vhs"], notes: "0:b3+d4+e4+g4-7 8:b3+d4+e4+g4-5? | 0:g3+b3+d4+g4-7 8:g3+b3+d4+f4-1? 10:g3+b3+d4+g4-5? | 0:a3+c4+e4+g4-7 8:a3+c4+e4+g4-5? | 4:a3+c4+e4+g4-9? | =1 | =2 | 0:g3+c4+e4+b4-7 8:g3+c4+e4+b4-5? | 0:g3+b3+d4+a4-7 8:g3+b3+d4+a4-5?" },
      lead: { play: ["music-box", "moonstone"], notes: "0:g5 2:b5 4:e6-4! 10:d6 12:b5-4 | 2:g5 4:b5-4! 8:d6-6 | 0:a5 2:c6 4:g6-4! 10:e6 12:c6-4 | 2:a5 4:c6-4! 8:e6-6 | 0:g5 2:b5 4:e6-4! 10:g6 12:e6-4 | 2:d6 4:b5-4! 8:g5-6 | 0:e6 2:c6 4:a5-4! 10:c6 12:e6-4 | 2:d6 4:b5-4! 8:g5-6" },
      "lead.v": { notes: "| 4:b5-4? 8:d6-6? | | | | 4:b5-4? 8:g5-6? | | " },
      pad: { play: ["glass-sky", "first-frost"], notes: "e5+g5? | d5+g5? | e5+a5? | c5+a5? | =1 | =2 | e5+a5? | d5+b5?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass keys lead.v; Hook 8 *; Outro 4 keys" },

  { id: "bubble-tea", name: "Bubble tea", style: "Plugg", mood: "Chill", bpm: 138, key: 0, major: 1, kit: "round80", c: 4, mix: { drums: 1.12, bass: .42, keys: .21, lead: .51 }, chords: "d g c a d g e a",
    drums: { k: "X......x....x... ..x....x........ X......x....x... ..x....x..x.x...", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.t...x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.3.3.x.", q: "...x............ ..............x.", o: "..............x. ................" },
    drumsV: { k: "X......x....x... ..x....x........", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.t...x.x.x.x." },
    parts: {
      bass: { play: ["two-floors"], notes: "0:0-6 7:0-4 12:0-4 | 2:0-4 7:0-6 14:4-2 | 0:0-6 7:0-4 12:0-4 | 2:0-4 7:0-6 14:3-2 | =1 | =2 | 0:0-6 7:0-4 12:3-4 | 2:0-4 7:0-3 10:3-2 12:0-4" },
      keys: { play: ["ukulele", "dew"], notes: "0:f4+a4+c5+e5-3! 3:f4+a4+c5-2? 6:f4+a4+c5+e5-4 11:f4+a4+c5-3? | 0:f4+a4+b4+e5-3! 3:f4+a4+b4-2? 6:f4+g4+b4+d5-4 11:f4+g4+b4-3? | 0:e4+g4+b4+d5-3! 3:e4+g4+b4-2? 6:e4+g4+b4+d5-4 11:e4+g4+c5-3? | 0:e4+g4+c5+e5-3! 3:e4+g4+c5-2? 6:e4+a4+c5+e5-4 11:e4+a4+c5-3? | =1 | =2 | 0:d4+g4+b4+e5-3! 3:d4+g4+b4-2? 6:e4+g4+b4+d5-4 11:e4+g4+b4-3? | =4" },
      lead: { play: ["ocarina", "night-whistle"], notes: "0:a5-2! 2:c6-4 6:e6-2 8:d6-2 10:c6-6 | 0:b5-2! 2:d6-4 6:b5-8 | 0:g5-2! 2:b5-4 6:d6-2 8:c6-2 10:g5-6 | 0:a5-10! | 0:a5-2! 2:c6-4 6:f6-2 8:e6-2 10:d6-6 | 0:b5-2! 2:d6-4 6:e6-2 8:d6-8 | 0:b5-2! 2:e6-4 6:d6-2 8:b5-2 10:g5-6 | 0:a5-12!" },
      "lead.v": { notes: "| 6:b5-8? | | 0:a5-10? | | 6:e6-2? 8:d6-6? | | " }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass lead.v; Hook 8 *; Outro 4 keys" },

  { id: "pump-seven", name: "Pump seven", style: "Memphis", mood: "Dark", bpm: 144, key: 5, kit: "backseat", c: 5, mix: { drums: 1.03, bass: .4, lead: .48, keys: .4 }, chords: "c c c c ab g f g",
    drums: { k: "X...x.....x..... X...x.....x.x.x. X...x.....x..... X.x.x...x.x.x.x.", s: "........X.......", c: "........X....... ........X...X...", h: "xxxxxxxxxxxxxxxx", q: "x..x..x...x..x.. x..x..x....x.x..", o: "................ ..............x." },
    drumsV: { k: "X...x.....x..... X...x.....x.x.x.", c: "........X.......", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-4 4:0-6 10:0-6 | 0:0-4 4:0-6 10:0-2 12:0-2 14:-2-2 | =1 | 0:0-2 2:0-2 4:0-4 8:0-2 10:0-2 12:3-2 14:0-2 | =1 | =1 | =1 | 0:0-4 4:0-6 10:0-2 12:3-2 14:-2-2" },
      lead: { play: ["church-bells", "iron-gate"], notes: "0:c5-4! 4:c5-4 8:eb5-4 12:d5-4 | 0:c5-8! 8:g4-8 | 0:c5-4! 4:c5-4 8:g5-4 12:f5-4 | 0:eb5-8! 8:d5-8 | 0:c5-4! 4:c5-4 8:eb5-4 12:c5-4 | 0:bb4-8! 8:d5-8 | 0:ab4-4! 4:c5-4 8:f5-4 12:eb5-4 | 0:d5-12!" },
      "lead.v": { notes: "| | 0:c5-4? 8:g5-4? 12:f5-4? | | | 0:bb4-8? | | " },
      keys: { play: ["honky", "vhs"], notes: "0:c3 3:g3 6:eb4 8:d4 11:g3 14:c4 | =1 | 0:c3 3:g3 6:eb4 8:f4 11:eb4 14:d4 | =1 | 0:ab2 3:eb3 6:c4 8:bb3 11:eb3 14:ab3 | 0:g2 3:d3 6:bb3 8:d4 11:bb3 14:g3 | 0:f2 3:c3 6:ab3 8:g3 11:c3 14:f3 | 0:g2 3:d3 6:bb3 8:f4 11:d4 14:bb3" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass lead.v; Hook 8 *; Outro 4 keys" },

  { id: "back-office", name: "Back office", style: "Detroit", mood: "Dark", bpm: 98, key: 10, kit: "estate", c: 7, mix: { drums: 1.07, bass: .35, lead: .38, keys: .24 }, chords: "c c ab ab g g f g",
    drums: { k: "X.xx..x.xx..x.x. X.xx..x.x.x.xxx.", c: "....X.......X... ....X.......X..x", h: "x.x.x.x.x.x.x.x. x.xxx.x.x.x.t.x.", q: "................ ........x..x...." },
    drumsV: { k: "X.xx..x.xx..x...", c: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["short-fuse"], notes: "0:0-2 2:0-1 3:0-3 6:3-2 8:0-1 9:0-3 12:-2-2 14:0-2 | 0:0-2 2:0-1 3:0-3 6:0-2 8:3-2 10:0-2 12:0-1 13:0-1 14:-2-2 | 0:0-2 2:0-1 3:0-3 6:4-2 8:0-1 9:0-3 12:-1-2 14:0-2 | 0:0-2 2:0-1 3:0-3 6:0-2 8:4-2 10:0-2 12:0-1 13:0-1 14:2-2 | =1 | =2 | =1 | =2" },
      lead: { play: ["grand", "vhs"], notes: "0:c5+c6! 2:g5 3:eb5 5:g5 6:c6 8:bb5+bb4! 10:g5 11:eb5 13:d5 14:eb5 | 0:c5+c6! 2:g5 3:eb5 5:g5 6:d6 8:eb6-2! 11:d6 13:c6 14:bb5 | 0:ab4+ab5! 2:eb5 3:c5 5:eb5 6:ab5 8:g5+g4! 10:eb5 11:c5 13:bb4 14:c5 | 0:ab4+ab5! 2:eb5 3:c5 5:eb5 6:bb5 8:c6-2! 11:bb5 13:ab5 14:g5 | 0:g4+g5! 2:d5 3:bb4 5:d5 6:g5 8:f5+f4! 10:d5 11:bb4 13:g4? 14:bb4 | 0:g4+g5! 2:d5 3:bb4 5:d5 6:ab5 8:bb5-2! 11:ab5 13:g5 14:f5 | 0:f4+f5! 2:c5 3:ab4 5:c5 6:f5 8:eb5 10:c5 11:ab4 13:g4 14:ab4 | 0:g4+g5! 2:d5 3:bb4 5:d5 6:g5 8:bb5-6!" },
      "lead.v": { notes: "0:c5? 2:g5? 3:eb5? | | 0:ab4? 2:eb5? 3:c5? | | 0:g4? 2:d5? 3:bb4? | | 0:f4? 2:c5? 3:ab4? | " },
      keys: { play: ["choir-hits", "machine-angels"], notes: "0:c4+eb4+g4-3! | 12:c4+eb4+g4-3 | 0:ab3+c4+eb4-3! | 12:ab3+c4+eb4-3 | 0:g3+bb3+d4-3! | 12:g3+bb3+d4-3 | 0:ab3+c4+f4-3! | 0:g3+bb3+d4-3!" }
    }, arr: "Intro 4 lead; Hook 8 *; Verse 16 drumsV bass lead.v; Hook 8 *; Verse 8 drumsV bass keys; Hook 8 *; Outro 4 lead" },

  { id: "flip-phone", name: "Flip phone", style: "Jerk", mood: "Hype", bpm: 152, key: 2, kit: "arcade", c: 0, mix: { drums: 1.17, bass: .44, lead: .38, keys: .24 }, chords: "c eb f c c eb ab bb",
    drums: { k: "X.....x..x...... X..x..x.....x... X.....x..x...... X..x..x..x..x.x.", c: "....X..X....X... ....X..X....X..X", s: "....X.......X...", h: "x...x...x...x... x...x...x.x.x...", z: "..x...x...x...x." },
    drumsV: { k: "X.....x..x...... X..x..x.....x...", c: "....X..X....X...", h: "x...x...x...x..." },
    parts: {
      bass: { play: ["log-roller"], notes: "0:0-4 6:0-3 9:0-5 | 0:0-3 3:0-3 6:0-5 12:0-3 | =1 | 0:0-3 3:0-3 6:0-5 12:-2-3 | =1 | =2 | 0:0-4 6:0-3 9:0-5 | 0:0-3 3:0-3 6:0-3 9:0-3 12:2-4" },
      lead: { play: ["gold-teeth"], notes: "0:c5! 2:eb5 3:g5 6:c6-2 9:bb5 10:g5-4 | 0:bb4! 2:eb5 3:g5 6:bb5-2 9:g5 10:f5-4 | 0:c5! 2:f5 3:ab5 6:c6-2 9:ab5 10:g5-4 | 0:eb5! 2:d5 3:c5-6 | =1 | 0:bb4! 2:eb5 3:g5 6:bb5-2 9:c6 10:eb6-4 | 0:c6! 2:ab5 3:eb5 6:c5-2 9:eb5 10:ab5-4 | 0:bb5! 2:f5 3:d5-6" },
      keys: { play: ["chapel-club"], notes: "2:g4+c5+eb5 6:g4+c5+eb5 10:g4+c5+eb5 14:g4+c5+eb5 | 2:g4+bb4+eb5 6:g4+bb4+eb5 10:g4+bb4+eb5 14:g4+bb4+eb5 | 2:ab4+c5+f5 6:ab4+c5+f5 10:ab4+c5+f5 14:ab4+c5+f5 | =1 | =1 | =2 | 2:ab4+c5+eb5 6:ab4+c5+eb5 10:ab4+c5+eb5 14:ab4+c5+eb5 | 2:f4+bb4+d5 6:f4+bb4+d5 10:f4+bb4+d5 14:f4+bb4+d5" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass; Break 4 lead; Hook 8 *; Outro 4 keys" },

  { id: "fire-hydrant", name: "Fire hydrant", style: "Old school", mood: "Bright", bpm: 98, key: 7, swing: .3, kit: "cratedust", c: 4, mix: { drums: 1.29, bass: 1.41, lead: .43, keys: .37 }, chords: "c c eb f c c ab bb",
    drums: { k: "X.x....x..x..... X.x....x.xx.....", s: "....X..o....X..o ....X..o.o..X...", h: "x.x.x.x.x.x.x.x.", o: "................ ..............x.", r: "...x............" },
    drumsV: { k: "X.x....x..x..... X.x....x.xx.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.x." },
    parts: {
      bass: { play: ["pick-bass", "rubber-band"], notes: "0:0-2 2:0-2 5:10-1 7:0-3 10:3-2 13:5-1 14:7-2 | 0:0-2 2:0-2 5:10-1 7:0-3 10:7-2 13:5-1 14:3-2 | 0:0-2 2:0-2 5:9-1 7:0-3 10:4-2 13:7-1 14:9-2 | 0:0-2 2:0-2 5:10-1 7:0-3 10:7-2 14:-2-2 | =1 | =2 | 0:0-2 2:0-2 5:7-1 7:0-3 10:4-2 14:7-2 | 0:0-2 2:0-2 5:7-1 7:0-3 10:4-2 14:2-2" },
      lead: { play: ["brass", "eighty-four"], notes: "0:g4+eb5-2! 3:g4+eb5-1 6:bb4+f5-2 8:c5+g5-4! | | 0:g4+eb5-2! 3:g4+eb5-1 6:bb4+g5-2 8:g4+eb5-4! | 0:ab4+f5-2! 3:ab4+f5-1 6:ab4+f5-2 8:c5+ab5-6! | =1 | 8:g5-1 9:bb5-1 10:c6-4! | 0:ab4+eb5-2! 3:ab4+eb5-1 6:c5+eb5-2 8:c5+ab5-4! | 0:bb4+f5-2! 3:bb4+f5-1 6:d5+f5-2 8:d5+bb5-8!" },
      keys: { play: ["honky", "vhs"], notes: "2:eb4+g4+bb4 5:eb4+g4+bb4? 10:eb4+g4+bb4 13:f4+g4+bb4? | =1 | 2:eb4+g4+bb4 5:eb4+g4+bb4? 10:eb4+g4+c5 13:eb4+g4+bb4? | 2:f4+ab4+c5 5:f4+ab4+c5? 10:f4+ab4+eb5 13:f4+ab4+c5? | =1 | =1 | 2:eb4+ab4+c5 5:eb4+ab4+c5? 10:eb4+ab4+c5 13:eb4+ab4+c5? | 2:d4+f4+bb4 5:d4+f4+bb4? 10:d4+f4+bb4 13:d4+f4+c5?" }
    }, arr: "Intro 4 keys; Hook 8 *; Verse 16 drumsV bass keys; Hook 8 *; Verse 8 drumsV bass; Hook 8 *; Outro 4 keys" }
);

// Loops on their own. The parts are named as in the beats: drums, bass, lead (melodies) and keys (chords).
const LOOPS = [
  // ---- melodies
  { id: "ink-blot", name: "Ink blot", style: "Trap", mood: "Dark", bpm: 138, key: 10, c: 0, mix: { lead: .38 }, chords: "c c g g", parts: { lead: { play: ["haunted-piano", "vhs"], notes: "0:c4+g4! 4:eb5 6:d5 8:c5-4 14:g4 | 0:c4+g4! 4:eb5 6:f5 8:d5-6 | 0:g3+d4! 4:bb4 6:c5 8:d5-4 14:bb4 | 0:g3+d4! 4:f4 6:g4-8" } } },
  { id: "locket", name: "Locket", style: "Melodic", mood: "Sad", bpm: 144, key: 7, c: 1, mix: { lead: .38 }, chords: "ab eb bb f", parts: { lead: { play: ["music-box", "moonstone"], notes: "0:c6! 2:eb6 4:g6 6:eb6 8:c6! 10:g5 12:eb6-4 | 0:bb5! 2:eb6 4:g6 6:eb6 8:bb5! 10:g5 12:bb5-4 | 0:d6! 2:f6 4:bb6 6:f6 8:d6! 10:bb5 12:f6-4 | 0:c6! 2:f6 4:ab6 6:f6 8:c6! 10:ab5 12:g5-4" } } },
  { id: "moth", name: "Moth", style: "Plugg", mood: "Spacey", bpm: 142, key: 2, major: 1, c: 2, mix: { lead: .38 }, chords: "f e d c", parts: { lead: { play: ["glass-keys", "vhs"], notes: "0:e4+a4+c5! 3:g5 6:e5 9:c6 12:b5 14:g5 | 0:d4+g4+b4! 3:g5 6:d5 9:b5 12:a5 14:g5 | 0:c4+f4+a4! 3:e5 6:c5 9:a5 12:g5 14:e5 | 0:b3+e4+g4! 3:d5 6:e5-10" } } },
  { id: "ash", name: "Ash", style: "Drill", mood: "Sad", bpm: 142, key: 4, c: 7, mix: { lead: .56 }, chords: "c ab f g", parts: { lead: { play: ["erhu", "siren-song"], notes: "0:g4-3! 3:c5-5 8:eb5-3 11:d5-5 | 0:c5-6! 6:ab4-6 13:bb4-3 | 0:c5-3! 3:f5-5 8:ab5-3 11:g5-5 | 0:f5-3! 3:eb5-3 6:d5-10" } } },
  { id: "low-orbit", name: "Low orbit", style: "Cloud", mood: "Spacey", bpm: 118, key: 0, c: 4, mix: { lead: .51 }, chords: "eb eb c c ab ab bb bb", parts: { lead: { play: ["first-frost"], notes: "0:g4+d5-10 10:f5-6 | 0:bb4+eb5-14 | 0:g4+c5-10 10:d5-6 | 0:g4+bb4-14 | 0:eb4+c5-10 10:eb5-6 | 0:g4+c5-14 | 0:f4+d5-10 10:c5-6 | 0:d4+bb4-14" } } },
  { id: "handheld", name: "Handheld", style: "Rage", mood: "Bright", bpm: 158, key: 6, major: 1, c: 3, mix: { lead: .33 }, chords: "f g a a", parts: { lead: { play: ["circuit"], notes: "0:c5! 1:f5 3:a5 4:c6! 6:a5 8:c5! 9:f5 11:a5 12:e6-3! | 0:d5! 1:g5 3:b5 4:d6! 6:b5 8:d5! 9:g5 11:b5 12:g6-3! | 0:e5! 1:a5 3:c6 4:e6! 6:c6 8:e5! 9:a5 11:c6 12:e6-3! | 0:e6-3! 3:d6-3 6:c6-2 8:a5-6" } } },
  { id: "vitamin", name: "Vitamin", style: "Afro", mood: "Bright", bpm: 106, key: 3, major: 1, c: 5, mix: { lead: .41 }, chords: "c f a g", parts: { lead: { play: ["marimba", "dew"], notes: "0:e5! 2:g5 3:c6 6:g5 8:e5! 10:g5 11:a5 14:g5 | 0:f5! 2:a5 3:c6 6:a5 8:f5! 10:a5 11:g5 14:f5 | 0:e5! 2:a5 3:c6 6:a5 8:e5! 10:a5 11:b5 14:c6 | 0:d5! 2:g5 3:b5 6:g5 8:d6-3! 11:b5-4" } } },
  { id: "good-sunday", name: "Good Sunday", style: "Old school", mood: "Bright", bpm: 88, key: 8, major: 1, swing: .5, c: 6, mix: { lead: .36 }, chords: "f e d g", parts: { lead: { play: ["soft-organ", "chapel-club"], notes: "0:a3+c4+e4+a4-3! 3:a3+c4+e4+g4-3 8:a3+c4+e4+a4-2! 11:c5-2 14:a4-2 | 0:g3+b3+e4+g4-3! 3:g3+b3+d4+g4-3 8:g3+b3+d4+e4-6 | 0:f3+a3+c4+f4-3! 3:f3+a3+d4+f4-3 8:f3+a3+c4+a4-2! 11:c5-2 14:d5-2 | 0:f3+b3+d4+g4-6! 8:g3+b3+f4+g4-6" } } },
  { id: "slow-siren", name: "Slow siren", style: "Trap", mood: "Dark", bpm: 134, key: 1, c: 7, mix: { lead: .25 }, chords: "c c ab g", parts: { lead: { play: ["siren-song"], notes: "0:c5-8! 8:g5~-6 14:f5~-2 | 0:eb5-6! 6:d5~-2 8:c5~-8 | 0:c5-8! 8:ab5~-6 14:g5~-2 | 0:f5-6! 6:d5~-2 8:g4~-8" } } },
  { id: "harbor", name: "Harbor", style: "Latin", mood: "Sad", bpm: 90, key: 11, c: 5, mix: { lead: .52 }, chords: "c g ab bb", parts: { lead: { play: ["accordion", "chapel-club"], notes: "0:g5-3! 3:eb5-3 6:c5-4 11:d5-2 13:eb5-3 | 0:d5-6! 6:bb4-5 13:c5-3 | 0:eb5-3! 3:c5-3 6:ab4-4 11:c5-2 13:eb5-3 | 0:f5-6! 6:d5-8" } } },
  { id: "snake-eyes", name: "Snake eyes", style: "Trap", mood: "Dark", bpm: 148, key: 9, c: 3, mix: { lead: .4 }, chords: "c f g c", parts: { lead: { play: ["harpsichord", "haunted-toy"], notes: "0:c5! 1:eb5 2:g5 4:eb5 6:c5 7:d5 8:eb5! 10:d5 12:c5 14:g4 | 0:f4! 1:ab4 2:c5 4:ab4 6:f4 7:g4 8:ab4! 10:g4 12:f4 14:c5 | 0:g4! 1:bb4 2:d5 4:bb4 6:g4 7:ab4 8:bb4! 10:d5 12:f5 14:d5 | 0:eb5! 2:d5 4:c5 8:c4+g4-6!" } } },
  { id: "velvet-rope", name: "Velvet rope", style: "R&B", mood: "Chill", bpm: 118, key: 6, c: 1, mix: { lead: .45 }, chords: "ab g c f", parts: { lead: { play: ["archtop", "dew"], notes: "0:c4+g4! 2:bb4 4:c5 7:eb5 10:g5-5! | 0:bb3+f4! 2:g4 4:bb4 7:d5 10:f5-5! | 0:bb3+eb4! 2:g4 4:d5 7:eb5 10:bb4-5! | 0:ab3+eb4! 2:g4 4:c5 7:bb4 10:ab4-5" } } },
  { id: "tiptoe", name: "Tiptoe", style: "Detroit", mood: "Dark", bpm: 102, key: 4, c: 6, mix: { lead: .39 }, chords: "c c f g", parts: { lead: { play: ["pizz", "raindrop"], notes: "0:c5-1! 2:c5-1 3:g4-1 5:ab4-1 6:g4-1! 9:f4-1 10:eb4-1 12:d4-1 14:eb4-1 | 0:c4-1! 2:c4-1 3:g4-1 5:c5-1 6:d5-1! 9:eb5-1 10:d5-1 12:c5-1 | 0:f5-1! 2:f5-1 3:c5-1 5:eb5-1 6:c5-1! 9:bb4-1 10:ab4-1 12:g4-1 14:f4-1 | 0:g4-1! 2:g4-1 3:d5-1 5:f5-1 6:d5-1! 9:bb4-1 10:g4-1" } } },
  { id: "first-light", name: "First light", style: "Cloud", mood: "Bright", bpm: 128, key: 5, major: 1, c: 4, mix: { lead: .37 }, chords: "c a f g", parts: { lead: { play: ["harp", "zero-g"], notes: "0:c4! 1:e4 2:g4 3:b4 4:d5 5:e5 6:g5-10 | 0:a3! 1:e4 2:g4 3:c5 4:e5 5:g5 6:b5-10 | 0:f3! 1:c4 2:e4 3:a4 4:c5 5:e5 6:a5-10 | 0:g3! 1:d4 2:g4 3:b4 4:d5 5:g5 6:d5-10" } } },
  { id: "red-light", name: "Red light", style: "Rage", mood: "Hype", bpm: 148, key: 4, c: 7, mix: { lead: .34 }, chords: "c c eb bb", parts: { lead: { play: ["distorted-guitar", "overheat"], notes: "0:c3+g3-3! 3:c3+g3-3 6:eb3+bb3-4! 10:d3-2 12:c3+g3-4 | 0:c3+g3-3! 3:c3+g3-3 6:f3+c4-4! 10:eb3-2 12:d3-4 | 0:eb3+bb3-3! 3:eb3+bb3-3 6:g3+d4-4! 10:f3-2 12:eb3+bb3-4 | 0:bb2+f3-6! 6:c3-2 8:d3-2 10:f3-6" } } },
  { id: "long-distance", name: "Long distance", style: "Drill", mood: "Dark", bpm: 140, key: 8, c: 0, mix: { lead: .59 }, chords: "c g ab f", parts: { lead: { play: ["solo-violin", "siren-song"], notes: "0:eb5-2! 3:d5-2 6:c5-2 8:g5-6! 14:f5-2 | 0:d5-2! 3:c5-2 6:bb4-2 8:f5-6! 14:d5-2 | 0:c5-2! 3:bb4-2 6:ab4-2 8:eb5-6! 14:c5-2 | 0:ab4-2! 3:c5-2 6:f5-2 8:eb5-8!" } } },
  { id: "cold-feet", name: "Cold feet", style: "Melodic", mood: "Sad", bpm: 132, key: 3, c: 2, mix: { lead: .34 }, chords: "c bb ab f", parts: { lead: { play: ["upright", "vhs"], notes: "0:c3+g3+eb4-6! 4:g4 6:c5 10:d5 12:eb5-4 | 0:bb2+f3+d4-6! 4:f4 6:bb4 10:c5 12:d5-4 | 0:ab2+eb3+c4-6! 4:eb4 6:ab4 10:bb4 12:c5-4 | 0:f3+c4+ab4-6! 4:c5 6:f5 10:eb5 12:c5-4" } } },
  { id: "hopscotch", name: "Hopscotch", style: "Club", mood: "Bright", bpm: 136, key: 0, major: 1, c: 3, mix: { lead: .4 }, chords: "c g a f", parts: { lead: { play: ["steel-drum", "pogo"], notes: "0:g5! 3:e5 6:g5 8:c6! 10:b5 12:g5 14:e5 | 0:d5! 3:g5 6:b5 8:d6! 10:b5 12:g5-4 | 0:e5! 3:a5 6:c6 8:e6! 10:c6 12:a5 14:g5 | 0:a5! 3:g5 6:f5 8:a5! 10:c6 12:g5-4" } } },
  { id: "smoke-ring", name: "Smoke ring", style: "R&B", mood: "Sad", bpm: 92, key: 2, c: 1, mix: { lead: .54 }, chords: "f bb eb ab", parts: { lead: { play: ["sax", "siren-song"], notes: "2:c5-2! 4:eb5-2 6:ab4-2 8:c5-7 | 2:bb4-2! 4:d5-2 6:f5-4 11:eb5-2 13:d5-3 | 0:g4-3! 3:bb4-3 6:d5-8 | 2:c5-2! 4:bb4-2 6:ab4-2 8:g4-7" } } },
  { id: "tall-grass", name: "Tall grass", style: "Memphis", mood: "Dark", bpm: 130, key: 7, c: 5, mix: { lead: .53 }, chords: "c c bb ab", parts: { lead: { play: ["flute", "night-whistle"], notes: "0:g5-2! 2:g5-2? 4:f5-1 5:eb5-1 6:f5-4! 12:c5-4 | 0:g5-2! 2:g5-2? 4:bb5-1 5:ab5-1 6:g5-8! | 0:f5-2! 2:f5-2? 4:eb5-1 5:d5-1 6:f5-4! 12:bb4-4 | 0:eb5-2! 2:eb5-2? 4:d5-1 5:c5-1 6:eb5-8!" } } },
  { id: "window-fog", name: "Window fog", style: "Lo-fi", mood: "Sad", bpm: 76, key: 5, swing: .5, c: 4, mix: { lead: .45 }, chords: "ab g c bb", parts: { lead: { play: ["nylon", "dew"], notes: "0:ab3+eb4! 2:g4 4:c5 6:bb4 8:g4! 11:eb4 14:g4 | 0:g3+d4! 2:f4 4:bb4 6:ab4? 8:f4-6! | 0:c4+g4! 2:bb4 4:eb5 6:d5 8:bb4! 11:g4 14:bb4 | 0:bb3+f4! 2:ab4 4:d5 6:c5 8:bb4-6!" } } },
  { id: "arcade-date", name: "Arcade date", style: "Plugg", mood: "Bright", bpm: 150, key: 11, major: 1, c: 6, mix: { lead: .46 }, chords: "a g f e", parts: { lead: { play: ["bells", "ice-palace"], notes: "0:c6! 2:e6 6:a6 8:g6! 10:e6 14:d6 | 0:b5! 2:d6 6:g6 8:e6! 10:d6 14:b5 | 0:a5! 2:c6 6:f6 8:e6! 10:c6 14:a5 | 0:g5! 2:b5 6:e6-3 9:d6-3 12:b5-4" } } },
  { id: "short-circuit", name: "Short circuit", style: "Rage", mood: "Hype", bpm: 154, key: 1, c: 1, mix: { lead: .43 }, chords: "c c ab bb", parts: { lead: { play: ["red-eye"], notes: "0:c5! 3:c5? 5:eb5 6:g5! 8:f5 11:eb5 13:g4 | 0:c5! 3:c5? 5:eb5 6:bb5! 8:g5-6 | 0:c5! 3:c5? 5:eb5 6:ab5! 8:g5 11:eb5 13:c5 | 0:d5! 3:d5? 5:f5 6:bb5! 8:f5-6" } } },
  { id: "chrome", name: "Chrome", style: "Rage", mood: "Bright", bpm: 162, key: 9, major: 1, c: 3, mix: { lead: .32 }, chords: "c c f g", parts: { lead: { play: ["neon-sign"], notes: "0:g5! 2:c6 3:e6 5:g6! 7:e6 8:c6 10:g5! 12:b5 14:d6 | 0:g5! 2:c6 3:e6 5:g6! 7:e6 8:c6-7 | 0:a5! 2:c6 3:f6 5:a6! 7:f6 8:c6 10:a5! 12:c6 14:e6 | 0:g5! 2:b5 3:d6 5:g6! 7:d6 8:b5-7" } } },
  { id: "motor", name: "Motor", style: "Rage", mood: "Dark", bpm: 160, key: 5, c: 7, mix: { lead: .27 }, chords: "c c g g", parts: { lead: { play: ["laser-cut"], notes: "0:c4! 2:c4 3:c5! 5:c4 6:eb4 8:d4! 10:c4 11:g4! 13:eb4 | 0:c4! 2:c4 3:c5! 5:c4 6:eb4 8:f4! 10:eb4 11:c4-5 | 0:g3! 2:g3 3:g4! 5:g3 6:bb3 8:d4! 10:c4 11:bb3! 13:d4 | 0:g3! 2:g3 3:g4! 5:g3 6:bb3 8:f4! 10:d4 11:g3-5" } } },
  { id: "wormhole", name: "Wormhole", style: "Psychedelic", mood: "Spacey", bpm: 140, key: 4, c: 4, mix: { lead: .42 }, chords: "c c f ab", parts: { lead: { play: ["zero-g"], notes: "0:c5! 3:g5 6:bb5 9:c6 12:g5-4 | 0:eb5! 3:g5 6:d6 9:c6 12:bb5-4 | 0:c5! 3:f5 6:ab5 9:c6 12:f5-4 | 0:c5! 3:eb5 6:g5 9:bb5 12:ab5-4" } } },
  { id: "smoked-out", name: "Smoked out", style: "Psychedelic", mood: "Dark", bpm: 138, key: 10, c: 5, mix: { lead: .4 }, chords: "f f c c", parts: { lead: { play: ["abyss-piano", "vhs"], notes: "0:f3+c4+ab4-8! 8:g4-4 12:ab4-4 | 0:c5-6! 6:ab4-10 | 0:c3+g3+eb4-8! 8:d4-4 12:eb4-4 | 0:g4-6! 6:eb4-10" } } },
  { id: "fever-dream", name: "Fever dream", style: "Psychedelic", mood: "Dark", bpm: 150, key: 7, c: 6, mix: { lead: .41 }, chords: "c bb ab g", parts: { lead: { play: ["bowed-metal", "first-frost"], notes: "0:c5+g5-12! 12:f5-4 | 0:bb4+f5-12! 12:eb5-4 | 0:ab4+eb5-12! 12:d5-4 | 0:g4+d5-16!" } } },
  // ---- chords
  { id: "deep-water", name: "Deep water", style: "R&B", mood: "Chill", bpm: 120, key: 1, c: 4, mix: { keys: .25 }, chords: "f g c c ab g c c", parts: { keys: { play: ["funk-keys", "vhs"], notes: "0:eb4+g4+ab4+c5-3! 6:eb4+g4+ab4+c5-7 | 0:d4+f4+bb4-3! 6:d4+f4+bb4-7 | 0:d4+eb4+g4+bb4-3! 6:d4+eb4+g4+bb4-3 10:eb4+g4+c5-6 | 8:eb4+g4+bb4-3? 11:eb4+g4+c5-5? | 0:c4+eb4+g4+bb4-3! 6:c4+eb4+g4+bb4-7 | 0:bb3+d4+f4+c5-3! 6:bb3+d4+f4+bb4-7 | 0:g3+bb3+d4+eb4-3! 6:g3+bb3+d4+eb4-9 | " } } },
  { id: "stained-glass", name: "Stained glass", style: "Trap", mood: "Dark", bpm: 140, key: 0, c: 0, mix: { keys: .21 }, chords: "c ab f g", parts: { keys: { play: ["church-organ", "chapel-club"], notes: "c3+g3+c4+eb4 | ab2+eb3+c4+eb4 | f3+c4+f4+ab4 | 0:g3+d4+f4+g4-8 8:g3+d4+f4+bb4-8" } } },
  { id: "static-love", name: "Static love", style: "Melodic", mood: "Spacey", bpm: 140, key: 6, c: 2, mix: { keys: .37 }, chords: "c eb ab bb", parts: { keys: { play: ["reverse-piano", "deep-end"], notes: "0:g4+c5+eb5-8 8:g4+c5+d5-8 | 0:g4+bb4+eb5-16 | 0:ab4+c5+eb5-8 8:ab4+c5+g5-8 | 0:f4+bb4+d5-16" } } },
  { id: "heat-lamp", name: "Heat lamp", style: "Club", mood: "Hype", bpm: 128, key: 9, c: 7, mix: { keys: .26 }, chords: "c c ab bb", parts: { keys: { play: ["eighty-four"], notes: "0:c4+eb4+g4-1! 3:c4+eb4+g4-1 6:c4+eb4+g4-1! 9:c4+eb4+g4-1 12:c4+eb4+g4-1! 14:bb3+eb4+g4-1 | =1 | 0:c4+eb4+ab4-1! 3:c4+eb4+ab4-1 6:c4+eb4+ab4-1! 9:c4+eb4+ab4-1 12:c4+eb4+ab4-1! 14:c4+eb4+ab4-1 | 0:d4+f4+bb4-1! 3:d4+f4+bb4-1 6:d4+f4+bb4-1! 9:d4+f4+bb4-1 12:d4+f4+bb4-3!" } } },
  { id: "marble", name: "Marble", style: "Drill", mood: "Dark", bpm: 143, key: 11, c: 0, mix: { keys: .25 }, chords: "c g ab eb", parts: { keys: { play: ["monks", "dead-planet"], notes: "0:c3+g3-8! 8:c3+eb3-6 | 0:g2+d3-8! 8:g2+bb2-6 | 0:ab2+eb3-8! 8:ab2+c3-6 | 0:eb3+bb3-8! 8:d3+bb3-6" } } },
  { id: "porch-light", name: "Porch light", style: "Old school", mood: "Chill", bpm: 86, key: 0, major: 1, swing: .55, c: 5, mix: { keys: .24 }, chords: "a d g c", parts: { keys: { play: ["warm-grand", "vhs"], notes: "0:g3+c4+e4+b4-3! 3:g3+c4+e4-4? 10:g3+c4+e4+a4-5 | 0:f3+a3+c4+e4-3! 3:f3+a3+c4-4? 10:f3+a3+d4+f4-5 | 0:f3+a3+b3+e4-3! 3:f3+a3+b3-4? 10:f3+g3+b3+d4-5 | 0:e3+g3+b3+d4-3! 3:e3+g3+b3-4? 10:e3+g3+c4+e4-5" } } },
  // ---- 808s and basses
  { id: "undertow", name: "Undertow", style: "Trap", mood: "Dark", bpm: 140, key: 6, c: 0, mix: { bass: .4 }, chords: "c c ab g", parts: { bass: { play: ["glider"], notes: "0:0-7 7:12~-3 10:0~-6 | 3:0-7 10:0-3 13:7~-3 | 0:0-7 7:12~-3 10:0~-6 | 3:0-5 8:0-2 10:12~-2 12:0~-4" } } },
  { id: "piston", name: "Piston", style: "Rage", mood: "Hype", bpm: 156, key: 2, c: 7, mix: { bass: .31 }, chords: "c c c c", parts: { bass: { play: ["blown-out"], notes: "0:0-2 2:0-2 4:0-2 6:0-2 8:0-4 12:0-2 14:0-2 | 0:0-3 3:0-3 6:0-3 9:0-3 12:0-4" } } },
  { id: "elastic", name: "Elastic", style: "Drill", mood: "Dark", bpm: 142, key: 9, c: 1, mix: { bass: .48 }, chords: "c c g ab", parts: { bass: { play: ["door-knock"], notes: "0:0-3 3:12~-3 6:0-5 11:7~-2 13:12~-3 | 0:0-6 6:0-2 8:-5~-3 11:0-5 | 0:0-3 3:12~-3 6:0-5 11:7~-2 13:12~-3 | 0:0-3 3:0-3 6:12~-4 10:0~-6" } } },
  { id: "long-shadow", name: "Long shadow", style: "Cloud", mood: "Spacey", bpm: 126, key: 5, c: 4, mix: { bass: .31 }, chords: "c ab eb bb", parts: { bass: { play: ["black-water"], notes: "0:12-12 12:19-4 | 0:12-16 | 0:12-12 12:19-4 | 0:12-16" } } },
  { id: "bump-start", name: "Bump start", style: "Club", mood: "Bright", bpm: 132, key: 10, c: 3, mix: { bass: .34 }, chords: "c c f g", parts: { bass: { play: ["rubber-band"], notes: "0:0-1 3:0-1 6:12-1 7:0-1 10:0-1 12:7-1 14:10-1 | 0:0-1 3:0-1 6:12-1 7:0-1 10:3-1 13:5-2 | 0:0-1 3:0-1 6:12-1 7:0-1 10:0-1 12:7-1 14:10-1 | 0:0-1 3:0-1 6:12-1 7:0-1 10:7-1 13:12-2" } } },
  { id: "corner-booth", name: "Corner booth", style: "R&B", mood: "Chill", bpm: 98, key: 7, swing: .3, c: 6, mix: { bass: .38 }, chords: "f g c c", parts: { bass: { play: ["butter"], notes: "0:0-3 4:0-1 6:7-2 9:12-1 10:10-3 14:7-2 | 0:0-3 4:0-1 6:7-2 9:10-1 10:7-3 14:3-2 | 0:0-5 6:7-2 9:12-1 10:10-3 14:7-2 | 0:0-3 3:3-2 6:5-2 8:7-6" } } },
  { id: "tar", name: "Tar", style: "Memphis", mood: "Dark", bpm: 128, key: 3, c: 7, mix: { bass: .34 }, chords: "c c ab ab", parts: { bass: { play: ["black-water"], notes: "0:12-2 3:12-2 6:12-2 8:12-6 | 0:12-2 3:12-2 6:19-2 8:12-4 14:24-2 | 0:12-2 3:12-2 6:12-2 8:12-6 | 0:12-2 3:12-2 6:19-2 8:24-2 10:19-4" } } },
  { id: "yellow-tape", name: "Yellow tape", style: "Hyperpop", mood: "Hype", bpm: 150, key: 0, c: 3, mix: { bass: .32 }, chords: "c c c c", parts: { bass: { play: ["acid-rain"], notes: "0:0-1 1:0-1 3:12-1 4:0-1 6:10-1 7:12-1 8:0-1 10:3-1 11:0-1 12:7-1 14:10-1 15:12-1 | 0:0-1 1:0-1 3:12-1 4:0-1 6:10-1 7:7-1 8:0-1 10:3-1 11:5-1 12:3-1 14:0-1" } } },
  // ---- drums
  { id: "avalanche", name: "Avalanche", style: "Psychedelic", mood: "Hype", bpm: 144, key: 0, c: 5, kit: "titan", mix: { drums: 1.12 }, drums: { k: "X.....x......x.. x.........x..... X.....x......x.. x...x...x.......", s: "........X.......", c: "........x.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.t.x.x. x.x.x.x.x.x.x.x. x.x.x.x.2.3.4.4.", t: "................ ............x.x. ................ ............xxxx", y: "x............... ................ ................ ................" } },
  { id: "tunnel-vision", name: "Tunnel vision", style: "Psychedelic", mood: "Dark", bpm: 136, key: 0, c: 0, kit: "backseat", mix: { drums: 1.18 }, drums: { k: "X......x..x..... ..x......x...... X......x..x..... ..x......x..x.x.", s: "........X.......", r: "................ ............o.o.", h: "x.xxx.x.x.x.xxx. x.x.t.x.x.x.x.x. x.xxx.x.x.x.xxx. x.x.x.x.t.t.t.t.", p: "..............x. ................" } },
  { id: "late-clock", name: "Late clock", style: "Trap", mood: "Dark", bpm: 138, key: 0, c: 0, kit: "midnight", mix: { drums: 1.24 }, drums: { k: "X......x......x. ....x.....x..... X......x......x. ....x.....x.x...", s: "........X.......", h: "x.x2x.x.x.x2x.x. x.x.x.t.x.x.x.x. x.x2x.x.x.x2x.x. x.x.x.x.t.t.4.x.", r: "................ ...o.........o..", o: "................ ................ ..............x. ................" } },
  { id: "loose-bricks", name: "Loose bricks", style: "Drill", mood: "Dark", bpm: 144, key: 0, c: 7, kit: "estate", mix: { drums: 1.21 }, drums: { k: "X..x......x..... ..x...x......x.. X..x......x..... ..x...x...x.x...", s: "......X......X.. ......X......X.. ......X......X.. ......X.....X.xx", h: "x..x..x..x..x.x. x..x..t.x..x..x. x..x..x..x..x.x. x..x..x.x..x.3x.", q: ".........o...... ................", o: "................ ................ ................ ..........x....." } },
  { id: "broken-glass", name: "Broken glass", style: "Rage", mood: "Hype", bpm: 158, key: 0, c: 7, kit: "redroom", mix: { drums: .93 }, drums: { k: "X.x...x.X.x...x. X.x...x.X.x.x... X.x...x.X.x...x. X.x.x.x.x.x.x.x.", c: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.x.4.4.4.4.", y: "x............... ................ ................ ................" } },
  { id: "bubble-wrap", name: "Bubble wrap", style: "Plugg", mood: "Bright", bpm: 146, key: 0, c: 1, kit: "candy", mix: { drums: 1.26 }, drums: { k: "X.........x..x.. x.....x......... X.........x..x.. x.....x..x...x..", c: "........X....... ........X.....o.", n: "....o........... ............o...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x. x.x.x.t.x.x.x.x. x.x.x.x.x.t.t.2.", p: "......x......... ................ ..x............. ................" } },
  { id: "stomp-clap", name: "Stomp clap", style: "Old school", mood: "Hype", bpm: 92, key: 0, c: 3, swing: .3, kit: "livehall", mix: { drums: 1.5 }, drums: { k: "X.x.......x..... X.x.......xx.... X.x.......x..... X.x....x..x.....", s: "....X.......X... ....X.......X... ....X.......X... ....X..o.o..X.oo", c: "....x.......x...", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.....", o: "................ ............x..." } },
  { id: "dusty-fingers", name: "Dusty fingers", style: "Lo-fi", mood: "Chill", bpm: 84, key: 0, c: 5, swing: .7, kit: "lamplight", mix: { drums: 1.38 }, drums: { k: "X..x......xx.... ..x...x..x...... X..x......xx.... ..x...x..xx....x", s: "....X..o....X... ....X.......X.o.", h: "xxx.x.xxx.x.x.x. x.xxx.x.x.x.xxx." } },
  { id: "side-door", name: "Side door", style: "Club", mood: "Hype", bpm: 132, key: 0, c: 4, kit: "basement", mix: { drums: 1.04 }, drums: { k: "X...X...X...X... X...X...X...X.x.", c: "....x.......x...", o: "..x...x...x...x.", v: "xoxoxoxoxoxoxoxo", p: "...x......x..... ......x......x.." } },
  { id: "two-trains", name: "Two trains", style: "Club", mood: "Chill", bpm: 133, key: 0, c: 2, swing: .5, kit: "nineclub", mix: { drums: 1.14 }, drums: { k: "X.........x..... X......x..x..... X.........x..... X.....x...x..x..", s: "....X.......X...", h: "..x..xx...x..xx. ..x..xx...x.x.x.", r: ".......o.o...... ...o......o.....", z: "x.x.x.x.x.x.x.x." } },
  { id: "hot-tile", name: "Hot tile", style: "Latin", mood: "Hype", bpm: 98, key: 0, c: 6, kit: "heat", mix: { drums: 1.23 }, drums: { k: "X...x...x...x...", s: "...X..X....X..X. ...X..X....X..X. ...X..X....X..X. ...X..X...XX2.4.", h: "x.x.x.x.x.x.x.x.", p: "..x..x..x..x..x. x..x..x.x....x..", o: "................ ..............x." } },
  { id: "palm-shade", name: "Palm shade", style: "Afro", mood: "Chill", bpm: 102, key: 0, c: 2, kit: "heat", mix: { drums: 1.35 }, drums: { k: "X.....x.X....... X.....x.X...x...", r: "x..x..x...x.x...", z: "x.xxx.xxx.xxx.xx", p: "....x..x....x... ....x..x....x.x.", t: "................ ..........x..x..", s: "............x... ............x..x" } },
  { id: "big-boots", name: "Big boots", style: "Memphis", mood: "Hype", bpm: 146, key: 0, c: 7, kit: "backseat", mix: { drums: .95 }, drums: { k: "X..x....X..x..x. X..x....x..x.... X..x....X..x..x. X..x..x.x.x.x.x.", c: "....X.......X...", h: "xxxxxxxxxxxxxxxx xxxxxxxxxxxx2222", w: "................ ................ ................ ..........x.xxxx", p: "x.....x.....x... ................" } },
  { id: "pinball", name: "Pinball", style: "Jerk", mood: "Bright", bpm: 150, key: 0, c: 3, kit: "round80", mix: { drums: .94 }, drums: { k: "X..x..x..x...... X.....x..x..x... X..x..x..x...... X..x..x..x..x...", c: "....X.....X..X.. ....X.....X.....", h: "x.x.x.x.x.x.x.x.", p: "..x....x........ ............x..x", o: "................ ..............x." } },
  { id: "thin-ice", name: "Thin ice", style: "Cloud", mood: "Spacey", bpm: 120, key: 0, c: 4, kit: "snowfall", mix: { drums: 1.35 }, drums: { k: "X............x.. ......x......... X............x.. ......x...x.....", s: "........x.......", h: "x...x.x...x.x... x...x.x...t...x.", p: "................ ..x............. ................ ..........x.....", z: "..o...o...o...o." } },
  { id: "silk-sheets", name: "Silk sheets", style: "R&B", mood: "Chill", bpm: 96, key: 0, c: 1, swing: .25, kit: "round80", mix: { drums: 1.13 }, drums: { k: "X......x..x..... ..x....x..x..... X......x..x..... ..x....x.xx..x..", n: "....x.......x... ....x.......x...", s: "....o.......X...", h: "x.xxx.x.x.xxx.x. x.xxx.x.t.x.x.x.", r: "..............o. ................" } },
  { id: "press-start", name: "Press start", style: "Hyperpop", mood: "Hype", bpm: 170, key: 0, c: 1, kit: "arcade", mix: { drums: 1 }, drums: { k: "X.....x...X..... X..x..x...X..x.. X.....x...X..... X.x.x.x.xxxxxxxx", s: "....X.......X... ....X.......X... ....X.......X... ....X.......2.4.", h: "x.x.x.x.x.x.x.x.", v: "................ .........x.x....", q: "..............x. ................" } },
  // Digicore
  { id: "pixel-tears", name: "Pixel tears", style: "Digicore", mood: "Sad", bpm: 146, key: 5, major: 1, c: 3, mix: { lead: .52 }, chords: "c a f g c a f g",
    parts: { lead: { play: ["glass-keys", "vhs"], notes: "0:g5-3! 3:e5-3 6:c6-2 8:b5-3 11:g5-5 | 0:a5-3! 3:e5-3 6:c6-2 8:b5-2 10:a5-6 | 0:a5-3! 3:f5-3 6:c6-2 8:d6-3 11:c6-5 | 0:b5-3! 3:g5-3 6:d5-2 8:g5-8 | =1 | 0:a5-3! 3:c6-3 6:e6-2 8:d6-2 10:c6-6 | 0:f6-4! 4:e6-2 6:c6-2 8:a5-4 12:c6-4 | 0:d6-6! 6:b5-2 8:g5-8" } } },
  { id: "star-map", name: "Star map", style: "Digicore", mood: "Spacey", bpm: 152, key: 11, major: 1, c: 0, mix: { lead: .36 }, chords: "f f g g a a c c",
    parts: { lead: { play: ["neon-sign"], notes: "0:f5 1:c6 2:a5 3:e6 4:c6 6:a5-2 8:g5 9:c6 10:a5 11:e6 12:f6-4! | 0:e6-3! 3:c6-3 6:a5-10 | 0:g5 1:d6 2:b5 3:g6 4:d6 6:b5-2 8:a5 9:d6 10:b5 11:d6 12:g6-4! | 0:d6-3! 3:b5-3 6:g5-10 | 0:a5 1:e6 2:c6 3:g6 4:e6 6:c6-2 8:b5 9:e6 10:c6 11:g6 12:a6-4! | 0:g6-3! 3:e6-3 6:c6-10 | 0:g5 1:c6 2:e6 3:g6 4:e6 6:c6-2 8:d6-4 12:e6-4 | 0:c6-14!" } } },
  { id: "loot-drop", name: "Loot drop", style: "Digicore", mood: "Hype", bpm: 158, key: 2, c: 4, mix: { lead: .44 }, chords: "c ab bb g c ab bb c",
    parts: { lead: { play: ["sugar-rush"], notes: "0:c5 2:c5 3:g5-3! 6:eb5 7:f5 8:g5-2 10:bb5-2 12:g5-4 | 0:c5 2:c5 3:ab5-3! 6:g5 7:f5 8:eb5-2 10:c5-6 | 0:d5 2:d5 3:bb5-3! 6:ab5 7:bb5 8:f5-2 10:d5-6 | 0:d5 2:d5 3:g5-3! 6:f5 7:d5 8:bb4-8 | =1 | 0:c5 2:c5 3:c6-3! 6:bb5 7:ab5 8:g5-2 10:eb5-6 | 0:f5 2:f5 3:d6-3! 6:c6 7:bb5 8:f5-2 10:bb5-6 | 0:c6-8!" } } },
  { id: "second-screen", name: "Second screen", style: "Digicore", mood: "Bright", bpm: 150, key: 9, major: 1, c: 1, mix: { keys: .33 }, chords: "a a f f c c g e",
    parts: { keys: { play: ["melted"], notes: "a3+c4+e4+b4 | a3+c4+e4+g4 | f3+a3+c4+g4 | f3+a3+c4+e4 | g3+c4+e4+b4 | g3+c4+e4+a4 | g3+b3+d4+a4 | g3+b3+e4" } } },
  { id: "hot-swap", name: "Hot swap", style: "Digicore", mood: "Hype", bpm: 154, key: 4, major: 1, c: 7, mix: { keys: .22 }, chords: "a f c g a f c g",
    parts: { keys: { play: ["riot-stab"], notes: "0:a3+c4+e4-3! 3:a3+c4+e4-3 6:a3+c4+e4-2 10:g3+c4+e4-3! 13:a3+c4+e4-2 | 0:a3+c4+f4-3! 3:a3+c4+f4-3 6:a3+c4+f4-2 10:a3+c4+g4-3! 13:a3+c4+f4-2 | 0:g3+c4+e4-3! 3:g3+c4+e4-3 6:g3+c4+e4-2 10:g3+c4+g4-3! 13:g3+c4+e4-2 | 0:g3+b3+d4-3! 3:g3+b3+d4-3 6:g3+b3+d4-2 10:g3+b3+g4-3! 13:g3+b3+d4-2 | =1 | =2 | =3 | 0:g3+c4+d4-6! 6:g3+b3+d4-10" } } },
  { id: "kangaroo", name: "Kangaroo", style: "Digicore", mood: "Hype", bpm: 150, key: 0, c: 5, mix: { bass: .34 }, chords: "c c ab bb c c f g",
    parts: { bass: { play: ["blown-out"], notes: "0:0-4 4:12-1 6:0-2 8:12-1 10:0-3 13:12-1 14:0-2 | 0:0-4 4:12-1 6:0-2 8:12-4 12:0~-4 | 0:0-4 4:12-1 6:0-2 8:12-1 10:0-3 13:12-1 14:0-2 | 0:0-4 4:12-1 6:0-2 8:-2-4 12:0-4 | =1 | 0:0-4 4:12-1 6:0-1 7:0-1 8:12-1 10:0-1 11:0-1 12:12-1 14:0-2 | =1 | 0:0-4 4:12-1 6:0-2 8:0-2 10:12-4 14:0~-2" } } },
  { id: "patch-notes", name: "Patch notes", style: "Digicore", mood: "Hype", bpm: 150, key: 0, c: 0, kit: "redroom",
    mix: { drums: .97 }, drums: { k: "X..x..x...X..... X..x..x...X.x.x. X..x..x...X..... x.x.x.x...xxxxxx", c: "....X.......X... ....X.......X..x ....X.......X... ....X.......X...", h: "x.xxx.xxx.xxx.xx x.xxx.3.x.xxx.t. x.xxx.xxx.xxx.xx x.xxx.6.x.xx....", o: "................ ................ ................ ..............x.", q: "..........x..... ................ ..........x....." } },
  { id: "speedrun", name: "Speedrun", style: "Digicore", mood: "Bright", bpm: 164, key: 0, c: 2, kit: "arcade",
    mix: { drums: 1.13 }, drums: { k: "X.....x...X..... ..x...x...X..... X.....x...X..... ..x..x..x...X...", s: "....X..o.o..X... ....X..o.o..X..o", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.3.x.", z: "xxxxxxxxxxxxxxxx", y: "x............... ................ ................ ................" } },
  // Country
  { id: "dry-creek", name: "Dry creek", style: "Country", mood: "Sad", bpm: 88, key: 4, major: 1, c: 5, mix: { lead: .52 }, chords: "a f c g a f g g",
    parts: { lead: { play: ["slide-guitar", "siren-song"], notes: "0:e5-6! 6:d5-2 8:c5-2 10:a4-6 | 0:c5-8! 8:a4-2 10:g4-6 | 0:g4-4! 4:c5-4 8:e5-6 14:g5-2 | 0:d5-12! | 0:e5-6! 6:g5-2 8:a5-2 10:e5-6 | 0:f5-4! 4:e5-4 8:c5-8 | 0:b4-4! 4:d5-4 8:g5-4 12:e5-4 | 0:d5-12!" } } },
  { id: "tin-roof", name: "Tin roof", style: "Country", mood: "Bright", bpm: 112, key: 7, major: 1, c: 4, mix: { lead: .35 }, chords: "c c f f g f c g",
    parts: { lead: { play: ["banjo", "raindrop"], notes: "0:e4 1:g4 2:c5 3:g4 4:d5 5:g4 6:c5 7:a4 8:g4 9:e4 10:c5 11:g4 12:e4 13:g4 14:a4 15:c5 | 0:e5! 1:g4 2:c5 3:g4 4:d5 5:g4 6:c5 7:a4 8:g4-4 12:a4 13:c5 14:d5 15:e5 | 0:f4 1:a4 2:c5 3:a4 4:d5 5:a4 6:c5 7:a4 8:f4 9:a4 10:c5 11:a4 12:g4 13:a4 14:c5 15:d5 | 0:f5! 1:a4 2:c5 3:a4 4:d5 5:a4 6:c5 7:a4 8:f4-4 12:a4 13:c5 14:d5 15:e5 | 0:g4 1:b4 2:d5 3:b4 4:e5 5:b4 6:d5 7:b4 8:g4 9:b4 10:d5 11:b4 12:a4 13:b4 14:d5 15:e5 | 0:f5! 1:a4 2:c5 3:a4 4:d5 5:a4 6:c5 7:a4 8:g4 9:a4 10:c5 11:a4 12:f4 13:g4 14:a4 15:c5 | =1 | 0:d5! 1:g4 2:b4 3:g4 4:d5 5:b4 6:a4 7:g4 8:g4-6" } } },
  { id: "freight", name: "Freight", style: "Country", mood: "Dark", bpm: 92, key: 9, c: 7, mix: { lead: .49 }, chords: "c c f c g f c c",
    parts: { lead: { play: ["harmonica", "night-whistle"], notes: "0:c5-3! 3:eb5-3 6:f5-2 8:g5-8 | 4:bb5-2 6:g5-2 8:f5-2 10:eb5-2 12:c5-4 | 0:f5-3! 3:g5-3 6:ab5-2 8:c6-8 | 4:bb5-2 6:g5-2 8:eb5-2 10:f5-2 12:g5-4 | 0:g5-3! 3:f5-3 6:d5-2 8:bb5-8 | 0:ab5-3! 3:g5-3 6:f5-2 8:c5-8 | 0:eb5-3! 3:f5-3 6:g5-2 8:f5-2 10:eb5-2 12:bb4-4 | 0:c5-12!" } } },
  { id: "wildflower", name: "Wildflower", style: "Country", mood: "Bright", bpm: 126, key: 2, major: 1, c: 2, mix: { lead: .39 }, chords: "f c g a f c g c",
    parts: { lead: { play: ["bandurria", "dew"], notes: "0:a5-2! 2:c6 3:a5 4:f5-2 6:g5 7:a5 8:c6-4 12:a5-4 | 0:g5-2! 2:c6 3:g5 4:e5-2 6:f5 7:g5 8:e5-8 | 0:b5-2! 2:d6 3:b5 4:g5-2 6:a5 7:b5 8:d6-4 12:b5-4 | 0:c6-2! 2:b5 3:a5 4:e5-2 6:g5 7:a5 8:a5-8 | =1 | 0:g5-2! 2:c6 3:e6 4:d6-2 6:c6 7:b5 8:c6-8 | 0:d6-2! 2:b5 3:g5 4:a5-2 6:b5 7:c6 8:d6-4 12:b5-4 | 0:c6-12!" } } },
  { id: "campfire", name: "Campfire", style: "Country", mood: "Chill", bpm: 96, key: 0, major: 1, c: 0, mix: { keys: .28 }, chords: "c a f g c a d g",
    parts: { keys: { play: ["acoustic", "dew"], notes: "0:c3-8! 0:e4-4 3:g3 4:c4 6:e4 8:g3-3 11:c4 12:e4 14:c4 | 0:a2-8! 0:c4-4 3:e3 4:a3 6:c4 8:e3-8 10:a3 11:c4 12:e4 14:c4 | 0:f2-8! 0:c4-4 3:f3 4:a3 6:c4 8:c3-8 10:f3 11:a3 12:c4 14:a3 | 0:g2-8! 0:b3-4 3:d3 4:g3 6:b3 8:d3-8 10:g3 11:b3 12:d4 14:b3 | =1 | =2 | 0:d3-8! 0:f4-4 3:a3 4:d4 6:f4 8:a3-3 11:d4 12:f4 14:d4 | 0:g2-8! 0:b3-4 3:d3 4:g3 6:b3 8:d3-8 10:g3 11:c4 12:b3-4" } } },
  { id: "open-road", name: "Open road", style: "Country", mood: "Hype", bpm: 118, key: 9, major: 1, c: 6, mix: { keys: .34 }, chords: "c c g g f f g g",
    parts: { keys: { play: ["acoustic-strum", "vhs"], notes: "0:c3-4! 4:c3-2 6:c3-3? 9:c3-1? 10:c3-2 12:c3-2! 14:c3-2? | 0:c3-4! 4:c3-2 6:c3-3? 9:c3-1? 10:c3-2 12:d3-2! 14:c3-2? | 0:g2-4! 4:g2-2 6:g2-3? 9:g2-1? 10:g2-2 12:g2-2! 14:g2-2? | =3 | 0:f2-4! 4:f2-2 6:f2-3? 9:f2-1? 10:f2-2 12:f2-2! 14:f2-2? | =5 | =3 | 0:g2-4! 4:g2-2 6:g2-3? 9:g2-1? 10:g2-2 12:a2-2! 14:b2-2!" } } },
  { id: "barroom", name: "Barroom", style: "Country", mood: "Hype", bpm: 124, key: 5, major: 1, swing: .5, c: 1, mix: { keys: .18 }, chords: "c c f c g f c g",
    parts: { keys: { play: ["studio-upright", "vhs"], notes: "0:c3 2:e4+g4+c5! 4:g2 6:e4+g4+c5 7:e4+g4? 8:c3 10:e4+a4+c5! 12:g2 14:e4+g4+c5 | 0:c3 2:e4+g4+c5! 4:g2 6:e4+g4+c5 7:e4+g4? 8:c3 10:g4+c5+e5! 12:e3 14:e4+g4+c5 | 0:f3 2:f4+a4+c5! 4:c3 6:f4+a4+c5 7:f4+a4? 8:f3 10:f4+a4+d5! 12:c3 14:f4+a4+c5 | =1 | 0:g3 2:f4+g4+b4! 4:d3 6:f4+g4+b4 7:f4+g4? 8:g3 10:g4+b4+d5! 12:d3 14:f4+g4+b4 | =3 | =1 | 0:g3 2:f4+g4+b4! 4:a3 6:f4+g4+b4 8:b3 10:g4+b4+d5! 12:g3-4" } } },
  { id: "boot-heel", name: "Boot heel", style: "Country", mood: "Bright", bpm: 108, key: 0, major: 1, c: 3, mix: { bass: 1.36 }, chords: "c f g c a f g c",
    parts: { bass: { play: ["pick-bass", "butter"], notes: "0:0-3 4:0-3 8:-5-3 12:-5-2 14:-3-2 | 0:0-3 4:0-3 8:7-3 12:7-2 14:4-2 | 0:0-3 4:0-3 8:-5-3 12:2-2 14:4-2 | 0:0-3 4:0-3 8:-5-3 12:-3-2 14:-1-2 | 0:0-3 4:0-3 8:-5-3 12:-2-4 | =2 | =3 | 0:0-3 4:0-3 8:-5-3 12:0-4" } } },
  { id: "train-beat", name: "Train beat", style: "Country", mood: "Hype", bpm: 120, key: 0, c: 5, kit: "livehall",
    mix: { drums: 1.5 }, drums: { k: "X.......X.......", s: "ooXooooXooXooXoo ooXooooXooXoXXXX", h: "..x...x...x...x.", y: "x............... ................ ................ ................" } },
  // Rock
  { id: "amp-stack", name: "Amp stack", style: "Rock", mood: "Hype", bpm: 132, key: 4, c: 7, mix: { lead: .48 }, chords: "c c eb bb c c ab bb",
    parts: { lead: { play: ["distorted-guitar", "overheat"], notes: "0:c4-3! 3:eb4-1 4:f4-3 7:c4-1 8:g4-3 11:f4-1 12:eb4-2 14:bb3-2 | 0:c4-3! 3:eb4-1 4:f4-2 6:g4-2 8:bb4-4 12:g4-4 | 0:eb4-3! 3:g4-1 4:bb4-3 7:g4-1 8:c5-3 11:bb4-1 12:g4-4 | 0:f4-3! 3:d4-1 4:f4-2 6:g4-2 8:f4-2 10:d4-2 12:bb3-4 | =1 | 0:c4-3! 3:eb4-1 4:g4-2 6:bb4-2 8:c5-8 | 0:eb5-3! 3:c5-1 4:ab4-4 8:c5-2 10:bb4-2 12:ab4-4 | 0:bb4-4! 4:f4-4 8:d4-4 12:bb3-4" } } },
  { id: "desert-sign", name: "Desert sign", style: "Rock", mood: "Dark", bpm: 144, key: 9, c: 4, mix: { lead: .49 }, chords: "c c f f ab bb c g",
    parts: { lead: { play: ["twang", "vhs"], notes: "0:c5-2! 2:c5-2 4:d5-2 6:eb5-2 8:g5-6 14:f5-2 | 0:eb5-2! 2:d5-2 4:c5-10 | 0:f5-2! 2:f5-2 4:g5-2 6:ab5-2 8:c6-6 14:bb5-2 | 0:ab5-2! 2:g5-2 4:f5-10 | 0:ab5-2! 2:g5-2 4:ab5-2 6:c6-2 8:eb6-8 | 0:d6-2! 2:c6-2 4:bb5-2 6:ab5-2 8:f5-8 | 0:g5-2! 2:f5-2 4:eb5-2 6:d5-2 8:c5-8 | 0:d5-4! 4:g4-10" } } },
  { id: "basement-show", name: "Basement show", style: "Rock", mood: "Hype", bpm: 176, key: 2, c: 0, mix: { keys: .35 }, chords: "c c ab ab eb eb bb bb",
    parts: { keys: { play: ["power-chords", "overheat"], notes: "0:c3-2! 2:c3-1? 3:c3-1? 4:c3-2? 6:c3-2! 8:c3-2? 10:c3-2? 12:c3-4! | 0:c3-2! 2:c3-1? 3:c3-1? 4:c3-2? 6:eb3-2! 8:c3-2? 10:bb2-2! 12:c3-4! | 0:ab2-2! 2:ab2-1? 3:ab2-1? 4:ab2-2? 6:ab2-2! 8:ab2-2? 10:ab2-2? 12:ab2-4! | 0:ab2-2! 2:ab2-1? 3:ab2-1? 4:ab2-2? 6:c3-2! 8:ab2-2? 10:g2-2! 12:ab2-4! | 0:eb3-2! 2:eb3-1? 3:eb3-1? 4:eb3-2? 6:eb3-2! 8:eb3-2? 10:eb3-2? 12:eb3-4! | 0:eb3-2! 2:eb3-1? 3:eb3-1? 4:eb3-2? 6:g3-2! 8:eb3-2? 10:d3-2! 12:eb3-4! | 0:bb2-2! 2:bb2-1? 3:bb2-1? 4:bb2-2? 6:bb2-2! 8:bb2-2? 10:bb2-2? 12:bb2-4! | 0:bb2-8! 8:bb2-2! 10:c3-2! 12:d3-4!" } } },
  { id: "empty-stage", name: "Empty stage", style: "Rock", mood: "Sad", bpm: 78, key: 7, major: 1, c: 6, mix: { keys: .23 }, chords: "a f c g a f c e",
    parts: { keys: { play: ["studio-upright", "vhs"], notes: "0:a2+e3-16! 0:c4+e4+a4-4 4:c4+e4+a4-4 8:c4+e4+a4-4 12:c4+e4+b4-4 | 0:f2+c3-16! 0:c4+f4+a4-4 4:c4+f4+a4-4 8:c4+f4+a4-4 12:c4+f4+g4-4 | 0:c3+g3-16! 0:c4+e4+g4-4 4:c4+e4+g4-4 8:c4+e4+g4-4 12:c4+e4+c5-4 | 0:g2+d3-16! 0:b3+d4+g4-4 4:b3+d4+g4-4 8:b3+d4+g4-4 12:b3+d4+a4-4 | =1 | =2 | =3 | 0:e2+b2-16! 0:b3+e4+g4-8 8:b3+d4+g4-8" } } },
  { id: "van-tour", name: "Van tour", style: "Rock", mood: "Hype", bpm: 150, key: 0, c: 2, mix: { bass: 1.22 }, chords: "c c eb bb c c ab bb",
    parts: { bass: { play: ["pick-bass", "short-fuse"], notes: "0:0-2 2:0-2 4:0-2 6:0-2 8:3-2 10:0-2 12:-2-2 14:0-2 | =1 | 0:0-2 2:0-2 4:0-2 6:0-2 8:4-2 10:0-2 12:-1-2 14:0-2 | 0:0-2 2:0-2 4:0-2 6:0-2 8:4-2 10:0-2 12:-2-2 14:0-2 | =1 | =1 | 0:0-2 2:0-2 4:0-2 6:0-2 8:4-2 10:0-2 12:2-2 14:4-2 | 0:0-2 2:0-2 4:0-2 6:0-2 8:4-2 10:5-2 12:7-2 14:9-2" } } },
  { id: "loud-room", name: "Loud room", style: "Rock", mood: "Hype", bpm: 140, key: 0, c: 1, kit: "livehall",
    mix: { drums: 1.29 }, drums: { k: "X.x...x.X.x..... X.x...x.X.x...x.", s: "....X..o....X... ....X..o....X.xx", o: "x...x...x...x...", y: "x............... ................ ................ ................" } },
  { id: "big-sky", name: "Big sky", style: "Rock", mood: "Dark", bpm: 80, key: 0, c: 3, kit: "titan",
    mix: { drums: 1.09 }, drums: { k: "X......xX.x..... X......xX.x...xx", s: "....X.......X...", h: "x.x.x.x.x.x.x.x.", y: "x............... ................ ................ ................", t: "................ ................ ................ .........xx.xx.x" } },
  // More for the styles that had only one or two
  { id: "voicemail", name: "Voicemail", style: "Melodic", mood: "Sad", bpm: 140, key: 8, c: 1, mix: { keys: .27 }, chords: "c g ab f c g ab bb",
    parts: { keys: { play: ["acoustic", "dew"], notes: "0:c3-6! 2:eb4 3:g4 5:eb4 6:d4-2 8:g3 10:eb4 11:g4 13:eb4 14:d4 | 0:g2-6! 2:d4 3:bb4 5:d4 6:f4-2 8:d3 10:d4 11:bb4 13:d4 14:g4 | 0:ab2-6! 2:c4 3:eb4 5:c4 6:g4-2 8:eb3 10:c4 11:eb4 13:c4 14:bb3 | 0:f2-6! 2:c4 3:ab4 5:c4 6:g4-2 8:c3 10:c4 11:f4 13:c4 14:eb4 | =1 | =2 | =3 | 0:bb2-6! 2:d4 3:f4 5:d4 6:bb4-2 8:f3 10:d4 11:f4 13:d4 14:c4" } } },
  { id: "paper-plane", name: "Paper plane", style: "Melodic", mood: "Bright", bpm: 146, key: 4, major: 1, c: 2, mix: { lead: .44 }, chords: "a g f c a g f f",
    parts: { lead: { play: ["felt", "vhs"], notes: "0:c5! 2:e5 4:a5-3 7:g5 8:e5-3 11:d5 12:c5-4 | 0:b4! 2:d5 4:g5-3 7:e5 8:d5-8 | 0:a4! 2:c5 4:f5-3 7:e5 8:c5-3 11:a4 12:c5-4 | 0:e5-6! 6:d5-2 8:g4-8 | 0:c5! 2:e5 4:a5-3 7:b5 8:c6-3 11:b5 12:a5-4 | 0:g5! 2:b5 4:d5-3 7:e5 8:g5-8 | 0:f5-4! 4:e5-4 8:c5-4 12:d5-4 | 0:a4-12!" } } },
  { id: "tail-lights", name: "Tail lights", style: "Melodic", mood: "Sad", bpm: 150, key: 0, c: 6, mix: { bass: .38 }, chords: "c ab bb g c ab f g",
    parts: { bass: { play: ["low-tide"], notes: "0:0-4 4:0-2 6:0-8 14:3-2 | 0:0-4 4:0-2 6:0-6 12:2-2 14:0-2 | 0:0-4 4:0-2 6:0-8 14:-3-2 | 0:0-4 4:0-2 6:0-10 | =1 | =2 | 0:0-4 4:0-2 6:0-8 14:-2-2 | 0:0-4 4:0-2 6:0-4 10:0-2 12:3-4" } } },
  { id: "slow-dance", name: "Slow dance", style: "Melodic", mood: "Chill", bpm: 136, key: 0, c: 3, kit: "round80",
    mix: { drums: 1.11 }, drums: { k: "X.....x......... x.x.......x..... X.....x......x.. x.x...x...x.....", s: "........X.......", c: "................ ........X.......", h: "x.x.x.xxx.x.x.x. x.x.x.x.x.x.3.x. x.x.x.xxx.x.x.x. x.4.x.x.x.x.x.t.", r: ".............x.. ................" } },
  { id: "night-shift", name: "Night shift", style: "R&B", mood: "Dark", bpm: 118, key: 6, c: 0, mix: { lead: .48 }, chords: "c ab f g c ab f g",
    parts: { lead: { play: ["cello", "siren-song"], notes: "0:eb4-6! 6:d4-2 8:c4-8 | 0:eb4-6! 6:f4-2 8:g4-8 | 0:ab4-6! 6:g4-2 8:f4-4 12:eb4-4 | 0:d4-14! | 0:g4-6! 6:f4-2 8:eb4-8 | 0:c5-6! 6:bb4-2 8:ab4-8 | 0:ab4-4! 4:g4-4 8:f4-4 12:ab4-4 | 0:g4-14!" } } },
  { id: "satin", name: "Satin", style: "R&B", mood: "Chill", bpm: 98, key: 10, major: 1, c: 5, mix: { keys: .22 }, chords: "d e f g d e a a",
    parts: { keys: { play: ["night-keys", "vhs"], notes: "0:f3+a3+c4+e4-3! 4:f3+a3+c4+e4-2? 7:f3+a3+c4+e4-5 13:g4-3? | 0:g3+b3+d4+g4-3! 4:g3+b3+d4-2? 7:g3+b3+d4+g4-5 13:e4-3? | 0:a3+c4+e4+g4-3! 4:a3+c4+e4-2? 7:a3+c4+e4+g4-5 13:a4-3? | 0:f3+a3+b3+e4-3! 4:f3+a3+b3-2? 7:f3+g3+b3+d4-8 | =1 | =2 | 0:g3+c4+e4+b4-3! 4:g3+c4+e4-2? 7:g3+c4+e4+b4-8 | 0:g3+c4+e4+a4-14" } } },
  { id: "slow-hands", name: "Slow hands", style: "R&B", mood: "Chill", bpm: 102, key: 0, c: 1, swing: .3, mix: { bass: .44 }, chords: "ab bb g c ab bb c c",
    parts: { bass: { play: ["log-roller"], notes: "0:0-3 3:0-2 6:7-2 10:12-2 12:7-4 | 0:0-3 3:0-2 6:7-2 10:9-2 12:4-4 | 0:0-3 3:0-2 6:7-2 10:10-2 12:3-4 | 0:0-3 3:0-2 6:7-2 10:10-2 13:7-1 14:3-2 | =1 | =2 | =4 | 0:0-8 10:7-2 12:10-4" } } },
  { id: "door-ajar", name: "Door ajar", style: "R&B", mood: "Sad", bpm: 128, key: 0, c: 6, kit: "snowfall",
    mix: { drums: 1.21 }, drums: { k: "X.........x..... ...x......x..x.. X.........x..... ...x..x...x.....", n: "........X.......", h: "x.xxx.x.x.x.x.3. x.x.x.xxx.x.6.x.", z: "..o...o...o...o.", p: "................ .............x.." } },
  { id: "underpass", name: "Underpass", style: "Drill", mood: "Dark", bpm: 142, key: 3, c: 4, mix: { lead: .41 }, chords: "c c ab ab f f g g",
    parts: { lead: { play: ["harp", "zero-g"], notes: "0:c5! 3:eb5 6:g5 8:c6 11:bb5 14:g5 | 0:ab5! 3:g5 6:eb5 8:d5 11:eb5 14:c5 | 0:c5! 3:eb5 6:ab5 8:c6 11:bb5 14:ab5 | 0:g5! 3:eb5 6:c5 8:bb4 11:c5 14:eb5 | 0:c5! 3:f5 6:ab5 8:c6 11:eb6 14:c6 | 0:bb5! 3:ab5 6:f5 8:eb5 11:f5 14:c5 | 0:d5! 3:g5 6:bb5 8:d6 11:c6 14:bb5 | 0:g5! 3:f5 6:d5 8:bb4-8" } } },
  { id: "concrete", name: "Concrete", style: "Drill", mood: "Hype", bpm: 144, key: 0, c: 7, mix: { bass: .44 }, chords: "c c f g c c ab g",
    parts: { bass: { play: ["door-knock"], notes: "0:0-3 3:0-7 10:0-3 13:7~-3 | 0:0-6 6:12~-2 8:0~-8 | 0:0-3 3:0-7 10:0-3 13:7~-3 | 0:0-6 6:3~-2 8:0~-4 12:-2-4 | =1 | 0:0-6 6:12~-2 8:0~-4 12:0-2 14:0-2 | 0:0-3 3:0-7 10:0-3 13:7~-3 | 0:0-6 6:12~-2 8:0~-8" } } },
  { id: "third-gear", name: "Third gear", style: "Memphis", mood: "Hype", bpm: 138, key: 4, c: 2, mix: { lead: .35 }, chords: "c c eb f c c bb g",
    parts: { lead: { play: ["neon-sign"], notes: "0:c5! 2:c5 3:g5 5:f5 6:eb5 8:c5! 10:eb5 11:f5 13:eb5 14:c5 | 0:c5! 2:c5 3:g5 5:bb5 6:g5 8:f5-6 | 0:eb5! 2:eb5 3:bb5 5:g5 6:f5 8:eb5! 10:f5 11:g5 13:f5 14:eb5 | 0:f5! 2:f5 3:c6 5:bb5 6:ab5 8:f5-6 | =1 | 0:c5! 2:c5 3:g5 5:bb5 6:c6 8:eb6-6 | 0:d6! 2:bb5 3:f5 5:d5 6:f5 8:bb5! 10:ab5 11:f5 13:d5 14:bb4 | 0:d5! 2:d5 3:g5 5:f5 6:d5 8:bb4-6" } } },
  { id: "tape-hiss", name: "Tape hiss", style: "Memphis", mood: "Dark", bpm: 130, key: 8, c: 0, mix: { keys: .22 }, chords: "c ab c g c ab f g",
    parts: { keys: { play: ["choir", "machine-angels"], notes: "0:c4+eb4+g4-6! 8:c4+eb4+g4-3? 12:c4+eb4+ab4-4 | 0:c4+eb4+ab4-6! 8:c4+eb4+ab4-7? | 0:c4+eb4+g4-6! 8:c4+eb4+g4-3? 12:c4+eb4+f4-4 | 0:bb3+d4+g4-6! 8:bb3+d4+f4-7? | =1 | =2 | 0:c4+f4+ab4-6! 8:c4+f4+ab4-7? | 0:bb3+d4+g4-14!" } } },
  { id: "loading-dock", name: "Loading dock", style: "Detroit", mood: "Hype", bpm: 102, key: 6, c: 3, mix: { lead: .38 }, chords: "c c bb bb ab ab g g",
    parts: { lead: { play: ["marimba", "dew"], notes: "0:c5! 1:eb5 2:g5 4:c6 6:g5 7:eb5 8:d5! 10:g5 12:eb5 14:c5 | 0:c5! 1:eb5 2:g5 4:eb6 6:d6 7:c6 8:g5-4 | 0:bb4! 1:d5 2:f5 4:bb5 6:f5 7:d5 8:c5! 10:f5 12:d5 14:bb4 | 0:bb4! 1:d5 2:f5 4:d6 6:c6 7:bb5 8:f5-4 | 0:ab4! 1:c5 2:eb5 4:ab5 6:eb5 7:c5 8:bb4! 10:eb5 12:c5 14:ab4 | 0:ab4! 1:c5 2:eb5 4:c6 6:bb5 7:ab5 8:eb5-4 | 0:g4! 1:bb4 2:d5 4:g5 6:d5 7:bb4 8:f5! 10:d5 12:bb4 14:g4 | 0:g4! 1:bb4 2:d5 4:bb5 6:ab5 7:g5 8:d5-4" } } },
  { id: "night-crew", name: "Night crew", style: "Detroit", mood: "Dark", bpm: 96, key: 0, c: 5, mix: { bass: .35 }, chords: "c c ab g c c f g",
    parts: { bass: { play: ["tube-heart"], notes: "0:0-1 1:0-2 3:0-1 4:12-2 7:0-1 8:0-2 11:-2-1 12:0-2 14:3-2 | 0:0-1 1:0-2 3:0-1 4:12-2 7:10-1 8:7-2 11:5-1 12:3-2 14:0-2 | 0:0-1 1:0-2 3:0-1 4:12-2 7:0-1 8:0-2 11:-1-1 12:0-2 14:4-2 | =1 | =1 | =2 | =1 | 0:0-1 1:0-2 3:0-1 4:12-2 7:0-1 8:3-2 11:0-1 12:-2-4" } } },
  { id: "double-shift", name: "Double shift", style: "Detroit", mood: "Hype", bpm: 100, key: 0, c: 1, kit: "backseat",
    mix: { drums: .97 }, drums: { k: "X.x..x.xx.x..x.. X.x..x.xx..xx.x.", s: "....X.......X...", c: "....X.......X... ....X......xX...", h: "xxxxxxxxxxxxxxxx xxxxxxxxxxxxx.3.", r: "................ ..x...x........." } },
  { id: "lunch-money", name: "Lunch money", style: "Jerk", mood: "Bright", bpm: 144, key: 9, major: 1, c: 4, mix: { lead: .29 }, chords: "c a f g c a d g",
    parts: { lead: { play: ["quick-stab"], notes: "0:e4+g4+c5! 3:e4+g4+c5 6:e4+g4+c5 9:e4+g4+d5 11:e4+g4+c5-3 | 0:e4+a4+c5! 3:e4+a4+c5 6:e4+a4+c5 9:e4+a4+d5 11:e4+a4+c5-3 | 0:f4+a4+c5! 3:f4+a4+c5 6:f4+a4+c5 9:f4+a4+d5 11:f4+a4+c5-3 | 0:f4+g4+b4! 3:f4+g4+b4 6:f4+g4+b4 9:f4+g4+d5 11:f4+g4+b4-3 | =1 | =2 | 0:f4+a4+d5! 3:f4+a4+d5 6:f4+a4+d5 9:f4+a4+e5 11:f4+a4+d5-3 | 0:f4+g4+b4! 3:g4+b4+d5 6:g4+b4+d5-6!" } } },
  { id: "kickflip", name: "Kickflip", style: "Jerk", mood: "Hype", bpm: 148, key: 0, c: 6, mix: { bass: .37 }, chords: "c c f f eb eb bb bb",
    parts: { bass: { play: ["two-floors"], notes: "0:0-3 3:0-3 6:0-3 9:0-7 | 3:0-3 6:0-3 9:0-3 12:0-4 | 0:0-3 3:0-3 6:0-3 9:0-7 | 3:0-3 6:0-3 9:7-3 12:0-4 | =1 | 3:0-3 6:0-3 9:0-3 12:4-4 | =1 | 3:0-3 6:0-3 9:-3-3 12:0-4" } } },
  { id: "cotton", name: "Cotton", style: "Plugg", mood: "Chill", bpm: 142, key: 0, major: 1, c: 1, mix: { bass: .43 }, chords: "f e d c f e a g",
    parts: { bass: { play: ["glider"], notes: "0:0-10 11:0-5 | 3:0-7 10:0-6 | 0:0-10 11:0-5 | 3:0-7 10:0-3 13:4~-3 | =1 | =2 | 0:0-10 11:3-5 | 3:0-7 10:0-3 13:-2~-3" } } },
  { id: "pink-lemonade", name: "Pink lemonade", style: "Plugg", mood: "Bright", bpm: 150, key: 11, major: 1, c: 2, mix: { keys: .2 }, chords: "a d g c a d f g",
    parts: { keys: { play: ["dew"], notes: "0:g4+c5+e5-3! 5:g4+c5+e5-2? 8:b4+c5+e5-4 14:g4+c5+e5-2? | 0:f4+a4+c5+e5-3! 5:f4+a4+c5-2? 8:f4+a4+c5+e5-4 14:f4+a4+c5-2? | 0:f4+a4+b4+d5-3! 5:f4+a4+b4-2? 8:f4+g4+b4+d5-4 14:f4+g4+b4-2? | 0:e4+g4+b4+d5-3! 5:e4+g4+b4-2? 8:e4+g4+b4+d5-4 14:e4+g4+c5-2? | =1 | =2 | 0:e4+a4+c5+g5-3! 5:e4+a4+c5-2? 8:e4+a4+c5+g5-4 14:e4+a4+c5-2? | 0:f4+a4+b4+d5-3! 5:f4+a4+b4-2? 8:f4+g4+b4+d5-6" } } },
  { id: "cherry-cola", name: "Cherry cola", style: "Hyperpop", mood: "Bright", bpm: 160, key: 7, major: 1, c: 1, mix: { lead: .45 }, chords: "c d f f c d a g",
    parts: { lead: { play: ["sugar-rush"], notes: "0:g5-2! 2:e5-1 3:c5-3 6:g5-2 8:e5-1 9:g5-1 10:c6-2 12:b5-4 | 0:a5-2! 2:f5-1 3:d5-3 6:a5-2 8:f5-1 9:a5-1 10:d6-2 12:c6-4 | 0:c6-2! 2:a5-1 3:f5-3 6:c6-2 8:a5-1 9:c6-1 10:f6-2 12:e6-4 | 0:d6-2! 2:c6-2 4:a5-4 8:f5-6 | =1 | =2 | 0:e6-2! 2:c6-1 3:a5-3 6:e6-2 8:c6-1 9:e6-1 10:a6-2 12:g6-4 | 0:d6-6! 6:b5-2 8:g5-8" } } },
  { id: "sherbet", name: "Sherbet", style: "Hyperpop", mood: "Hype", bpm: 168, key: 3, major: 1, c: 6, mix: { keys: .2 }, chords: "f a g g f a c c",
    parts: { keys: { play: ["riot-stab"], notes: "0:f3+a3+c4-2! 3:f3+a3+c4-2 6:f3+a3+c4-1 8:f3+a3+c4-2! 11:f3+a3+c4-2 14:f3+a3+c4-1 | 0:e3+a3+c4-2! 3:e3+a3+c4-2 6:e3+a3+c4-1 8:e3+a3+c4-2! 11:e3+a3+c4-2 14:e3+a3+c4-1 | 0:g3+b3+d4-2! 3:g3+b3+d4-2 6:g3+b3+d4-1 8:g3+b3+d4-2! 11:g3+b3+d4-2 14:g3+b3+d4-1 | 0:g3+b3+d4-6! 8:g3+b3+d4-1 9:g3+b3+d4-1 10:g3+b3+d4-1 12:g3+b3+d4-3! | =1 | =2 | 0:g3+c4+e4-2! 3:g3+c4+e4-2 6:g3+c4+e4-1 8:g3+c4+e4-2! 11:g3+c4+e4-2 14:g3+c4+e4-1 | 0:g3+c4+e4-8!" } } },
  { id: "tin-cup", name: "Tin cup", style: "Lo-fi", mood: "Sad", bpm: 78, key: 9, swing: .5, c: 3, mix: { keys: .38 }, chords: "f bb eb ab f bb c c",
    parts: { keys: { play: ["upright", "vhs"], notes: "0:ab3+c4+eb4+g4-7 8:ab3+c4+eb4+g4-3? 12:f4-4? | 0:ab3+bb3+d4+g4-7 8:ab3+bb3+d4+f4-3? 12:d4-4? | 0:g3+bb3+d4+f4-7 8:g3+bb3+eb4-3? 12:g4-4? | 0:g3+c4+eb4+ab4-7 8:g3+c4+eb4-3? 12:c4-4? | =1 | =2 | 0:g3+bb3+eb4-7 8:g3+bb3+d4-7? | 0:g3+c4+eb4-14" } } },
  { id: "slippers", name: "Slippers", style: "Lo-fi", mood: "Chill", bpm: 80, key: 0, major: 1, swing: .6, c: 0, mix: { bass: .37 }, chords: "f g e a d g c c",
    parts: { bass: { play: ["butter"], notes: "0:0-6 6:7-2 8:9-3 11:7-1 12:4-4 | 0:0-6 6:4-2 8:7-3 11:4-1 12:2-4 | 0:0-6 6:7-2 8:10-3 11:7-1 12:3-4 | 0:0-6 6:7-2 8:10-3 11:7-1 12:3-4 | 0:0-6 6:7-2 8:10-3 11:7-1 12:3-4 | 0:0-6 6:4-2 8:7-3 11:9-1 12:4-4 | 0:0-6 6:7-2 8:9-3 11:7-1 12:4-4 | 0:0-10" } } },
  { id: "plaza", name: "Plaza", style: "Latin", mood: "Hype", bpm: 96, key: 4, c: 7, mix: { lead: .53 }, chords: "c c g g ab ab g g",
    parts: { lead: { play: ["trumpet", "siren-song"], notes: "0:c5-1! 1:eb5-1 2:g5-4 6:f5-2 8:eb5-2 10:d5-2 12:c5-4 | 0:g5-3! 3:ab5-3 6:g5-8 | 0:d5-1! 1:f5-1 2:bb5-4 6:ab5-2 8:g5-2 10:f5-2 12:d5-4 | 0:g5-3! 3:f5-3 6:d5-8 | 0:c5-1! 1:eb5-1 2:ab5-4 6:g5-2 8:ab5-2 10:bb5-2 12:c6-4 | 0:c6-3! 3:bb5-3 6:ab5-8 | 0:g5-3! 3:f5-3 6:d5-2 8:f5-3 11:eb5-3 14:d5-2 | 0:g5-10!" } } },
  { id: "tile-steps", name: "Tile steps", style: "Latin", mood: "Bright", bpm: 104, key: 0, major: 1, c: 5, mix: { keys: .27 }, chords: "c f g f c f g c",
    parts: { keys: { play: ["grand", "vhs"], notes: "0:e4+e5! 3:c5 4:g4 6:e4+e5! 9:c5 10:g4 12:e4+e5 14:c5 | 0:f4+f5! 3:c5 4:a4 6:f4+f5! 9:c5 10:a4 12:f4+f5 14:c5 | 0:g4+g5! 3:d5 4:b4 6:g4+g5! 9:d5 10:b4 12:g4+g5 14:d5 | 0:f4+f5! 3:c5 4:a4 6:f4+f5! 9:c5 10:a4 12:e4+e5 14:c5 | =1 | =2 | =3 | 0:e4+e5! 3:c5 4:g4 6:e4+e5-4! 10:g4+g5-2! 12:c5+c6-3!" } } },
  { id: "crate-dig", name: "Crate dig", style: "Old school", mood: "Dark", bpm: 88, key: 0, c: 0, swing: .35, mix: { bass: .45 }, chords: "c c f g c c ab g",
    parts: { bass: { play: ["upright-bass", "butter"], notes: "0:0-3 3:0-1 6:3-2 8:5-2 10:7-3 14:3-2 | 0:0-3 3:0-1 6:-2-2 8:0-6 | 0:0-3 3:0-1 6:3-2 8:7-2 10:10-3 14:7-2 | 0:0-3 3:0-1 6:3-2 8:7-6 | =1 | =2 | 0:0-3 3:0-1 6:4-2 8:7-2 10:11-3 14:7-2 | 0:0-3 3:0-1 6:-2-2 8:0-6" } } },
  { id: "front-steps", name: "Front steps", style: "Old school", mood: "Chill", bpm: 94, key: 2, major: 1, c: 6, swing: .3, mix: { lead: .5 }, chords: "f e d c f e d g",
    parts: { lead: { play: ["vibes", "moonstone"], notes: "2:a5! 4:c6 5:a5 7:g5-3 10:e5 12:c5-3 | 2:b5! 4:g5 5:e5 7:d5-6 | 2:a5! 4:f5 5:d5 7:c5-3 10:d5 12:f5-3 | 0:e5-3! 3:g5-8 | 2:a5! 4:c6 5:e6 7:c6-3 10:a5 12:g5-3 | 2:b5! 4:g5 5:b5 7:e5-6 | 2:f5! 4:a5 5:c6 7:a5-3 10:f5 12:e5-3 | 0:d5-3! 3:b4-8" } } },
  // Sets: a melody, chords, an 808 and drums under one name. Each is listed on its own and they go together.
  { id: "late-checkout", name: "Late checkout", style: "Club", mood: "Chill", bpm: 122, key: 5, kit: "rooftop", swing: .25, c: 4, mix: { drums: 1, bass: 1.16, keys: .22, lead: .53 }, chords: "f f c c ab ab bb g",
    drums: { k: "X...X...X...X...", c: "....X.......X...", o: "..x...x...x...x.", h: "x.xxx.xxx.xxx.xx", r: "...x......x..... .......x..x....." , p: "................ ..............x." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-2 3:0-2 6:7-2 10:10-1 11:12-2 14:7-2 | 0:0-2 3:0-2 6:7-2 9:3-2 12:5-2 14:7-2 | =1 | 0:0-2 3:0-2 6:7-2 9:-2-2 12:-5-2 14:-4-2 | 0:0-2 3:0-2 6:7-2 10:9-1 11:12-2 14:7-2 | 0:0-2 3:0-2 6:7-2 9:4-2 12:2-2 14:4-2 | 0:0-2 3:0-2 6:7-2 10:10-1 11:12-2 14:7-2 | 0:0-2 3:0-2 6:7-2 9:3-2 12:1-2 14:3-2" },
      keys: { play: ["reed-keys", "vhs"], notes: "0:ab3+c4+eb4+g4-3! 6:ab3+c4+eb4+g4-1? 7:ab3+c4+eb4+g4-3 13:ab3+c4+eb4-2? | =1 | 0:g3+bb3+eb4-3! 6:g3+bb3+eb4-1? 7:g3+bb3+eb4+f4-3 13:g3+bb3+eb4-2? | =3 | 0:g3+c4+eb4-3! 6:g3+c4+eb4-1? 7:g3+c4+eb4+ab4-3 13:g3+c4+eb4-2? | =5 | 0:ab3+c4+d4+f4-3! 6:ab3+c4+d4+f4-1? 7:ab3+bb3+d4+f4-3 13:ab3+bb3+d4-2? | 0:f3+bb3+d4-3! 6:f3+bb3+d4-1? 7:f3+bb3+d4+g4-7" },
      lead: { play: ["sax", "siren-song"], notes: "2:c4-2! 4:eb4-2 6:f4-6 13:eb4-2 | 0:c4-8! 10:bb3-2 12:c4-4 | 2:eb4-2! 4:g4-2 6:bb4-6 13:g4-2 | 0:f4-4! 4:eb4-8 | 2:c4-2! 4:eb4-2 6:ab4-6 13:g4-2 | 0:eb4-8! 10:c4-2 12:eb4-4 | 0:f4-3! 3:d4-3 6:bb3-6 13:c4-2 | 0:d4-10!" }
    } },
  { id: "block-party", name: "Block party", style: "Old school", mood: "Hype", bpm: 106, key: 2, kit: "breakneck", swing: .22, c: 3, mix: { drums: 1.38, bass: 1.15, keys: .3, lead: .49 }, chords: "c c f f c c ab g",
    drums: { k: "X.x.......x..x.. X.x....x..x..... =1 X.x....x..xx..x.", s: "....X.......X... ....X..o.o..X... ....X.......X..o ....X..o.o..X.22", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.x... =1 x.x.x.x.x.x.....", o: "................ ..............x. ................ ............x...", p: "...x..x....x..x. ..x...x...x..x.." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-2! 3:0-1 4:12-1 6:10-1 7:12-1 10:7-1 11:10-2 14:7-2 | 0:0-2! 3:0-1 4:12-1 6:10-1 7:7-2 10:3-1 11:5-1 12:5-1 14:-2-2 | 0:0-2! 3:0-1 4:12-1 6:10-1 7:12-1 10:7-1 11:9-2 14:7-2 | 0:0-2! 3:0-1 4:12-1 6:9-1 7:7-2 11:7-1 12:5-1 14:2-2 | =1 | =2 | 0:0-2! 3:0-1 4:12-1 6:11-1 7:12-1 10:7-1 11:4-2 14:2-2 | 0:0-3! 4:0-1 6:3-1 7:5-1 10:7-2 12:8-2 14:10-2" },
      keys: { play: ["funk-keys", "vhs"], notes: "2:bb3+eb4+g4-1! 5:bb3+eb4+g4-1? 9:bb3+eb4+g4-1 13:c4+f4+ab4-1! 15:bb3+eb4+g4-1 | 2:bb3+eb4+g4-1! 5:bb3+eb4+g4-1? 9:bb3+eb4+g4-1 11:ab3+c4+f4-1 13:bb3+eb4+g4-2! | 2:c4+eb4+ab4-1! 5:c4+eb4+ab4-1? 9:c4+eb4+ab4-1 13:c4+f4+g4-1! 15:c4+eb4+ab4-1 | 2:c4+eb4+ab4-1! 5:c4+eb4+ab4-1? 9:c4+eb4+ab4-1 11:c4+eb4+g4-1 13:ab3+c4+eb4-2! | =1 | =2 | 2:c4+eb4+g4-1! 5:c4+eb4+g4-1? 9:c4+eb4+g4-1 13:c4+f4+ab4-1! 15:c4+eb4+g4-1 | 2:bb3+d4+f4-1! 5:bb3+d4+f4-1? 9:bb3+d4+f4-1 11:bb3+d4+g4-1 13:c4+d4+g4-2!" },
      lead: { play: ["brass", "brass-knuckles"], notes: "0:c4+g4-1! 3:eb4+bb4-1 6:c4+g4-2! | 10:g4+bb4-1 11:ab4+c5-1 13:g4+bb4-2! | 0:c4+ab4-1! 3:eb4+c5-1 6:c4+ab4-2! | 8:f4+ab4-1 10:eb4+g4-1 12:c4+eb4-3! | =1 | 8:g4+bb4-1 10:ab4+c5-1 11:bb4+d5-1 13:c5+eb5-3! | 0:c5+eb5-6! 8:ab4+c5-4 | 0:bb4+d5-3! 4:ab4+c5-3 8:g4+bb4-1 10:g4+bb4-1 12:g4+bb4-4!" }
    } },
  { id: "bus-transfer", name: "Bus transfer", style: "Old school", mood: "Sad", bpm: 84, key: 7, kit: "lamplight", swing: .6, c: 7, mix: { drums: 1.44, bass: .51, keys: .33, lead: .53 }, chords: "ab g c c ab bb c c",
    drums: { k: "X......x..X..... X..x....x....... X......x..X....o X..x....x.x.....", s: "....X.......X... ....X......oX... ....X.......X... ....X....o..X..o", h: "x.x.x.x.x.x.xox. x.x.x.xox.x.x.x.", r: "................ ..............x." },
    parts: {
      bass: { play: ["upright-bass", "butter"], notes: "0:0-6! 7:0-2 10:7-4 | 0:0-3 3:3-3 8:0-5 14:3-2 | 0:0-6! 8:-5-2 10:-2-4 | 0:0-8 10:3-2 12:-2-4 | 0:0-6! 7:0-2 10:-5-3 14:2-2 | 0:0-3 3:-3-3 8:0-4 12:-3-2 14:0-2 | 0:0-6! 7:7-2 10:3-4 | 0:0-10!" },
      keys: { play: ["studio-upright", "vhs"], notes: "0:c4+eb4+g4+bb4-7! 8:c5-2? 10:g4-6? | 0:bb3+d4+f4+ab4-7! 8:g4-2? 10:f4-6? | 0:bb3+eb4+g4-7! 8:d5-2? 10:c5-6? | 0:bb3+eb4+g4-3 4:c4+f4+ab4-3 8:bb3+eb4+g4-8? | 0:c4+eb4+g4+bb4-7! 8:eb5-2? 10:c5-6? | 0:d4+f4+ab4+c5-7! 8:bb4-2? 10:f4-6? | =3 | 0:bb3+eb4+g4-14?" },
      lead: { play: ["flute", "night-whistle"], notes: "3:eb5 4:g5-5! 10:f5-2 12:eb5-3 | 0:f5-3 3:d5-9! | 3:c5 4:eb5-5! 10:d5-2 12:c5-3 | 0:g4-10! | 3:eb5 4:g5-4! 8:bb5-3 12:ab5-4 | 0:f5-6! 6:g5-2 8:f5-2 10:d5-4 | 0:eb5-3! 3:d5-1 4:c5-10 | 8:g4-2 10:c5-2 12:d5-3" }
    } },
  { id: "low-battery", name: "Low battery", style: "Hyperpop", mood: "Sad", bpm: 152, key: 9, kit: "satin", c: 5, mix: { drums: 1.06, bass: .44, keys: .31, lead: .43 }, chords: "ab ab bb bb g g c c",
    drums: { k: "X.....x...x..... ..x...X.....x.x. X.....x...x..x.. ..x.x.X...x.....", s: "........X....... ........X....... ........X....... ........X..2.4..", h: "x.xxx.x.x.t.x.x. x.x.x.xxx.x.4.x.", o: "......x......... ................", y: "x............... ................ ................ ................" },
    parts: {
      bass: { play: ["bubble"], notes: "0:0-5! 6:0-3 10:0-4 | 2:0-3 6:7-2 8:0-7 | 0:0-5! 6:0-3 10:0-4 | 2:0-3 6:7-2 8:0-4 12:2-3 | 0:0-5! 6:0-3 10:0-4 | 2:0-3 6:3-2 8:0-7 | 0:0-5! 6:0-3 10:7-4 | 2:0-3 6:-2-2 8:0-7" },
      keys: { play: ["wet-glass"], notes: "0:c4+eb4+g4-6! 6:c4+eb4+g4-4? 10:c4+eb4+bb4-6 | 0:c4+eb4+ab4-10 10:c4+eb4+g4-6? | 0:d4+f4+bb4-6! 6:d4+f4+bb4-4? 10:d4+f4+c5-6 | 0:d4+f4+bb4-10 10:d4+f4+ab4-6? | 0:bb3+d4+g4-6! 6:bb3+d4+g4-4? 10:bb3+d4+bb4-6 | 0:bb3+d4+g4-10 10:bb3+d4+f4-6? | 0:c4+eb4+g4-6! 6:c4+eb4+g4-4? 10:c4+eb4+d5-6 | 0:c4+eb4+c5-16" },
      lead: { play: ["crystal-menu"], notes: "0:g5-3! 3:eb5-3 6:c6-4! 10:bb5-2 12:g5-4 | 2:ab5-2 4:g5-2 6:eb5-8 | 0:f5-3! 3:d5-3 6:bb5-4! 10:c6-2 12:d6-4 | 2:c6-2 4:bb5-2 6:f5-8 | 0:g5-3! 3:d5-3 6:bb5-4! 10:ab5-2 12:g5-4 | 2:f5-2 4:g5-2 6:d5-8 | 0:eb5-3! 3:g5-3 6:c6-4! 10:d6-2 12:eb6-4 | 2:d6-2 4:c6-2 6:g5-8" }
    } },
  { id: "last-tram", name: "Last tram", style: "Club", mood: "Dark", bpm: 133, key: 10, kit: "nineclub", swing: .55, c: 0, mix: { drums: 1.08, bass: .39, lead: .51, keys: .27 }, chords: "c c ab bb c c eb d",
    drums: { k: "X.........x..... ...x......x.....", s: "....X.......X...", h: "x.x.x.x.x.x.x.x. x.x.xxx.x.x.x.x.", o: "..............x. ......x.........", r: ".......x.x...... .......x......x.", z: "xxxxxxxxxxxxxxxx" },
    parts: {
      bass: { play: ["black-water"], notes: "0:12-3 6:12-2 10:12-1 11:15-2 14:12-2 | 3:12-4 8:10-2 10:12-4 | 0:12-3 6:12-2 10:12-1 11:16-2 14:12-2 | 3:12-4 8:9-2 10:12-4 | =1 | =2 | 0:12-3 6:12-2 10:12-1 11:14-2 14:12-2 | 0:5-4 6:5-2 8:5-4 13:8-3" },
      lead: { play: ["vocal-chops", "talk-to-me"], notes: "0:g5-1! 3:g5-1 6:bb5-2 9:g5-1 11:eb5-2 14:c5-2 | 3:eb5-2! 6:f5-2 9:eb5-1 11:c5-4 | 0:ab5-1! 3:ab5-1 6:c6-2 9:ab5-1 11:eb5-2 14:c5-2 | 3:d5-2! 6:f5-2 9:d5-1 11:bb4-4 | =1 | =2 | 0:bb5-1! 3:bb5-1 6:g5-2 9:bb5-1 11:g5-2 14:eb5-2 | 0:g5-4! 6:f5-2 9:d5-6" },
      keys: { play: ["quick-stab"], notes: "3:g4+bb4+eb5! 11:g4+bb4+eb5? | 3:g4+c5+eb5! 9:g4+bb4+d5 | 3:g4+c5+eb5! 11:g4+c5+eb5? | 3:f4+bb4+d5! 9:f4+bb4+d5 | =1 | =2 | 3:g4+bb4+eb5! 11:g4+bb4+eb5? | 3:g4+bb4+d5! 9:f4+bb4+d5" }
    } },
  { id: "black-sand", name: "Black sand", style: "Latin", mood: "Dark", bpm: 92, key: 11, kit: "backseat", c: 7, mix: { drums: 1.1, bass: .44, keys: .29, lead: .28 }, chords: "c c ab ab f f g g",
    drums: { k: "X...x...X...x...", s: "...x..x....x..x. ...x..x....x..xx", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.x.t.x.", q: "................ ..........x..x.." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-3 3:0-3 6:0-6 14:3-2 | 0:0-3 3:0-3 6:0-6 14:-2-2 | 0:0-3 3:0-3 6:0-6 14:4-2 | 0:0-3 3:0-3 6:0-6 12:2-4 | 0:0-3 3:0-3 6:0-6 14:3-2 | 0:0-3 3:0-3 6:0-6 14:2-2 | 0:0-3 3:0-3 6:0-6 14:3-2 | 0:0-3 3:0-3 6:0-6 12:-2-4" },
      keys: { play: ["nylon", "dew"], notes: "0:c4+g4+eb5-3! 3:c4+g4-3 6:eb5-2 8:d5-2 10:c5-2 12:g4-4 | 0:c4+g4+eb5-3! 3:c4+g4-3 6:f5-2 8:eb5-2 10:d5-2 12:c5-4 | 0:ab3+eb4+c5-3! 3:ab3+eb4-3 6:c5-2 8:bb4-2 10:ab4-2 12:eb4-4 | 0:ab3+eb4+c5-3! 3:ab3+eb4-3 6:eb5-2 8:d5-2 10:c5-2 12:ab4-4 | 0:f3+c4+ab4-3! 3:f3+c4-3 6:ab4-2 8:g4-2 10:f4-2 12:c4-4 | 0:f3+c4+ab4-3! 3:f3+c4-3 6:c5-2 8:bb4-2 10:ab4-2 12:f4-4 | 0:g3+d4+bb4-3! 3:g3+d4-3 6:bb4-2 8:ab4-2 10:g4-2 12:d4-4 | 0:g3+d4+bb4-3! 3:g3+d4-3 6:d5-2 8:bb4-2 10:g4-4" },
      lead: { play: ["night-whistle"], notes: "0:g5-8! 8:ab5-2 10:g5-6 | 0:eb5-6! 6:d5-2 8:c5-8 | 0:c5-4! 4:eb5-4 8:ab5-8 | 0:g5-6! 6:f5-2 8:eb5-8 | 0:f5-8! 8:g5-2 10:ab5-6 | 0:c6-6! 6:bb5-2 8:ab5-8 | 0:g5-8! 8:f5-2 10:d5-6 | 0:d5-3! 3:f5-3 6:g5-8" }
    } },
  { id: "scooter", name: "Scooter", style: "Latin", mood: "Bright", bpm: 118, key: 7, major: 1, kit: "heat", c: 2, mix: { drums: 1.11, bass: .38, lead: .44, keys: .42 }, chords: "a f c g a f g g",
    drums: { k: "X...x...x...x...", s: "...X..X....X..X. ...X..X....X..X. ...X..X....X..X. ...X..X...xX.xX.", z: "x.x.x.x.x.x.x.x.", p: "................ ......x..x..x...", w: "...x..x....x..x." },
    parts: {
      bass: { play: ["rubber-band"], notes: "0:0-2 3:0-1 6:0-2 8:7-2 11:7-1 14:0-2 | 0:0-2 3:0-1 6:0-2 8:7-2 11:4-1 14:2-2 | =1 | 0:0-2 3:0-1 6:0-2 8:7-2 11:4-1 14:-2-2 | =1 | =2 | =1 | 0:0-2 3:0-1 6:0-2 8:5-2 11:4-1 14:2-2" },
      lead: { play: ["steel-drum", "pogo"], notes: "0:e5! 2:a5 3:c6 6:b5 8:a5 11:e5 14:g5 | 0:f5! 2:a5 3:c6 6:d6 8:c6 11:a5-4 | 0:e5! 2:g5 3:c6 6:b5 8:g5 11:e5 14:g5 | 0:d5! 2:g5 3:b5 6:a5 8:g5 11:d5-4 | =1 | 0:f5! 2:a5 3:c6 6:e6 8:d6 11:c6-4 | 0:b5! 2:d6 3:g6 6:e6 8:d6 11:b5 14:c6 | 0:d6-3! 3:b5-3 6:g5-8" },
      keys: { play: ["accordion", "chapel-club"], notes: "2:a4+c5+e5-1 6:a4+c5+e5-1 10:a4+c5+e5-1 14:a4+c5+e5-1 | 2:a4+c5+f5-1 6:a4+c5+f5-1 10:a4+c5+f5-1 14:a4+c5+f5-1 | 2:g4+c5+e5-1 6:g4+c5+e5-1 10:g4+c5+e5-1 14:g4+c5+e5-1 | 2:g4+b4+d5-1 6:g4+b4+d5-1 10:g4+b4+d5-1 14:g4+b4+d5-1 | =1 | =2 | =4 | 2:g4+b4+d5-1 6:g4+b4+d5-1 8:g4+b4+d5-6!" }
    } },
  { id: "glitter-bomb", name: "Glitter bomb", style: "Hyperpop", mood: "Hype", bpm: 156, key: 1, kit: "basement", c: 1, mix: { drums: .99, bass: .43, lead: .45, keys: .57 }, chords: "ab bb c c ab bb eb g",
    drums: { k: "X...X...X...X... X...X...X..X.X.X", c: "....X.......X... ....X.......X.XX", o: "..x...x...x...x.", v: "xxxxxxxxxxxxxxxx", y: "x............... ................ ................ ................" },
    parts: {
      bass: { play: ["acid-rain"], notes: "2:0-1 3:0-1 6:0-1 7:12-1 10:0-1 11:0-1 14:0-1 15:12-1 | =1 | =1 | 2:0-1 3:0-1 6:0-1 7:12-1 10:3-1 11:3-1 14:-2-1 15:-2-1 | =1 | =1 | =1 | 2:0-1 3:0-1 6:0-1 7:12-1 10:3-1 11:3-1 14:5-1 15:7-1" },
      lead: { play: ["sugar-rush"], notes: "0:c6-3! 3:eb6-3 6:c6-2 8:ab5-4 12:bb5-4 | 0:d6-3! 3:f6-3 6:d6-2 8:bb5-8 | 0:eb6-3! 3:g6-3 6:eb6-2 8:c6-4 12:d6-4 | 0:c6-12! | 0:c6-3! 3:eb6-3 6:ab6-2 8:g6-4 12:eb6-4 | 0:f6-3! 3:d6-3 6:bb5-2 8:d6-8 | 0:g6-4! 4:f6-2 6:eb6-4 10:bb5-6 | 0:d6-12!" },
      keys: { play: ["skyline"], notes: "2:c4+eb4+ab4-1 6:c4+eb4+ab4-1 10:c4+eb4+ab4-1 14:c4+eb4+ab4-1 | 2:d4+f4+bb4-1 6:d4+f4+bb4-1 10:d4+f4+bb4-1 14:d4+f4+bb4-1 | 2:c4+eb4+g4-1 6:c4+eb4+g4-1 10:c4+eb4+g4-1 14:c4+eb4+g4-1 | =3 | =1 | =2 | 2:bb3+eb4+g4-1 6:bb3+eb4+g4-1 10:bb3+eb4+g4-1 14:bb3+eb4+g4-1 | 2:bb3+d4+g4-1 6:bb3+d4+g4-1 10:bb3+d4+f4-1 14:bb3+d4+g4-1" }
    } },
  { id: "bus-window", name: "Bus window", style: "Lo-fi", mood: "Sad", bpm: 74, key: 2, kit: "lamplight", swing: .6, c: 3, mix: { drums: 1.5, bass: .56, keys: .39, lead: .48 }, chords: "c f bb eb ab f g g",
    drums: { k: "X......x..x..... X......x.x......", s: "....X.......X... ....X..o....X...", h: "x.x.x.x.x.x.x.x. x.x.x.xxx.x.x.x.", r: "................ ..............o." },
    parts: {
      bass: { play: ["upright-bass", "butter"], notes: "0:0-7 8:7-4 12:3-4 | 0:0-7 8:7-4 12:5-4 | 0:0-7 8:7-4 12:4-4 | 0:0-7 8:7-4 12:4-4 | 0:0-7 8:7-4 12:-3-4 | 0:0-7 8:7-4 12:3-4 | 0:0-7 8:5-4 12:3-4 | 0:0-7 8:-5-4 12:-2-4" },
      keys: { play: ["tape-piano", "vhs"], notes: "0:bb3+d4+eb4+g4-8 9:c4-1? 10:eb4-1? 11:g4-4? | 0:ab3+c4+eb4+g4-8 9:c4-1? 10:eb4-1? 11:ab4-4? | 0:ab3+c4+d4+f4-8 9:bb3-1? 10:d4-1? 11:f4-4? | 0:g3+bb3+d4+f4-8 9:bb3-1? 10:d4-1? 11:g4-4? | 0:g3+c4+eb4-8 9:c4-1? 10:eb4-1? 11:g4-4? | =2 | 0:f3+ab3+c4+d4-8 9:bb3-1? 10:d4-1? 11:f4-4? | 0:f3+bb3+d4-14" },
      lead: { play: ["muted-trumpet", "siren-song"], notes: "4:g5-3! 7:f5-1 8:eb5-6 14:d5-2 | 0:c5-6! 8:ab5-3 11:g5-5 | 4:f5-3! 7:eb5-1 8:d5-6 14:f5-2 | 0:g5-10! | 4:eb5-3! 7:g5-1 8:c6-6 14:bb5-2 | 0:ab5-6! 8:g5-3 11:f5-5 | 0:d5-6! 8:f5-3 11:d5-5 | 0:g5-8!" }
    } },
  { id: "old-sweater", name: "Old sweater", style: "Lo-fi", mood: "Chill", bpm: 88, key: 6, major: 1, kit: "cratedust", swing: .5, c: 5, mix: { drums: 1.37, bass: 1.17, keys: .24, lead: .54 }, chords: "c a d g e a d g",
    drums: { k: "X.x.......x..... X.x....x..x.....", s: "....X.......X..o", h: "x.x.x.x.x.x.x.x. x.xxx.x.x.x.x.x.", o: "................ ..............x." },
    parts: {
      bass: { play: ["finger-bass", "butter"], notes: "0:0-3 3:0-2 6:7-2 10:9-2 12:11-2 14:9-2 | 0:0-3 3:0-2 6:7-2 10:10-2 12:7-2 14:3-2 | 0:0-3 3:0-2 6:7-2 10:10-2 12:9-2 14:7-2 | 0:0-3 3:0-2 6:7-2 10:4-2 12:2-2 14:-3-2 | 0:0-3 3:0-2 6:7-2 10:10-2 12:7-2 14:5-2 | =2 | =3 | 0:0-3 3:0-2 6:7-2 10:5-2 12:4-2 14:2-2" },
      keys: { play: ["muted-guitar", "pogo"], notes: "0:b3+e4+g4-2! 5:b3+e4+g4-2? 8:c4+e4+g4-2 13:b3+e4+g4-2? | 0:g3+c4+e4-2! 5:g3+c4+e4-2? 8:a3+c4+e4-2 13:g3+c4+e4-2? | 0:f3+a3+c4+e4-2! 5:f3+a3+c4+e4-2? 8:f3+a3+d4-2 13:f3+a3+c4-2? | 0:f3+a3+b3+e4-2! 5:f3+a3+b3+e4-2? 8:f3+b3+d4-2 13:f3+a3+b3-2? | 0:g3+b3+d4-2! 5:g3+b3+d4-2? 8:g3+b3+e4-2 13:g3+b3+d4-2? | =2 | =3 | =4" },
      lead: { play: ["vibes", "moonstone"], notes: "2:e5! 3:g5 5:b5 8:a5-3 11:g5 13:e5 | 0:c5! 3:e5 6:g5-8 | 2:f5! 3:a5 5:c6 8:b5-3 11:a5 13:f5 | 0:e5! 3:d5 6:b4-8 | 2:g5! 3:b5 5:d6 8:b5-3 11:g5 13:e5 | 0:c6! 3:a5 6:e5-8 | 2:f5! 3:e5 5:d5 8:a4-3 11:c5 13:e5 | 0:d5! 3:b4 6:g4-8" }
    } },
  { id: "altitude", name: "Altitude", style: "Cloud", mood: "Spacey", bpm: 134, key: 4, major: 1, kit: "midnight", c: 0, mix: { drums: 1.34, bass: .4, lead: .57, keys: .32 }, chords: "f f a a e e g g",
    drums: { k: "X......x........ ...x......x..... X......x........ ..x...x...x...x.", n: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.3.x.x.x. x.x.x.x.x.x.x.x. x.x.6.x.x.x.x.t.", o: "............x... ................" },
    parts: {
      bass: { play: ["glider"], notes: "0:0-7 7:0-9 | 3:0-7 10:0-3 13:4~-3 | 0:0-7 7:0-9 | 3:0-7 10:0-3 13:-2~-3 | 0:0-7 7:0-9 | 3:0-7 10:0-3 13:3~-3 | 0:0-7 7:0-9 | 3:0-7 10:0-3 13:-2~-3" },
      lead: { play: ["harp-fog", "first-frost"], notes: "0:e5-2! 2:g5-2 4:c6-6 12:a5-4 | 2:g5-2! 4:e5-10 | 0:e5-2! 2:g5-2 4:b5-6 12:c6-4 | 2:b5-2! 4:g5-10 | 0:d5-2! 2:g5-2 4:b5-6 12:d6-4 | 2:b5-2! 4:e5-10 | 0:d5-2! 2:g5-2 4:a5-6 12:b5-4 | 2:a5-2! 4:d5-10" },
      keys: { play: ["melted"], notes: "a3+c4+e4+g4 | a3+c4+e4+g4? | g3+c4+e4 | g3+c4+e4? | g3+b3+d4 | g3+b3+d4? | g3+b3+d4+a4 | g3+b3+d4+a4?" }
    } },
  { id: "gold-hour", name: "Gold hour", style: "Afro", mood: "Dark", bpm: 113, key: 9, kit: "rooftop", swing: .15, c: 6, mix: { drums: .99, bass: .4, keys: .4, lead: .56 }, chords: "c c ab ab f f g bb",
    drums: { k: "X...x...x...x...", z: "x.xxx.xxx.xxx.xx", r: "..x..x....x..x.. ..x..x....x.x...", p: ".......x........ .......x.....x.x", o: "................ ......x........." },
    parts: {
      bass: { play: ["log-roller"], notes: "3:12-1 4:12-1 6:7-2 9:0-3 14:12-1 | 0:12-1 3:10-1 5:7-1 6:0-6 14:3-2 | 3:12-1 4:12-1 6:7-2 9:0-3 14:12-1 | 0:12-1 3:9-1 5:7-1 6:0-6 14:4-2 | =1 | =2 | =1 | 0:12-1 3:9-1 5:7-1 6:0-6 13:-3-2" },
      keys: { play: ["soft-organ", "chapel-club"], notes: "0:g4+bb4+eb5-2 6:g4+bb4+eb5-4? | 2:g4+bb4+d5-3 8:g4+c5+eb5-6? | 0:g4+c5+eb5-2 6:g4+c5+eb5-4? | 2:ab4+c5+eb5-3 8:g4+c5+eb5-6? | 0:ab4+c5+eb5-2 6:ab4+c5+eb5-4? | 2:ab4+c5+f5-3 8:ab4+c5+eb5-6? | 0:f4+bb4+d5-2 6:g4+bb4+d5-4? | 2:f4+bb4+d5-3 8:f4+ab4+d5-6?" },
      lead: { play: ["balafon", "raindrop"], notes: "0:c5! 1:eb5 3:g5 6:eb5 8:c5 9:eb5 11:f5 14:eb5 | 0:g5! 3:f5 6:eb5 8:c5-4 | 0:c5! 1:eb5 3:ab5 6:g5 8:eb5 9:g5 11:ab5 14:g5 | 0:c6! 3:ab5 6:g5 8:eb5-4 | 0:f5! 1:ab5 3:c6 6:ab5 8:f5 9:ab5 11:c6 14:bb5 | 0:ab5! 3:g5 6:f5 8:c5-4 | 0:d5! 1:g5 3:bb5 6:g5 8:d5 9:f5 11:g5 14:f5 | 0:d5! 3:f5 6:bb5 8:f5-4" }
    } },
  { id: "tinted-glass", name: "Tinted glass", style: "Memphis", mood: "Spacey", bpm: 126, key: 2, kit: "titan", c: 3, mix: { drums: 1.09, bass: .39, lead: .56, keys: .29 }, chords: "f f c c eb eb g c",
    drums: { k: "X..x......x..x.. X..x..x......... X..x......x..x.. X..x..x...x.x...", s: "....X.......X...", h: "xxxxxx3.xxxxxxxx xxxxxxxxxx3.xxt.", q: "x..x..x.x..x..x.", o: "................ ..........x....." },
    parts: {
      bass: { play: ["tube-heart"], notes: "0:0-3 3:0-6 10:0-3 13:3-3 | 0:0-3 3:0-3 6:0-8 14:7-2 | 0:0-3 3:0-6 10:0-3 13:3-3 | 0:0-3 3:0-3 6:0-8 14:2-2 | 0:0-3 3:0-6 10:0-3 13:4-3 | 0:0-3 3:0-3 6:0-8 14:2-2 | 0:0-3 3:0-6 10:0-3 13:3-3 | 0:0-3 3:0-3 6:0-4 10:-2-2 12:0-4" },
      lead: { play: ["glass-sky", "ice-palace"], notes: "0:c6-6! 6:ab5-2 8:g5-4 12:f5-4 | 0:ab5-8! 10:c6-6 | 0:eb6-6! 6:d6-2 8:c6-4 12:g5-4 | 0:g5-12! | 0:bb5-6! 6:g5-2 8:f5-4 12:eb5-4 | 0:g5-8! 10:bb5-6 | 0:d6-6! 6:c6-2 8:bb5-4 12:g5-4 | 0:c6-12!" },
      keys: { play: ["melted"], notes: "0:ab3+c4+f4-3! 4:ab3+c4+f4-3? 8:ab3+c4+g4-3 12:ab3+c4+f4-3? | =1 | 0:g3+c4+eb4-3! 4:g3+c4+eb4-3? 8:g3+c4+f4-3 12:g3+c4+eb4-3? | =3 | 0:g3+bb3+eb4-3! 4:g3+bb3+eb4-3? 8:g3+bb3+f4-3 12:g3+bb3+eb4-3? | =5 | 0:g3+bb3+d4-3! 4:g3+bb3+d4-3? 8:g3+bb3+f4-3 12:g3+bb3+d4-3? | =3" }
    } },
  { id: "assembly-line", name: "Assembly line", style: "Detroit", mood: "Hype", bpm: 104, key: 1, kit: "titan", c: 4, mix: { drums: 1.05, bass: .33, lead: .55, keys: .35 }, chords: "c g c g ab bb c g",
    drums: { k: "X..xx..x.x..x..x X..xx..x.xx.xx..", c: "....X.......X...", s: "....X.......X..x", h: "x.xxx.xxx.xxx.xx x.xxx.xxx.x.3.xx", r: "................ ..x.......x....." },
    parts: {
      bass: { play: ["two-floors"], notes: "0:0-3 3:0-1 4:0-3 7:12-2 9:0-3 12:3-3 15:2-1 | 0:0-3 3:0-1 4:0-3 7:12-2 9:0-1 10:0-2 12:-2-1 13:0-3 | =1 | =2 | 0:0-3 3:0-1 4:0-3 7:12-2 9:0-3 12:4-3 15:2-1 | =5 | =1 | =2" },
      lead: { play: ["brass", "eighty-four"], notes: "0:c5! 1:c5 2:eb5 4:c5-2! 7:g4 8:c5 9:eb5 10:f5-2 12:eb5 14:c5 | 0:d5! 1:d5 2:f5 4:d5-2! 7:bb4 8:d5-6 | 0:c5! 1:c5 2:eb5 4:c5-2! 7:g4 8:c5 9:eb5 10:g5-2 12:f5 14:eb5 | 0:g5! 1:g5 2:f5 4:d5-2! 7:bb4 8:g4-6 | 0:c5! 1:c5 2:eb5 4:ab5-2! 7:eb5 8:c5-6 | 0:d5! 1:d5 2:f5 4:bb5-2! 7:f5 8:d5-6 | 0:c6-2! 3:bb5 4:g5-2 7:f5 8:eb5 10:c5-4 | 0:d5-6! 8:g4-6" },
      keys: { play: ["harpsichord", "haunted-toy"], notes: "0:c4 2:g4 4:eb4 6:g4 8:c4 10:g4 12:f4 14:g4 | 0:bb3 2:g4 4:d4 6:g4 8:bb3 10:g4 12:f4 14:g4 | =1 | =2 | 0:c4 2:ab4 4:eb4 6:ab4 8:c4 10:ab4 12:g4 14:ab4 | 0:d4 2:bb4 4:f4 6:bb4 8:d4 10:bb4 12:ab4 14:bb4 | =1 | =2" }
    } },
  { id: "curb-cut", name: "Curb cut", style: "Jerk", mood: "Chill", bpm: 138, key: 8, major: 1, kit: "round80", c: 2, mix: { drums: .92, bass: .35, lead: .43, keys: .26 }, chords: "d a g f d a e e",
    drums: { k: "X..x..x..x..x... X..x..x...x..... X..x..x..x..x... X..x.x..x.x.x...", c: "....X.......X..X ....X.......X...", w: "................ ........X.......", h: "..x...x...x...x. ..x.x.x...x.x.x." },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-3 3:0-3 6:0-3 9:0-3 12:0-4 | 0:0-3 3:0-3 6:0-4 10:0-6 | 0:0-3 3:0-3 6:0-3 9:0-3 12:-3-4 | 0:0-3 3:0-3 6:0-4 10:0-6 | =1 | =2 | 0:0-3 3:0-3 6:0-3 9:0-3 12:3-4 | 0:0-3 3:0-3 6:0-4 10:-2-6" },
      lead: { play: ["kalimba", "raindrop"], notes: "0:a4! 2:d5 3:f5 5:a5 8:g5-2 11:f5 13:d5 | 0:c5! 2:e5 3:g5 5:e5-6 | 0:b4! 2:d5 3:g5 5:b5 8:a5-2 11:g5 13:d5 | 0:c5! 2:f5 3:a5 5:f5-6 | 0:a4! 2:d5 3:f5 5:c6 8:a5-2 11:f5 13:d5 | 0:e5! 2:g5 3:c6 5:a5-6 | 0:g5! 2:b5 3:d6 5:b5 8:g5-2 11:e5 13:d5 | 0:e5! 3:d5 5:b4-6" },
      keys: { play: ["funk-keys", "vhs"], notes: "0:f3+a3+c4+e4-2! 3:f3+a3+c4+e4-2 9:f3+a3+c4+e4-5? | 0:g3+c4+e4-2! 3:g3+c4+e4-2 10:g3+c4+e4-5? | 0:f3+a3+b3+d4-2! 3:f3+a3+b3+d4-2 9:f3+a3+b3+d4-5? | 0:a3+c4+e4-2! 3:a3+c4+e4-2 10:a3+c4+f4-5? | =1 | =2 | 0:g3+b3+d4-2! 3:g3+b3+d4-2 9:g3+b3+e4-5? | 0:g3+b3+d4-2! 3:g3+b3+d4-2 10:g3+b3+d4-5?" }
    } },
  { id: "marble-floor", name: "Marble floor", style: "Trap", mood: "Dark", bpm: 128, key: 4, kit: "midnight", c: 5, mix: { drums: 1.15, bass: .46, keys: .42, lead: .48 }, chords: "c ab f g c ab bb g",
    drums: { k: "X.....x......x.. ....x.....x..... X.....x......x.. ....x.x...x..x.x", s: "........X.......", c: "........X.......", h: "x.x.x.x.x.x.x.x. x.x.x.x.x.t.x.x. x.x.x.x.x.x.x.x. x.3.x.x.x.x.6.4.", t: "................ ................ ................ .............x.x" },
    parts: {
      bass: { play: ["beast"], notes: "0:0-6 6:0-6 13:0-3 | 4:0-5 10:0-6 | 0:0-6 6:0-6 13:3-3 | 4:0-5 10:0-3 13:-2~-3 | =1 | =2 | 0:0-6 6:0-6 13:2-3 | 4:0-5 10:0-3 13:12~-3" },
      keys: { play: ["cello", "paper-strings"], notes: "0:c3-2! 2:g3-2 4:eb3-2 6:g3-2 8:c3-2! 10:ab3-2 12:g3-2 14:eb3-2 | 0:c3-2! 2:ab3-2 4:eb3-2 6:ab3-2 8:c3-2! 10:bb3-2 12:ab3-2 14:eb3-2 | 0:c3-2! 2:ab3-2 4:f3-2 6:ab3-2 8:c3-2! 10:bb3-2 12:ab3-2 14:f3-2 | 0:d3-2! 2:g3-2 4:bb3-2 6:g3-2 8:d3-2! 10:f3-2 12:g3-2 14:bb3-2 | =1 | =2 | 0:d3-2! 2:bb3-2 4:f3-2 6:bb3-2 8:d3-2! 10:c4-2 12:bb3-2 14:f3-2 | =4" },
      lead: { play: ["harp", "zero-g"], notes: "0:g5-3! 3:eb5-3 6:c6-10 | 6:ab5-2! 8:g5-2 10:eb5-6 | 0:ab5-3! 3:f5-3 6:c6-10 | 6:bb5-2! 8:g5-2 10:d5-6 | 0:g5-3! 3:eb5-3 6:eb6-10 | 6:c6-2! 8:ab5-2 10:eb5-6 | 0:f5-3! 3:bb5-3 6:d6-10 | 6:bb5-2! 8:g5-8" }
    } },
  { id: "smoke-alarm", name: "Smoke alarm", skip: "bass", style: "Rage", mood: "Hype", bpm: 148, key: 10, kit: "redroom", c: 7, mix: { drums: .95, bass: .33, keys: .28, lead: .32 }, chords: "c c c c eb eb f ab",
    drums: { k: "X..x..x...x..x.. X..x..x..x..xx.. X..x..x...x..x.. X.X.X.X.X.x.xxxx", c: "....X.......X...", s: "................ ................ ................ ........X...X...", h: "x.x.x.x.x.x.x.x. x.xxx.xxx.x.t.x.", o: "..x............. ................" },
    parts: {
      bass: { play: ["blown-out"], notes: "0:0-3 3:0-3 6:0-4 10:0-3 13:12-3 | 0:0-3 3:0-3 6:0-3 9:0-3 12:3-1 13:0-3 | =1 | 0:0-3 3:0-3 6:0-3 9:-2-3 12:0-4 | 0:0-3 3:0-3 6:0-4 10:0-3 13:12-3 | 0:0-3 3:0-3 6:0-3 9:0-3 12:2-1 13:0-3 | =1 | 0:0-2 2:0-2 4:0-2 6:0-2 8:0-2 10:0-2 12:2-4" },
      keys: { play: ["riot-stab"], notes: "0:c4+eb4+g4-4! 6:c4+eb4+g4-2 10:c4+eb4+bb4-4! | 0:c4+eb4+g4-4! 6:c4+eb4+g4-2 10:c4+eb4+f4-4! | =1 | =2 | 0:bb3+eb4+g4-4! 6:bb3+eb4+g4-2 10:bb3+eb4+bb4-4! | 0:bb3+eb4+g4-4! 6:bb3+eb4+g4-2 10:bb3+eb4+f4-4! | 0:c4+f4+ab4-4! 6:c4+f4+ab4-2 10:c4+f4+c5-4! | 0:c4+eb4+ab4-4! 6:c4+eb4+ab4-2 10:c4+eb4+g4-4!" },
      lead: { play: ["laser-cut"], notes: "| 8:c6 9:bb5 10:g5 11:bb5 12:c6-3! | | 8:eb6 9:c6 10:bb5 11:c6 12:g5-3! | | 8:g6 9:eb6 10:bb5 11:eb6 12:f6-3! | | 8:ab5 9:c6 10:eb6 11:ab6 12:g6-3!" }
    } },
  { id: "desert-rain", name: "Desert rain", style: "Psychedelic", mood: "Sad", bpm: 142, key: 7, kit: "titan", c: 4, mix: { drums: 1.21, bass: .4, keys: .37, lead: .52 }, chords: "ab ab g g f f c c",
    drums: { k: "X.........x..x.. ......x......... X.........x..x.. ......x...x.x...", s: "........X.......", c: "........X.......", h: "x..x..x.x..x..x. x..x..x.x.x.t.x.", t: "................ ................ ................ ..........x.x.x.", y: "x............... ................ ................ ................" },
    parts: {
      bass: { play: ["low-tide"], notes: "0:0-10 10:0-3 13:0-3 | 6:0-8 14:-1-2 | 0:0-10 10:0-3 13:0-3 | 6:0-8 14:-2-2 | =1 | 6:0-8 14:-3-2 | =1 | 6:0-6 12:-2~-4" },
      keys: { play: ["clean-electric", "dew"], notes: "0:ab3-6 2:eb4 4:c5-4 8:bb4-3 11:g4-5 | 0:ab3-6 2:eb4 4:c5-4 8:eb5-3 11:c5-5 | 0:g3-6 2:d4 4:bb4-4 8:ab4-3 11:f4-5 | 0:g3-6 2:d4 4:bb4-4 8:d5-3 11:bb4-5 | 0:f3-6 2:c4 4:ab4-4 8:g4-3 11:eb4-5 | 0:f3-6 2:c4 4:ab4-4 8:c5-3 11:ab4-5 | 0:c4-6 2:g4 4:eb5-4 8:d5-3 11:bb4-5 | 0:c4-6 2:g4 4:eb5-4 8:g5-8" },
      lead: { play: ["erhu", "siren-song"], notes: "0:eb5-4! 4:g5-4 8:c6-8 | 0:bb5-4! 4:c6-4 8:g5-8 | 0:d5-4! 4:f5-4 8:bb5-8 | 0:ab5-4! 4:bb5-4 8:d5-8 | 0:c5-4! 4:eb5-4 8:ab5-8 | 0:g5-4! 4:ab5-4 8:f5-8 | 0:eb5-6! 6:d5-2 8:c5-8 | 0:g5-14!" }
    } },
  // Second round for the thin styles
  { id: "side-table", name: "Side table", style: "Trap", mood: "Dark", bpm: 140, key: 3, c: 0, mix: { keys: .26 }, chords: "c g ab f c g bb ab",
    parts: { keys: { play: ["punch-piano", "vhs"], notes: "0:c3+c4+eb4+g4-3! 6:eb4+g4-1? 8:d4+g4-3 12:c4+eb4-3 | 0:g2+bb3+d4+g4-3! 6:d4+g4-1? 8:d4+f4-3 12:bb3+d4-3 | 0:ab2+c4+eb4+ab4-3! 6:eb4+ab4-1? 8:eb4+g4-3 12:c4+eb4-3 | 0:f2+c4+f4+ab4-3! 6:f4+ab4-1? 8:f4+g4-3 12:c4+f4-3 | =1 | =2 | 0:bb2+d4+f4+bb4-3! 6:f4+bb4-1? 8:f4+ab4-3 12:d4+f4-3 | 0:ab2+c4+eb4+c5-6! 8:c4+eb4+bb4-3 12:c4+eb4+ab4-3" } } },
  { id: "velcro", name: "Velcro", style: "Trap", mood: "Hype", bpm: 146, key: 10, c: 7, mix: { lead: .35 }, chords: "c c f f ab ab g g",
    parts: { lead: { play: ["choir-hits", "machine-angels"], notes: "0:c5+g5-2! 3:c5+g5-1 6:eb5+g5-2 10:c5+eb5-2 13:d5+g5-2 | 0:c5+g5-2! 3:c5+g5-1 6:eb5+bb5-6 | 0:c5+ab5-2! 3:c5+ab5-1 6:f5+ab5-2 10:c5+f5-2 13:eb5+g5-2 | 0:c5+ab5-2! 3:c5+ab5-1 6:f5+c6-6 | 0:c5+eb5-2! 3:c5+eb5-1 6:eb5+ab5-2 10:c5+eb5-2 13:d5+f5-2 | 0:c5+eb5-2! 3:c5+eb5-1 6:ab5+c6-6 | 0:bb4+d5-2! 3:bb4+d5-1 6:d5+g5-2 10:bb4+d5-2 13:d5+f5-2 | 0:bb4+d5-2! 3:bb4+d5-1 6:g5+bb5-6" } } },
  { id: "overclock", name: "Overclock", style: "Rage", mood: "Bright", bpm: 156, key: 6, major: 1, c: 2, mix: { keys: .17 }, chords: "f a c g f a e e",
    parts: { keys: { play: ["eighty-four"], notes: "0:f3+c4+f4+a4-6! 6:f3+c4+f4+a4-2 8:f3+c4+g4-8 | 0:a3+e4+a4-6! 6:a3+e4+a4-2 8:a3+e4+c5-8 | 0:g3+c4+e4+g4-6! 6:g3+c4+e4+g4-2 8:g3+c4+e4+a4-8 | 0:g3+d4+g4+b4-6! 6:g3+d4+g4+b4-2 8:g3+d4+a4-8 | =1 | =2 | 0:e3+b3+e4+g4-6! 6:e3+b3+e4+g4-2 8:e3+b3+d4+g4-8 | 0:e3+b3+e4+b4-14!" } } },
  { id: "barricade", name: "Barricade", style: "Rage", mood: "Dark", bpm: 164, key: 3, c: 7, mix: { keys: .24 }, chords: "c c bb bb ab ab g g",
    parts: { keys: { play: ["distorted-guitar", "overheat"], notes: "0:c3+g3-3! 3:c3+g3-1 4:c3+g3-4! 10:eb3+bb3-2 12:c3+g3-4! | 0:c3+g3-3! 3:c3+g3-1 4:c3+g3-10! | 0:bb2+f3-3! 3:bb2+f3-1 4:bb2+f3-4! 10:d3+g3-2 12:bb2+f3-4! | 0:bb2+f3-3! 3:bb2+f3-1 4:bb2+f3-10! | 0:ab2+eb3-3! 3:ab2+eb3-1 4:ab2+eb3-4! 10:c3+g3-2 12:ab2+eb3-4! | 0:ab2+eb3-3! 3:ab2+eb3-1 4:ab2+eb3-10! | 0:g2+d3-3! 3:g2+d3-1 4:g2+d3-4! 10:bb2+f3-2 12:g2+d3-4! | 0:g2+d3-8! 8:bb2+f3-4 12:d3+g3-4" } } },
  { id: "lava-lamp", name: "Lava lamp", style: "Psychedelic", mood: "Chill", bpm: 124, key: 9, major: 1, c: 6, mix: { keys: .35 }, chords: "f f e e d d a g",
    parts: { keys: { play: ["melted"], notes: "0:a3+c4+e4+g4-12 12:a3+c4+e4+b4-4? | 0:a3+c4+e4+g4-14 | 0:g3+b3+d4+g4-12 12:g3+b3+d4+a4-4? | 0:g3+b3+e4-14 | 0:f3+a3+c4+e4-12 12:f3+a3+c4+g4-4? | 0:f3+a3+d4-14 | 0:g3+c4+e4+a4-14 | 0:g3+b3+d4+a4-14" } } },
  { id: "water-tower", name: "Water tower", style: "Psychedelic", mood: "Spacey", bpm: 130, key: 6, c: 3, mix: { lead: .46 }, chords: "c c f f c c bb g",
    parts: { lead: { play: ["bandurria", "dew"], notes: "0:g5! 1:g5? 2:g5 4:c6-4 10:bb5 12:g5-3 | 2:f5! 3:g5 4:eb5-4 10:c5-5 | 0:ab5! 1:ab5? 2:ab5 4:c6-4 10:bb5 12:ab5-3 | 2:g5! 3:ab5 4:f5-4 10:c5-5 | 0:g5! 1:g5? 2:g5 4:eb6-4 10:d6 12:c6-3 | 2:bb5! 3:c6 4:g5-4 10:eb5-5 | 0:f5! 1:f5? 2:f5 4:bb5-4 10:d6 12:bb5-3 | 2:f5! 3:bb5 4:g5-4 10:d5-5" } } },
  { id: "satellite-dish", name: "Satellite dish", style: "Cloud", mood: "Bright", bpm: 126, key: 1, major: 1, c: 0, mix: { keys: .32 }, chords: "c c e e f f g f",
    parts: { keys: { play: ["zero-g"], notes: "0:e4+g4-2 3:c5-2 6:g4-2 8:b4-2 11:g4-2 14:e4-2 | 0:e4+g4-2 3:d5-2 6:g4-2 8:c5-6 | 0:e4+g4-2 3:b4-2 6:g4-2 8:d5-2 11:b4-2 14:g4-2 | 0:e4+g4-2 3:e5-2 6:b4-2 8:d5-6 | 0:f4+a4-2 3:c5-2 6:a4-2 8:e5-2 11:c5-2 14:a4-2 | 0:f4+a4-2 3:g5-2 6:e5-2 8:c5-6 | 0:g4+b4-2 3:d5-2 6:b4-2 8:g5-2 11:d5-2 14:b4-2 | 0:f4+a4-2 3:c5-2 6:g5-2 8:e5-6" } } },
  { id: "thin-air", name: "Thin air", style: "Cloud", mood: "Sad", bpm: 138, key: 0, c: 5, kit: "candy",
    mix: { drums: 1.48 }, drums: { k: "X...........x... ....x.....x..... X...........x..x ....x.....x..x..", n: "........X.......", h: "x.xxx.x.x.xxx.x. x.x.x.x.t.x.x.x. x.xxx.x.x.xxx.x. 3.x.x.x.x.x.x.6.", q: "................ ............x.x." } },
  { id: "market-day", name: "Market day", style: "Afro", mood: "Bright", bpm: 106, key: 5, major: 1, c: 2, mix: { keys: .28 }, chords: "c f g f c f g g",
    parts: { keys: { play: ["muted-guitar", "pogo"], notes: "0:e4+g4 3:c5 4:e4+g4 6:c5 8:d5 10:c5 11:g4 14:e4 | 0:f4+a4 3:c5 4:f4+a4 6:c5 8:d5 10:c5 11:a4 14:f4 | 0:g4+b4 3:d5 4:g4+b4 6:d5 8:e5 10:d5 11:b4 14:g4 | 0:f4+a4 3:c5 4:f4+a4 6:e5 8:d5 10:c5 11:a4 14:g4 | =1 | =2 | =3 | 0:g4+b4 3:d5 4:g4+b4 6:f5 8:d5 10:b4 11:g4-4" } } },
  { id: "low-lamp", name: "Low lamp", style: "Afro", mood: "Chill", bpm: 98, key: 0, c: 4, mix: { bass: .44 }, chords: "ab g c c ab bb c c",
    parts: { bass: { play: ["butter"], notes: "0:0-2 3:0-2 7:7-1 10:12-2 14:7-2 | 0:0-2 3:0-2 7:7-1 10:10-2 14:3-2 | 0:0-2 3:0-2 7:7-1 10:12-2 14:10-2 | 0:0-2 3:0-2 7:3-1 10:5-2 14:7-2 | =1 | 0:0-2 3:0-2 7:7-1 10:9-2 14:4-2 | =3 | 0:0-2 3:0-2 7:-2-1 10:0-5" } } },
  { id: "dust-road", name: "Dust road", style: "Afro", mood: "Hype", bpm: 116, key: 0, c: 6, kit: "heat",
    mix: { drums: 1.27 }, drums: { k: "X..x..x...x..x.. X..x..x...x.....", r: "x..x...x..x.x...", z: "x.xxx.xxx.xxx.xx", p: "......x......x.. ......x....x.xx.", q: "..x.......x....." } },
  { id: "strobe", name: "Strobe", style: "Club", mood: "Hype", bpm: 130, key: 8, c: 1, mix: { lead: .37 }, chords: "c c c c eb eb bb bb",
    parts: { lead: { play: ["circuit"], notes: "0:c5! 1:c5? 3:g5 4:c5 6:bb4 7:c5? 9:eb5 10:c5 12:g4 13:c5 15:f5 | 0:c5! 1:c5? 3:g5 4:c5 6:bb4 7:c5? 9:eb5 10:f5 12:g5 13:bb5 15:g5 | =1 | 0:c5! 1:c5? 3:g5 4:c5 6:c6 7:c5? 9:bb5 10:g5 12:f5 13:eb5 15:d5 | 0:eb5! 1:eb5? 3:bb5 4:eb5 6:d5 7:eb5? 9:g5 10:eb5 12:bb4 13:eb5 15:f5 | 0:eb5! 1:eb5? 3:bb5 4:eb5 6:d5 7:eb5? 9:g5 10:bb5 12:c6 13:bb5 15:g5 | 0:d5! 1:d5? 3:bb5 4:d5 6:c5 7:d5? 9:f5 10:d5 12:bb4 13:d5 15:f5 | 0:d5! 1:d5? 3:bb5 4:d5 6:f5 7:d5? 9:ab5 10:f5 12:d5 13:bb4 15:g4" } } },
  { id: "coat-check", name: "Coat check", style: "Club", mood: "Dark", bpm: 126, key: 0, c: 3, mix: { bass: .4 }, chords: "c c bb bb c c f g",
    parts: { bass: { play: ["log-roller"], notes: "2:0-1 3:0-2 6:0-2 10:3-1 11:0-2 14:0-2 | 2:0-1 3:0-2 6:0-2 10:5-1 11:3-2 14:-2-2 | 2:0-1 3:0-2 6:0-2 10:4-1 11:0-2 14:0-2 | 2:0-1 3:0-2 6:0-2 10:5-1 11:4-2 14:2-2 | =1 | =2 | 2:0-1 3:0-2 6:0-2 10:3-1 11:0-2 14:0-2 | 2:0-1 3:0-2 6:0-2 10:7-1 11:3-2 14:-2-2" } } },
  { id: "brick-lane", name: "Brick lane", style: "Memphis", mood: "Hype", bpm: 150, key: 0, c: 0, kit: "titan",
    mix: { drums: 1.03 }, drums: { k: "X.xx..x.X.....x. X.xx..x.X..x.xx.", c: "....X.......X...", h: "xxxxxxxxxxxxxxxx", q: "x.xx.x.xx.xx.x..", o: "................ ............x...", t: "................ ................ ................ ........x.x.xx.x" } },
  { id: "drive-in", name: "Drive-in", style: "Memphis", mood: "Sad", bpm: 124, key: 10, c: 1, mix: { keys: .27 }, chords: "f c ab eb f c bb bb",
    parts: { keys: { play: ["reed-keys", "vhs"], notes: "0:ab3+c4+f4-4! 6:g4-2? 8:ab4-4 12:f4-4? | 0:g3+c4+eb4-4! 6:f4-2? 8:g4-4 12:eb4-4? | 0:ab3+c4+eb4-4! 6:g4-2? 8:ab4-4 12:c5-4? | 0:g3+bb3+eb4-4! 6:f4-2? 8:g4-4 12:bb4-4? | =1 | =2 | 0:f3+bb3+d4-4! 6:eb4-2? 8:f4-4 12:ab4-4? | 0:f3+bb3+d4-14" } } },
  { id: "time-clock", name: "Time clock", style: "Detroit", mood: "Dark", bpm: 94, key: 5, c: 5, mix: { keys: .25 }, chords: "c c g g ab ab bb g",
    parts: { keys: { play: ["drill-strings", "paper-strings"], notes: "0:c4+eb4! 2:c4+eb4? 3:c4+eb4 6:c4+g4 8:c4+eb4! 11:bb3+d4 14:c4+eb4 | =1 | 0:bb3+d4! 2:bb3+d4? 3:bb3+d4 6:bb3+g4 8:bb3+d4! 11:g3+bb3 14:bb3+d4 | =3 | 0:c4+eb4! 2:c4+eb4? 3:c4+eb4 6:c4+ab4 8:c4+eb4! 11:bb3+d4 14:c4+eb4 | =5 | 0:d4+f4! 2:d4+f4? 3:d4+f4 6:d4+bb4 8:d4+f4! 11:c4+eb4 14:d4+f4 | 0:bb3+d4! 2:bb3+d4? 3:bb3+d4 6:d4+g4-8!" } } },
  { id: "paper-route", name: "Paper route", style: "Jerk", mood: "Bright", bpm: 142, key: 4, major: 1, c: 3, mix: { keys: .29 }, chords: "f f c c g g a a",
    parts: { keys: { play: ["glass-keys", "vhs"], notes: "0:a4+c5+f5-1! 3:a4+c5+f5-1 6:a4+c5+g5-3 11:a4+c5+f5-1 | 3:a4+c5+e5-1! 6:a4+c5+f5-5 | 0:g4+c5+e5-1! 3:g4+c5+e5-1 6:g4+c5+g5-3 11:g4+c5+e5-1 | 3:g4+c5+d5-1! 6:g4+c5+e5-5 | 0:g4+b4+d5-1! 3:g4+b4+d5-1 6:g4+b4+g5-3 11:g4+b4+d5-1 | 3:g4+b4+e5-1! 6:g4+b4+d5-5 | 0:a4+c5+e5-1! 3:a4+c5+e5-1 6:a4+c5+a5-3 11:a4+c5+e5-1 | 3:a4+c5+d5-1! 6:a4+c5+e5-5" } } },
  { id: "half-pipe", name: "Half pipe", style: "Jerk", mood: "Dark", bpm: 150, key: 0, c: 7, kit: "backseat",
    mix: { drums: .97 }, drums: { k: "X.....x.x....x.. X.....x.x..x.... X.....x.x....x.. X..x..x.x.x.x.x.", c: "....X.......X... ....X..x....X...", h: "..x...x...x...x. ..x...x...3...x.", r: "...x......x..... .........x...x.." } },
  { id: "sea-wall", name: "Sea wall", style: "Latin", mood: "Chill", bpm: 90, key: 0, c: 4, mix: { bass: .48 }, chords: "f c g c f c ab g",
    parts: { bass: { play: ["upright-bass", "butter"], notes: "3:7-3 6:12-4 14:7-2 | 3:7-3 6:12-4 14:10-2 | 3:7-3 6:12-4 14:5-2 | 3:7-3 6:12-4 14:3-2 | =1 | 3:7-3 6:12-4 14:8-2 | 3:7-3 6:12-4 14:11-2 | 3:7-3 6:12-4 12:10-2 14:7-2" } } },
  { id: "hip-shake", name: "Hip shake", style: "Latin", mood: "Hype", bpm: 126, key: 0, c: 1, kit: "rooftop",
    mix: { drums: .95 }, drums: { k: "X...x...x...x...", w: "...X..X...X..... ...X..X...X...X.", z: "xoxxxoxxxoxxxoxx", p: "x.....x..x...... ....x.x..x...xx.", r: "x..x..x...x.x..." } },
  { id: "fizz", name: "Fizz", style: "Hyperpop", mood: "Bright", bpm: 164, key: 5, major: 1, c: 3, mix: { lead: .35 }, chords: "a f c g a f e e",
    parts: { lead: { play: ["pogo"], notes: "0:a5 1:c6 2:e6-2! 4:c6 5:a5 6:e6-2! 8:c6 9:e6 10:g6-2! 12:e6-3 | 0:a5 1:c6 2:f6-2! 4:c6 5:a5 6:f6-2! 8:e6-6 | 0:g5 1:c6 2:e6-2! 4:c6 5:g5 6:e6-2! 8:c6 9:e6 10:g6-2! 12:e6-3 | 0:g5 1:b5 2:d6-2! 4:b5 5:g5 6:d6-2! 8:b5-6 | =1 | 0:a5 1:c6 2:f6-2! 4:c6 5:a5 6:g6-2! 8:f6-6 | 0:g5 1:b5 2:e6-2! 4:b5 5:g5 6:g6-2! 8:e6-6 | 0:d6-3! 3:b5-3 6:e5-8" } } },
  { id: "short-stack", name: "Short stack", style: "Hyperpop", mood: "Hype", bpm: 176, key: 0, c: 6, kit: "nineclub",
    mix: { drums: .88 }, drums: { k: "X..x..X...x..x.. X..x..X.x.x.xxxx", s: "....X.......X... ....X.......X.X.", h: "x.x.x.x.x.x.x.x.", z: "..x...x...x...x.", y: "x............... ................ ................ ................" } },
  { id: "window-seat", name: "Window seat", style: "Lo-fi", mood: "Sad", bpm: 82, key: 9, c: 0, swing: .5, mix: { lead: .53 }, chords: "c ab f g c ab bb eb",
    parts: { lead: { play: ["ocarina", "night-whistle"], notes: "2:g5-2! 4:c6-4 10:bb5-2 12:g5-4 | 2:ab5-2! 4:g5-4 10:eb5-6 | 2:f5-2! 4:ab5-4 10:g5-2 12:f5-4 | 0:g5-10! | 2:g5-2! 4:c6-4 10:d6-2 12:eb6-4 | 2:c6-2! 4:ab5-4 10:g5-6 | 2:f5-2! 4:bb5-4 10:ab5-2 12:f5-4 | 0:g5-10!" } } },
  { id: "tea-kettle", name: "Tea kettle", style: "Lo-fi", mood: "Chill", bpm: 90, key: 0, c: 2, swing: .55, kit: "round80",
    mix: { drums: 1.18 }, drums: { k: "X.....x...x..... X.........x..x..", s: "....X..o....X... ....X..o....X.o.", h: "x.xxx.x.x.xxx.x.", r: "................ ......x........." } },
  { id: "silver-lining", name: "Silver lining", style: "Melodic", mood: "Spacey", bpm: 132, key: 10, major: 1, c: 0, mix: { lead: .9 }, chords: "f g a a f g c c",
    parts: { lead: { play: ["reverse-piano", "deep-end"], notes: "0:c5-8! 8:a4-8 | 0:d5-8! 8:b4-8 | 0:e5-8! 8:c5-8 | 0:g5-8! 8:e5-8 | 0:a5-8! 8:f5-8 | 0:g5-8! 8:d5-8 | 0:e5-8! 8:g5-8 | 0:c5-16!" } } }
];
