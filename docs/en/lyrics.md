---
description: Use TTML, SPL, LRC, karaoke tracks and scores in Salt Player. Explore word timing, translations, pronunciation, backing vocals, interludes, chords, pitch and image lyrics, or look up a file extension.
---

# Lyrics <Badge type="tip" text="Android preview" />

<script setup>
import LyricsGallery from '../.vitepress/theme/components/LyricsGallery.vue'
import LyricsInterlude from '../.vitepress/theme/components/LyricsInterlude.vue'
import LyricsFormats from '../.vitepress/theme/components/LyricsFormats.vue'
</script>

A lyrics file can tell Salt Player how long to hold a syllable, where to leave a rest and when the backing vocals come in. Open **Lyrics Settings** on the lyrics screen and turn on **Lyric annotations** to see colors, section names, chords and melody where the file includes them.

This guide shows the Android development build. Features vary by platform and release. [Search 302 file extensions](#formats), [download examples](#samples) or [add lyrics to a song](#import).

## Color and word timing {#color}

<LyricsGallery group="colors" />

Brightness follows the singer through the line. Color can draw attention to individual words. Open the screenshots to compare the pale blue accent in the first song, the warm tone on the last word in the second, and the pink syllables in the third.

- **Plain text** lets you read the lyrics without syncing them to playback.
- **Line timing** tells Salt Player when to scroll to each line. Tap a line to jump to it.
- **Word timing** follows individual words, syllables or characters. A long note can stay lit through its full duration, with a pause before the next word. Turn on **Lyrics Glow** to see the glow linger on a sustained note.

The `EMBEDDED` label means the lyrics come from inside the audio file. Embedded lyrics can also include word timing, translations and colors.

## TTML and interludes {#ttml}

One TTML file can hold lead and backing vocals, translations and pronunciation. In the recording below, watch the three dots give way to the chorus. The pinyin above the line lights up in time with the Chinese characters.

<LyricsInterlude />

With **Interlude progress** on, three dots show the time left before the first line or between lines when the gap lasts at least three seconds. The gap starts after the previous vocals, including any backing part, have finished. Each dot covers part of the gap, so the pace varies. Pausing stops the animation and seeking moves it to the new playback position.

If a file only gives the start of each line, one line may run right up to the next. When making timed lyrics, include the end of the last word to distinguish a held note from an instrumental break.

[Download the timed TTML sample](#samples) to see how these details fit together in one file.

### Translation, pronunciation and backing vocals

| What you want to see | Where to find it |
| --- | --- |
| A translation under the original | Tap **Translation** on the lyrics screen. If several translations are available, pick one under **Translation language** or select **All languages**. |
| Pinyin, romanization or reading guides | Turn on **Pronunciation from lyrics**. Use **Transliteration language** to choose between readings. **Japanese romanization** controls automatic conversion separately. |
| Backing vocals and echoes | Turn on **Backing vocals**. Smaller text follows its own timing, even when the backing part starts early, ends late or sings alone. |
| Duets and song structure | Lyrics with singer information can place different parts on opposite sides. Turn on **Lyric annotations** to see singer names and sections such as `Verse`, `Chorus` and `Bridge`. |

Language choices reflect the tracks in the current song. If a line has no translation or reading in your preferred language, Salt Player keeps the versions available for that line.

## Chords, images and pitch {#music}

<LyricsGallery group="music" />

**Play along with chords.** The first two screenshots use the same instrumental recording. In the first, `Dm`, `C7` and `F` sit above the words where the chords change. Formats such as ChordPro can store those positions. A score with timing can also scroll with the accompaniment.

**Follow the images.** In the second screenshot, the moonlit landscape and both lines of text are part of an image embedded in TTML. The gold highlight and underline move to the next word as the music plays. Salt Player can replay CD+G pixel and palette changes, display PNG images embedded in TTML, and read Blu-ray PGS and DVD VobSub graphics. With image-only lyrics, you cannot copy individual words or hide a translation drawn into the picture.

**Follow the melody.** The third screenshot uses an UltraStar chart. Each bar's height shows pitch, its length shows duration and the lit portion shows progress. The spaces between bars are rests. The chart supplies the pitch, so Salt Player does not need the microphone or score your singing.

In UltraStar, `*` marks a golden note, `R` marks rap, `G` marks golden rap and `F` marks freestyle. Rap notes have square ends. Freestyle notes use thinner bars.

Turn on **Lyric annotations** for chords, pitch and colors. You will only see the information present in the file.

## Try the same lyrics in three formats {#samples}

These examples share two original lines called *Moonlight*. The first line starts at 4 seconds and the second at 12 seconds. They contain no audio. The words are independent of the song you choose.

Choose a song longer than 18 seconds with no manually imported lyrics. Turn on **Lyric annotations** and **Interlude progress**. [Import one file at a time](#manual-import) and play from the start.

| Download | What to watch for |
| --- | --- |
| <a href="/media/lyrics/moonlight.ttml" download>Timed TTML</a> | The first two characters appear in gold. Three dots mark the break between 7.5 and 12 seconds. The backing vocal enters at 15.5 seconds and outlasts the lead. The file also includes timed pinyin and an English translation. |
| <a href="/media/lyrics/moonlight.chordpro" download>ChordPro chords</a> | Look for `C` and `Am` above the first line, then `G7` and `C` above the second. Only line starts are timed, so the entire line lights up at once. |
| <a href="/media/lyrics/moonlight.ultrastar" download>UltraStar pitch chart</a> | Look for a gold note and a thin final bar in the first line. The second starts with two rap notes and ends on a gold note held for 1.5 seconds. |

When you finish, open **Lyrics Settings** and choose **Restore automatic lyrics lookup**.

## Add lyrics to a song {#import}

### Match filenames

Put the song and lyrics in the same folder. For a recording called `Spring.live.flac`, use `Spring.live.ttml` as the main file. You can also keep translations, readings and backing vocals in separate files.

```text
Spring.live.flac
Spring.live.ttml
Spring.live.zh-Hans.lrc
Spring.live.en.lrc
Spring.live.romaji.lrc
Spring.live.backing.lrc
```

The main file works on its own. For extra tracks, choose files made for the same recording. Salt Player pairs timed lines by the nearest start time within 40 milliseconds. Untimed companion text needs the same number of lines as the lead vocal. If the main file already has a translation in the same language, that translation takes priority.

Other common combinations include `Song.qrc` with a translation in `Song_qmts.qrc` and a reading in `Song_qmRoma.qrc`, or `Song.lrcn` with `Song.lnt`. Salt Player also recognizes filenames such as `Spring.live.ttml.xml` and `Spring.live.lrc.txt` saved by some editors.

### Import files manually {#manual-import}

Android audio permission may leave other files in the same folder out of reach. If automatic lookup fails, or you want a different version for one song, import the files manually.

1. Play the song and open **Lyrics Settings** on its lyrics screen.
2. Tap **Import lyrics for this song** and select the main file together with its companion files.
3. Confirm the selection and return to the lyrics screen.

Select 1 to 32 files at a time. Use the same song name for files in a set. A successful import saves a copy for this song and gives it priority. Cancelling or a failed import leaves the previous copy intact. **Restore automatic lyrics lookup** removes the imported copy and keeps the original files.

### Choose which lyrics to use

Drag the entries in **Settings → Lyrics → Lyrics retrieval order** to set the priority. The default order is **SPL → TTML → LRC → Others → Embedded lyrics**. Salt Player tries the next source if a file is unreadable, damaged or has no usable lyrics.

## Supported formats {#formats}

The Android development build recognizes **302 distinct file extensions**. There are 299 candidates for the main file. Three extensions, `.tlrc`, `.rlrc` and `.lnt`, are for companion files. This count includes aliases and compound extensions, with each extension counted once. Several formats can share an extension, so compatibility also depends on the contents and version of the file.

<LyricsFormats />

### Choose a format

| Use | Formats and what they can carry |
| --- | --- |
| Timed or multilingual lyrics | [SPL](https://moriafly.com/standards/spl) is Salt Player's lyrics standard. LRC gives you line timing, enhanced LRC can add word timing, and TTML can combine several vocal parts, translations, pronunciation and styles. |
| Existing karaoke lyrics | QRC, YRC, KRC, MRC and LYS can supply word onsets and durations. Some variants include translations, duets or credits. |
| Subtitles and karaoke | SRT provides start and end times. WebVTT can include inline timestamps. ASS and SSA karaoke tags can mark syllable durations and some styles. |
| Scores and vocal projects | MIDI, MusicXML, Guitar Pro, ABC, USTX and VSQX can supply lyrics, notes, tempo changes or phonetic timing. Instrument-only projects cannot supply missing words. |
| Songbooks, slides and transcripts | Salt Player can extract text, sections or timing from supported songbooks, PowerPoint, Impress, Praat and transcript files. Text without timing stays static. |

Some formats need a set of files. Keep VobSub `.idx` and `.sub` together. Thai NCN typically needs matching `.lyr`, `.cur` and `.mid` files. When you import graphics or a score, the playing song still supplies the audio.

### Embedded lyrics

Salt Player also reads audio tags and media tracks. Sources include synchronized and unsynchronized ID3 lyrics in MP3, Vorbis comments in FLAC and Ogg, text or TTML tracks in MP4 and M4A, and subtitle tracks in Matroska and WebM. The audio containers themselves do not add to the extension count above.

### Why does it look different from the original app?

Salt Player lays out text using the current font, width and alignment while retaining supported timing, vocal parts and annotations. It does not reproduce complex subtitle drawings, slide animations, project effects or game scoring. When TTML contains both usable text and images, text takes priority. Image lyrics use embedded resources only.

Keep the original file if you need multiple languages, pitch or images. Copying plain text, sending lyrics to a text-only display or converting to simple line timing can lose some of this information.

## Recordings and credits {#credits}

The screenshots and screen recording show Salt Player on Android. Some examples use translations, backing parts, colors or graphics arranged for these demonstrations.

- [Feel (Stripped)](https://www.jamendo.com/track/1481500/feel-stripped) by Cortéz and [Christmas avec toi](https://www.jamendo.com/track/1173749/christmas-avec-toi) by I'M FRESH! YOU'RE PRETTY! are licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [Is It Right?](https://www.jamendo.com/track/1559614/is-it-right) by Lower Loveday. The adapted translation, echo part and word colors share the original [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) license.
- Text and timing for these three tracks draw on [JamendoLyrics](https://huggingface.co/datasets/jamendolyrics/jamendolyrics) and [Jam-ALT](https://huggingface.co/datasets/jamendolyrics/jam-alt).
- [Auld Lang Syne](https://commons.wikimedia.org/wiki/File:Auld_Lang_Syne_-_U.S._Navy_Band.ogg) performed by the U.S. Navy Band Ceremonial Band, with words adapted from Robert Burns. The chords and moonlit image lyrics were made for these examples.
- [On the Run](https://performous.org/songs) by Joshua Morin. The embedded UltraStar chart from Performous Libre has revised sustain markers and retains the [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) license.
- The silent TTML screen recording shows 无人之岛 by Ren Ran.
