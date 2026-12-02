const zh = {
  hero: {
    name: '椒盐音乐',
    title: ['高山仰止，', '律动非凡'],
    description: '百万用户选择的本地音乐播放器品牌',
    download: '下载椒盐音乐',
    imageAlt: '椒盐音乐 Android 播放界面，显示专辑封面、歌词和播放控件',
  },
  downloads: {
    title: '在你的设备上听',
    all: '全部渠道与安装说明',
    mobile: '手机与平板',
    desktop: '电脑',
    android: '国内渠道',
    iphone: 'iPhone 与 iPad',
    harmony: '安装指引',
  },
  audio: {
    title: '从 2020 年起，持续打磨本地播放',
    description: 'USB 解码器切换采样率后为什么没声？把手机和解码器接起来复测，才能查清楚。兼容旧文件标签、排查锁屏切歌、验证设备重连，这些遇到过的问题，都为下一版留下了可以复用的测试经验。',
    link: '查看开发与发布记录',
  },
  usb: {
    title: '用真机验证 USB 独占',
    description: '从 HiBy W4、iBasso DC 系列到 FiiO KA13，我们用不同的 Android 手机和 USB 解码器组合，排查切换采样率后是否正常出声、硬件音量能否恢复。遇到问题时，可以从播放器导出传输诊断报告。',
    link: '了解 USB 独占模式',
    imageAlt: '连接 iBasso DC04U 的 Android 手机。椒盐音乐显示 USB 独占和 192 kHz，解码器显示 PCM 192000。',
    caption: 'iBasso DC04U 真机测试，播放器和解码器均显示 192 kHz。',
  },
  morvanium: {
    title: 'Morvanium 在本机编排转场',
    description: '分析相邻两首歌的节拍、乐句和能量，再决定下一首从哪里接进来。遇到渐弱的尾奏，下一首可以在余音里进入。分析和混音都在本机完成。',
    link: '了解 Morvanium',
  },
  maxAudio: {
    title: 'MaxAudio 声学调音',
    before: 'MaxAudio 是椒盐自研的声学计算模块。打开 Android 版的 ',
    effect: 'MAX Audio 音乐厅氛围',
    after: '，播放器会实时加入混响。播放时可以随时开关，比较同一段音乐的空间感。',
    link: '了解 MaxAudio',
  },
  pisces: {
    title: '桌面与 iOS 共用 Pisces 播放内核',
    description: '无间隙播放、精确定位和混音由 Pisces 实现。Windows 支持 WASAPI 独占和 ASIO。iPhone 与 iPad 跟随系统切换音频输出，并处理来电等音频中断。',
    link: '了解 iPhone 与 iPad 的音频输出',
  },
  featuresTitle: '曲库与逐字歌词',
  library: {
    title: '文件搬走了，曲库记录还在',
    description: '给歌曲改名或把专辑搬到另一个文件夹，桌面版刷新曲库时可重新匹配文件，接回已有记录。存音乐的硬盘暂时拔掉时，曲库也会保留原有条目。',
    link: '了解桌面版曲库',
    imageAlt: '椒盐音乐 Windows 版的专辑详情与曲目列表',
  },
  lyrics: {
    title: '歌词跟得上长音和合唱',
    description: '一个字唱得久，歌词的辉光也会延续。两段人声同时唱不同的词，桌面版可以同时高亮对应的两行。导入 SPL 歌词时，能保留逐字时间。',
    link: '了解歌词',
    desktop: {
      open: '查看桌面沉浸歌词大图',
      imageAlt: '桌面沉浸播放界面，专辑封面与当前高亮的歌词并列显示',
      caption: '桌面沉浸歌词',
    },
    landscape: {
      open: '查看横屏歌词翻译大图',
      imageAlt: '横屏播放界面，同时显示专辑封面、英文逐字歌词和中文翻译',
      caption: '横屏逐字歌词与翻译',
    },
  },
  developmentTitle: '开源组件、创意工坊与开发预览',
  saltui: {
    title: '从播放器里走出来的 SaltUI',
    description: 'SaltUI 从椒盐音乐的界面中提取，以 Apache 2.0 协议开源。手机上的底部面板可以在宽窗口里改为浮动面板。Emo Scroll 和 Qinalt 也使用了这套组件。',
    link: '查看 SaltUI',
    imageAlt: '桌面版半透明曲目菜单，含查看专辑、艺术家及在资源管理器中打开的入口',
    caption: 'Windows 版的曲目菜单',
  },
  workshop: {
    title: '在创意工坊安装社区模组',
    description: '想换歌词界面、批量整理标签，或扩展自己的听歌统计，可以在 Steam 创意工坊订阅社区模组。开发者也可以通过公开的模组 API 制作并分享扩展。',
    link: '浏览创意工坊与模组 API',
  },
  listenTogether: {
    title: '一起听（开发预览）',
    description: '一起听参照房主实际出声的位置对齐播放，网络恢复后，落后的设备可以重新追上。手机投放已验证连续播放和重连。Steam 一起听已在两台 Windows 电脑上验证好友邀请、换曲和进度跳转。',
  },
}

