// Group by primary use. Some extensions have more than one syntax, notably .sng and .pro.
export const lyricsFormats = [
  {
    zh: '歌词、译文与读音',
    en: 'Lyrics, translations and pronunciation',
    formats: [
      ['SPL', 'spl'],
      ['LRC / Enhanced LRC', 'lrc elrc eslrc lrc8 lrcutf8 lrc1 lrc2 lrcv2'],
      ['TTML / iTunes Timed Text / DFXP', 'ttml ttml2 itt dfxp'],
      ['QQ Music', 'qrc', 'QQ 音乐'],
      ['NetEase Cloud Music', 'yrc lrcwy', '网易云音乐'],
      ['Kugou', 'krc', '酷狗音乐'],
      ['Migu', 'mrc', '咪咕音乐'],
      ['LyricsX / Kuwo', 'lrcx', 'LyricsX、酷我音乐'],
      ['Lyrics Next', 'lrcn'],
      ['Companion files only', 'tlrc rlrc lnt', '仅用作伴随文件'],
      ['Plain text / UltraStar TXT', 'txt', '纯文本、UltraStar 文本谱'],
      ['Text lyrics / Japanese time tags', 'kra lyrics lyric', '文本歌词、日式时间标签'],
      ['Text lyrics / NCN (LYR + CUR + MID)', 'lyr', '文本歌词、NCN（LYR + CUR + MID）'],
      ['KSC / TRC / Happy', 'ksc trc xtrc klyric hrc hrcx zrce zrce2 zqlrc'],
      ['Lyricify / LDDC / ALRC / SWLRC', 'lys lqe lyl awlrc fia alrc lddc swlrc'],
      ['PetitLyrics', 'lsy wsy'],
      ['VividLyrics', 'vl'],
      ['SXF', 'sxf'],
      ['lyricsfile', 'lyricsfile.yaml lyricsfile.yml']
    ]
  },
  {
    zh: '卡拉 OK、游戏与 MIDI',
    en: 'Karaoke, games and MIDI',
    formats: [
      ['MIDI / RIFF / Yamaha XF / MIMPI', 'kar mid midi rmi rmid xkm wrd'],
      ['MIDI 2.0 / VXF', 'vxf midi2 mid2 midi2clip smf2clip ump umpx umpmd'],
      ['eXtreme / Star 3', 'emk st3'],
      ['UltraStar', 'ultrastar'],
      ['BlitzLoop', 'blitz'],
      ['Clone Hero / KAI', 'chart c9c kai'],
      ['KaraFun / Karaoke Builder / Karaoke Lyrics Editor', 'kfn kbp kok kleproj'],
      ['RhythmicaLyrics / Kary', 'rlf kary'],
      ['Clone Hero / YARG / SongBeamer', 'sng yargsong'],
      ['CD+G / MP3+G', 'cdg zip bin']
    ]
  },
  {
    zh: '字幕、图形与广播',
    en: 'Subtitles, graphics and broadcast captions',
    formats: [
      ['SubRip', 'srt'],
      ['WebVTT', 'vtt webvtt'],
      ['ASS / SSA', 'ass ssa'],
      ['SAMI', 'smi sami'],
      ['MicroDVD / SubViewer / VobSub', 'sub'],
      ['SBV / MPL / XSS', 'sbv mpl mpl2 xss'],
      ['BCC / SMIL / XML / YouTube / USF', 'bcc smil sml smiltext cmml ttxt txml texml srv1 srv2 srv3 ytt usf'],
      ['SCC / MCC / EBU STL', 'scc mcc stl'],
      ['Legacy subtitle formats', 'pjs aqt jss js rt mpsub tts zeg qttext vsf scr mac psb dks sbt sst ssts s2k', '传统字幕格式'],
      ['Karaoke Lyrics VKT', 'vkt'],
      ['Blu-ray PGS', 'sup'],
      ['DVD VobSub (IDX + SUB)', 'idx']
    ]
  },
  {
    zh: '乐谱与和弦',
    en: 'Scores and chords',
    formats: [
      ['MusicXML', 'musicxml mxl'],
      ['MEI', 'mei'],
      ['MuseScore', 'mscx mscz'],
      ['SVG', 'svg'],
      ['Guitar Pro', 'gp gp3 gp4 gp5 gpif gpx'],
      ['TuxGuitar', 'tg'],
      ['NoteWorthy Composer', 'nwctxt nwc nwz'],
      ['ChordPro', 'chordpro chopro cpm cho crd chord'],
      ['ChordPro / ProPresenter', 'pro'],
      ['SongPro', 'songpro'],
      ['OnSong', 'onsong'],
      ['Chord sheets / tabs', 'chordtxt tab', '和弦谱、指法谱'],
      ['ABC', 'abc'],
      ['LilyPond', 'ly ily'],
      ['Humdrum / Kern', 'krn hum hmd kern silbe'],
      ['Numbered notation / Jianpu', 'jps pu fq jly jpwabc jcx 123 spnmn jianpu jpu jpp', '数字简谱、JianpuEditor、简谱工作台']
    ]
  },
  {
    zh: '歌声合成与标注工程',
    en: 'Vocal synthesis projects',
    formats: [
      ['VOCALOID / Piapro Studio', 'vsq vsqx vpr vprx xvsq ppsf'],
      ['UTAU / OpenUtau / Synthesizer V / OpenSVIP', 'ust ustx svp s5p ufdata opensvip'],
      ['CeVIO / VoiSona / VOICEVOX', 'ccs ccst tssln tssprj tsmsln vvproj'],
      ['VocalSharp / NiaoNiao / ACE / AISingers / DiffSinger', 'vspx nn ace acep aisp ds'],
      ['GJ / Mikoto / TuneLab / DiffScope / Y77 / DeepVocal', 'gj msq tlp tlpx dspx y77 dv'],
      ['MUTA / Vocalina / X Studio / VocalShifter / Vogen / VOX Factory', 'sk mtp vsp svip svip3 vshp vog vfp ps_project'],
      ['Cantor', 'cantor']
    ]
  },
  {
    zh: '歌本、节目单与放映页',
    en: 'Songbooks, set lists and slides',
    formats: [
      ['OpenSong / OpenLyrics / CCLI / RTF', 'opensong openlyrics foil ppl ccli usr ptf shw rtf'],
      ['Binary songbooks', 'wsg wow-song wow sbsong sbs song', '二进制歌本'],
      ['OpenLP / OpenSanctuary / EasyWorship', 'osj osz oszl ossong osservice ews ewsx ewpx sqlite db'],
      ['LyricDisplay / EpicWorship / OpenWorship / OpenSanctuary / WPA', 'ldsong epc oworship ospres gpres'],
      ['SongbookPro / OnSong', 'sbp sbpbackup archive onsongarchive backup sqlite3'],
      ['ProPresenter', 'pro4 pro5 pro6 probundle proplaylist'],
      ['FreeShow / Quelea / VideoPsalm', 'show project qsch qsp vpc vpagd'],
      ['PowerPoint', 'pptx ppsx pptm ppsm ppt pps'],
      ['Impress', 'odp fodp sxi']
    ]
  },
  {
    zh: '歌词服务、转写与时间标注',
    en: 'Lyrics data, transcripts and alignment',
    formats: [
      ['XML / JSON / Protobuf', 'xml json json3 pb protobuf'],
      ['YAML / JAMS / Gzip', 'yaml yml jams jamz json.gz jams.gz gz'],
      ['ELAN', 'eaf'],
      ['Transcriber', 'trs'],
      ['Praat', 'textgrid intervaltier texttier'],
      ['JamendoLyrics / NIST / Whisper / HTK', 'csv tsv ctm stm csvh csvm txth txtm lab']
    ]
  }
] as const