const en: typeof zh = {
  hero: {
    name: 'Salt Player',
    title: ['Rise higher', 'Feel the rhythm'],
    description: 'A local music player trusted by over a million listeners',
    download: 'Download Salt Player',
    imageAlt: 'Salt Player on Android with album artwork, lyrics, and playback controls',
  },
  downloads: {
    title: 'Listen on your devices',
    all: 'All downloads and installation guides',
    mobile: 'Phones and tablets',
    desktop: 'Desktop',
    android: 'APK & stores',
    iphone: 'iPhone and iPad',
    harmony: 'Installation guide',
  },
  audio: {
    title: 'Refining local playback since 2020',
    description: 'When a USB DAC goes silent after changing sample rates, we plug in the phone and DAC to reproduce the issue. Testing older file tags, track changes on the lock screen, and device reconnection gives us a set of cases we can revisit with each release.',
    link: 'See the release history',
  },
  usb: {
    title: 'USB exclusive mode, tested on real hardware',
    description: 'We pair Android phones with DACs ranging from the HiBy W4 and iBasso DC series to the FiiO KA13. We check whether playback resumes after a sample-rate change and whether hardware volume is restored. You can export a USB diagnostics report from the player.',
    link: 'Read the USB exclusive mode guide (Chinese)',
    imageAlt: 'An Android phone connected to an iBasso DC04U. Salt Player shows USB exclusive mode at 192 kHz and the DAC shows PCM 192000.',
    caption: 'The player and iBasso DC04U both show 192 kHz during testing.',
  },
  morvanium: {
    title: 'On-device transitions with Morvanium',
    description: 'Morvanium analyses the beats, phrasing, and energy of two consecutive tracks to find where the next track should come in. A new song can enter as the previous one fades out. All analysis and mixing happen on your device.',
    link: 'Learn about Morvanium (Chinese)',
  },
  maxAudio: {
    title: 'Acoustic tuning with MaxAudio',
    before: 'MaxAudio is our in-house audio processing module. Turn on ',
    effect: 'MAX Audio Concert Hall Atmosphere',
    after: ' on Android to add reverb in real time. Switch it on or off during playback to hear how it changes the sense of space.',
    link: 'Learn about MaxAudio (Chinese)',
  },
  pisces: {
    title: 'One playback engine for desktop and iOS',
    description: 'Pisces powers gapless playback, precise seeking, and mixing. On Windows it supports WASAPI exclusive mode and ASIO. On iPhone and iPad, it follows system audio routing and handles interruptions such as incoming calls.',
    link: 'About Salt Player for iPhone and iPad',
  },
  featuresTitle: 'Your library and word-by-word lyrics',
  library: {
    title: 'Move your files and keep your library records',
    description: 'Rename a track or move an album to another folder and the desktop library can match the files to their existing records on the next refresh. It keeps your entries even when you temporarily unplug the drive holding your music.',
    link: 'Read the desktop library guide (Chinese)',
    imageAlt: 'Album details and track list in Salt Player for Windows',
  },
  lyrics: {
    title: 'Lyrics that follow held notes and overlapping vocals',
    description: 'When a singer holds a note, the word stays lit. If two vocal parts carry different words at the same time, the desktop player can highlight both lines. Import your own SPL lyrics to keep their word-by-word timing.',
    link: 'Read the lyrics guide (Chinese)',
    desktop: {
      open: 'Open the full-size desktop lyrics image',
      imageAlt: 'Immersive playback on desktop with album artwork next to the highlighted lyrics',
      caption: 'Immersive lyrics on desktop',
    },
    landscape: {
      open: 'Open the full-size landscape lyrics image',
      imageAlt: 'Landscape playback with album artwork, timed English lyrics, and a Chinese translation',
      caption: 'Word-by-word lyrics and translation in landscape',
    },
  },
  developmentTitle: 'Open source, Workshop, and previews',
  saltui: {
    title: 'SaltUI grew out of Salt Player',
    description: 'SaltUI began as part of the Salt Player interface and is open source under Apache 2.0. A bottom sheet on a phone can become a floating panel in a wider window. Emo Scroll and Qinalt also use these components.',
    link: 'Explore SaltUI',
    imageAlt: 'Translucent track menu with links to the album and artist and an option to open the file in Explorer',
    caption: 'Track menu in Salt Player for Windows',
  },
  workshop: {
    title: 'Community mods on Steam Workshop',
    description: 'Subscribe to community mods to change the lyrics view, edit tags in batches, or extend your listening stats. Developers can build and share their own extensions using the public mod API.',
    link: 'Browse Steam Workshop',
  },
  listenTogether: {
    title: 'Listen Together (development preview)',
    description: 'Listen Together keeps devices in sync with what is actually playing on the host. If a connection drops, the device that fell behind can catch up. We tested continuous playback and reconnection for phone casting, and friend invites, track changes, and seeking on two Windows PCs running Steam.',
  },
}

export const homeCopy = { zh, en }
