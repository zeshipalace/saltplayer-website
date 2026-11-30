<script setup lang="ts">
import { withBase } from 'vitepress'
import { appStore, googlePlay, microsoftStore, steam } from '../downloadLinks'

const platformGroups = [
  {
    name: '手机与平板',
    platforms: [
      {
        name: 'Android',
        links: [
          { label: '国内渠道', href: withBase('/download.html#android') },
          { label: 'Google Play', href: googlePlay },
        ],
      },
      {
        name: 'iPhone 与 iPad',
        links: [{ label: 'App Store', href: appStore }],
      },
      {
        name: 'HarmonyOS',
        links: [{ label: '安装指引', href: withBase('/download.html#harmonyos') }],
      },
    ],
  },
  {
    name: '电脑',
    platforms: [
      {
        name: 'Windows',
        links: [
          { label: 'Microsoft Store', href: microsoftStore },
          { label: 'Steam', href: steam },
        ],
      },
      {
        name: 'Linux',
        links: [{ label: 'Steam', href: steam }],
      },
    ],
  },
]
</script>

<template>
  <main class="salt-home">
    <div class="salt-container">
      <section class="salt-hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="product-name">椒盐音乐</p>
          <h1 id="home-title">高山仰止，<br>律动非凡</h1>
          <p class="hero-description"><strong>百万用户选择的本地音乐播放器品牌</strong></p>
          <a class="primary-link" href="#download">下载椒盐音乐</a>
        </div>
        <div class="hero-art">
          <img
            :src="withBase('/media/home/android-player.webp')"
            alt="椒盐音乐 Android 播放界面，显示专辑封面、歌词和播放控件"
            width="613"
            height="1280"
            fetchpriority="high"
          >
        </div>
      </section>

      <section id="download" class="salt-section" aria-labelledby="download-title">
        <header class="section-heading">
          <h2 id="download-title">在你的设备上听</h2>
          <a class="text-link" :href="withBase('/download.html')">全部渠道与安装说明</a>
        </header>
        <div class="download-groups">
          <div v-for="group in platformGroups" :key="group.name" class="download-group">
            <h3>{{ group.name }}</h3>
            <ul role="list">
              <li v-for="platform in group.platforms" :key="platform.name" class="platform-row">
                <span class="platform-name">{{ platform.name }}</span>
                <div class="platform-links">
                  <a
                    v-for="link in platform.links"
                    :key="link.label"
                    :href="link.href"
                    :aria-label="`${platform.name} · ${link.label}`"
                  >{{ link.label }}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="audio" class="salt-section audio-panel" aria-labelledby="audio-title">
        <header class="detail-intro">
          <h2 id="audio-title">从 2020 年起，持续打磨本地播放</h2>
          <p>USB 解码器切换采样率后为什么没声？把手机和解码器接起来复测，才能查清楚。兼容旧文件标签、排查锁屏切歌、验证设备重连，这些遇到过的问题，都为下一版留下了可以复用的测试经验。</p>
          <a class="text-link" href="https://github.com/Moriafly/SaltPlayerSource/releases">查看开发与发布记录</a>
        </header>
        <article id="usb-exclusive" class="feature media-story usb-story" aria-labelledby="usb-title">
          <div class="feature-copy">
            <h3 id="usb-title">用真机验证 USB 独占</h3>
            <p>从 HiBy W4、iBasso DC 系列到 FiiO KA13，我们用不同的 Android 手机和 USB 解码器组合，排查切换采样率后是否正常出声、硬件音量能否恢复。遇到问题时，可以从播放器导出传输诊断报告。</p>
            <a class="text-link" :href="withBase('/audio/usb-exclusive.html')">了解 USB 独占模式</a>
          </div>
          <figure class="media-figure">
            <img
              :src="withBase('/media/home/usb-exclusive-dc04u.webp')"
              alt="连接 iBasso DC04U 的 Android 手机。椒盐音乐显示 USB 独占和 192 kHz，解码器显示 PCM 192000。"
              width="960"
              height="1280"
              loading="lazy"
              decoding="async"
            >
            <figcaption>iBasso DC04U 真机测试，播放器和解码器均显示 192 kHz。</figcaption>
          </figure>
        </article>
        <dl class="detail-grid audio-details">
          <div>
            <dt>Morvanium 在本机编排转场</dt>
            <dd>分析相邻两首歌的节拍、乐句和能量，再决定下一首从哪里接进来。遇到渐弱的尾奏，下一首可以在余音里进入。分析和混音都在本机完成。</dd>
            <dd><a class="text-link" :href="withBase('/morvanium.html')">了解 Morvanium</a></dd>
          </div>
          <div>
            <dt>MaxAudio 声学调音</dt>
            <dd>MaxAudio 是椒盐自研的声学计算模块。打开 Android 版的 <strong>MAX Audio 音乐厅氛围</strong>，播放器会实时加入混响。播放时可以随时开关，比较同一段音乐的空间感。</dd>
            <dd><a class="text-link" href="https://moriafly.com/program/maxaudio.html">了解 MaxAudio</a></dd>
          </div>
          <div>
            <dt>桌面与 iOS 共用 Pisces 播放内核</dt>
            <dd>无间隙播放、精确定位和混音由 Pisces 实现。Windows 支持 WASAPI 独占和 ASIO。iPhone 与 iPad 跟随系统切换音频输出，并处理来电等音频中断。</dd>
            <dd><a class="text-link" :href="withBase('/ios/audio.html')">了解 iPhone 与 iPad 的音频输出</a></dd>
          </div>
        </dl>
      </section>

      <section id="features" class="salt-section" aria-labelledby="features-title">
        <h2 id="features-title" class="features-title">曲库与逐字歌词</h2>
        <div class="feature-grid">
          <article id="library" class="feature feature-library media-story" aria-labelledby="library-title">
            <div class="feature-copy">
              <h3 id="library-title">文件搬走了，曲库记录还在</h3>
              <p>给歌曲改名或把专辑搬到另一个文件夹，桌面版刷新曲库时可重新匹配文件，接回已有记录。存音乐的硬盘暂时拔掉时，曲库也会保留原有条目。</p>
              <a class="text-link" href="https://moriafly.com/program/spw/doc/music-library.html">了解桌面版曲库</a>
            </div>
            <figure class="media-figure">
              <img
                :src="withBase('/media/home/windows-album.webp')"
                alt="椒盐音乐 Windows 版的专辑详情与曲目列表"
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
              >
            </figure>
          </article>

          <article id="lyrics" class="feature feature-lyrics" aria-labelledby="lyrics-title">
            <div class="feature-copy">
              <h3 id="lyrics-title">歌词跟得上长音和合唱</h3>
              <p>一个字唱得久，歌词的辉光也会延续。两段人声同时唱不同的词，桌面版可以同时高亮对应的两行。导入 SPL 歌词时，能保留逐字时间。</p>
              <a class="text-link" :href="withBase('/lyrics.html')">了解歌词</a>
            </div>
            <div class="lyrics-gallery">
              <figure class="media-figure">
                <a :href="withBase('/media/home/lyrics-desktop.webp')" aria-label="查看桌面沉浸歌词大图">
                  <img
                    :src="withBase('/media/home/lyrics-desktop.webp')"
                    alt="桌面沉浸播放界面，专辑封面与当前高亮的歌词并列显示"
                    width="1280"
                    height="975"
                    loading="lazy"
                    decoding="async"
                  >
                </a>
                <figcaption>桌面沉浸歌词</figcaption>
              </figure>
              <figure class="media-figure">
                <a :href="withBase('/media/home/lyrics-horizontal.webp')" aria-label="查看横屏歌词翻译大图">
                  <img
                    :src="withBase('/media/home/lyrics-horizontal.webp')"
                    alt="横屏播放界面，同时显示专辑封面、英文逐字歌词和中文翻译"
                    width="1280"
                    height="589"
                    loading="lazy"
                    decoding="async"
                  >
                </a>
                <figcaption>横屏逐字歌词与翻译</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>

      <section id="development" class="salt-section" aria-labelledby="development-title">
        <h2 id="development-title" class="features-title">开源组件、创意工坊与开发预览</h2>
        <article id="saltui" class="feature media-story saltui-story" aria-labelledby="saltui-title">
          <div class="feature-copy">
            <h3 id="saltui-title">从播放器里走出来的 SaltUI</h3>
            <p>SaltUI 从椒盐音乐的界面中提取，以 Apache 2.0 协议开源。手机上的底部面板可以在宽窗口里改为浮动面板。Emo Scroll 和 Qinalt 也使用了这套组件。</p>
            <a class="text-link" href="https://github.com/Moriafly/SaltUI">查看 SaltUI</a>
          </div>
          <figure class="media-figure">
            <img
              :src="withBase('/media/home/saltui-track-menu.webp')"
              alt="桌面版半透明曲目菜单，含查看专辑、艺术家及在资源管理器中打开的入口"
              width="660"
              height="306"
              loading="lazy"
              decoding="async"
            >
            <figcaption>Windows 版的曲目菜单</figcaption>
          </figure>
        </article>
        <dl class="detail-grid">
          <div>
            <dt>在创意工坊安装社区模组</dt>
            <dd>想换歌词界面、批量整理标签，或扩展自己的听歌统计，可以在 Steam 创意工坊订阅社区模组。开发者也可以通过公开的模组 API 制作并分享扩展。</dd>
            <dd><a class="text-link" :href="withBase('/workshop/')">浏览创意工坊与模组 API</a></dd>
          </div>
          <div>
            <dt>一起听（开发预览）</dt>
            <dd>一起听参照房主实际出声的位置对齐播放，网络恢复后，落后的设备可以重新追上。手机投放已验证连续播放和重连。Steam 一起听已在两台 Windows 电脑上验证好友邀请、换曲和进度跳转。</dd>
          </div>
        </dl>
      </section>
    </div>
  </main>
</template>

<style scoped>
:global(.salt-home-page .VPHome) {
  margin-bottom: 0;
}

.salt-home {
  /* Material Color Utilities 0.4.0 HCT palettes from #5497c6 and #aee1c1. */
  --surface: #f6f9ff;
  --surface-container: #ebf5ff;
  --on-surface: #23282d;
  --on-surface-variant: #474c51;
  --primary: #135c85;
  --on-primary: #ffffff;
  --primary-container: #d5ebff;
  --on-primary-container: #003855;
  --secondary-container: #e0f0ff;
  --on-secondary-container: #2c404f;
  --tertiary-container: #e4f9e9;
  --on-tertiary-container: #2e3f34;
  --outline-variant: #bdc1c7;
  --page-margin: 16px;
  --grid-gap: 16px;
  --card-inset: 16px;
  --section-gap: 48px;
  --radius-join: 12px;
  --radius-media: 16px;
  --radius-card: 28px;
  --radius-hero: 28px;

  background: var(--surface);
  color: var(--on-surface);
}

:global(.dark .salt-home) {
  --surface: #151a1f;
  --surface-container: #142836;
  --on-surface: #e4e8ef;
  --on-surface-variant: #c2c7cd;
  --primary: #a6d7ff;
  --on-primary: #002f48;
  --primary-container: #004262;
  --on-primary-container: #d5ebff;
  --secondary-container: #263948;
  --on-secondary-container: #d3e8fb;
  --tertiary-container: #2c3d32;
  --on-tertiary-container: #dcf0e1;
  --outline-variant: #474c51;
}

.salt-container {
  width: min(1320px, 100% - 2 * var(--page-margin));
  margin-inline: auto;
  padding-block: var(--grid-gap) var(--section-gap);
}

.salt-home [id] {
  scroll-margin-top: calc(var(--vp-nav-height) + var(--grid-gap));
}

.salt-home a:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.salt-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: stretch;
  gap: 8px;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(32px, 5vw, 72px) clamp(24px, 4vw, 64px);
  border-radius: var(--radius-hero) var(--radius-hero) var(--radius-join) var(--radius-join);
  background: var(--surface-container);
  color: var(--on-surface);
}

.product-name {
  margin-bottom: clamp(18px, 3vw, 36px);
  font-size: 1.1rem;
  font-weight: 700;
}

.hero-copy h1 {
  font-size: clamp(2rem, 9.6vw, 4rem);
  font-weight: 760;
  line-height: 1.08;
  letter-spacing: -0.066em;
}

.hero-description {
  margin-block: 20px 26px;
  font-size: clamp(1rem, 1.45vw, 1.2rem);
  line-height: 1.65;
}

.primary-link {
  display: inline-flex;
  min-height: 56px;
  align-items: center;
  padding-inline: 24px;
  border-radius: 999px;
  background: var(--primary);
  color: var(--on-primary);
  font-weight: 700;
  transition: border-radius 200ms ease-out;
}

.primary-link:hover {
  background: color-mix(in srgb, var(--on-primary) 8%, var(--primary));
}

.primary-link:active {
  border-radius: var(--radius-media);
}

.hero-copy .primary-link:focus-visible {
  outline-color: var(--on-surface);
}

.hero-art {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding-block: clamp(24px, 4.5vw, 64px);
  border-radius: var(--radius-join) var(--radius-join) var(--radius-hero) var(--radius-hero);
  background: var(--primary-container);
}

.hero-art::before,
.hero-art::after {
  position: absolute;
  z-index: -1;
  width: min(78%, 420px);
  aspect-ratio: 1;
  content: '';
}

.hero-art::before {
  top: 11%;
  left: 10%;
  transform: rotate(-26deg);
  border-radius: 42% 46% 18% 48%;
  background: color-mix(in srgb, var(--primary) 19%, var(--primary-container));
}

.hero-art::after {
  right: -22%;
  bottom: -25%;
  border-radius: 50%;
  background: var(--tertiary-container);
}

.hero-art img {
  display: block;
  width: clamp(154px, 42vw, 206px);
  border-radius: 15% / 7%;
  box-shadow: 0 14px 34px #17152b47;
}

.salt-section {
  margin-top: var(--section-gap);
}

.salt-section h2 {
  font-size: clamp(2rem, 4.4vw, 3.75rem);
  font-weight: 730;
  line-height: 1.13;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.section-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px var(--grid-gap);
  margin-bottom: var(--grid-gap);
}

.text-link {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  font-weight: 650;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.22em;
}

.download-groups,
.feature-grid,
.detail-grid,
.lyrics-gallery {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--grid-gap);
}

.download-group {
  padding: var(--card-inset);
  border-radius: var(--radius-card);
  background: var(--surface-container);
}

.download-group:first-child {
  background: var(--primary-container);
  color: var(--on-primary-container);
}

.download-group h3,
.feature h3 {
  font-size: clamp(1.4rem, 2.5vw, 2rem);
  font-weight: 740;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.download-group ul {
  margin-top: 16px;
}

.platform-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px 12px;
  padding-block: 12px;
  border-top: 1px solid color-mix(in srgb, currentColor 22%, transparent);
}

.platform-row:last-child {
  padding-bottom: 0;
}

.platform-name {
  font-weight: 650;
}

.platform-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.platform-links a {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  padding-inline: 12px;
  border: 1px solid color-mix(in srgb, currentColor 36%, transparent);
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 650;
}

.platform-links a:hover {
  background: color-mix(in srgb, currentColor 10%, transparent);
}

.features-title {
  margin-bottom: var(--grid-gap);
}

.feature {
  display: grid;
  gap: var(--grid-gap);
  padding: var(--card-inset);
  border-radius: var(--radius-card);
}

.feature-library {
  background: var(--tertiary-container);
  color: var(--on-tertiary-container);
}

.feature-lyrics {
  background: var(--secondary-container);
  color: var(--on-secondary-container);
}

.feature-copy {
  max-width: 45rem;
}

.feature-copy p {
  margin-block: 8px;
  line-height: 1.7;
}

.media-figure {
  min-width: 0;
  margin: 0;
}

.media-figure a,
.media-figure img {
  display: block;
  border-radius: var(--radius-media);
}

.media-figure img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.media-figure figcaption {
  margin-top: 8px;
  font-size: 0.875rem;
  line-height: 1.45;
}

.audio-panel {
  padding: var(--card-inset);
  border-radius: var(--radius-card);
  background: var(--surface-container);
}

.detail-intro {
  max-width: 55rem;
  margin-bottom: var(--grid-gap);
}

.detail-intro p {
  margin-top: 16px;
  line-height: 1.7;
}

.detail-intro .text-link {
  margin-top: 8px;
}

.usb-story {
  margin-bottom: var(--grid-gap);
  background: var(--surface);
}

.usb-story .media-figure {
  width: min(100%, 21rem);
  justify-self: center;
}

.usb-story figcaption {
  color: var(--on-surface-variant);
}

.saltui-story {
  margin-bottom: var(--grid-gap);
  background: var(--surface-container);
}

.saltui-story .media-figure {
  width: min(100%, 660px);
  justify-self: start;
}

.detail-grid > div {
  padding-top: 16px;
  border-top: 1px solid var(--outline-variant);
}

.detail-grid dt {
  font-size: 1.1rem;
  font-weight: 700;
}

.detail-grid dd {
  margin: 8px 0 0;
  color: var(--on-surface-variant);
  line-height: 1.7;
}

@media (prefers-reduced-motion: reduce) {
  .primary-link {
    transition: none;
  }
}

/* The page reflows at the Material compact, medium, and expanded widths. */
@media (min-width: 600px) {
  .salt-home {
    --page-margin: 24px;
    --card-inset: 24px;
    --section-gap: 64px;
  }

  .download-groups,
  #development .detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 840px) {
  .salt-home {
    --page-margin: 32px;
    --grid-gap: 24px;
    --card-inset: 32px;
    --section-gap: 80px;
    --radius-hero: 48px;
  }

  .salt-hero {
    grid-template-columns: minmax(0, 1.03fr) minmax(0, 1fr);
  }

  .hero-copy {
    border-radius: var(--radius-hero) var(--radius-join) var(--radius-join) var(--radius-hero);
  }

  .hero-copy h1 {
    font-size: clamp(2.6rem, 5.85vw, 5.6rem);
  }

  .hero-art {
    border-radius: var(--radius-join) var(--radius-hero) var(--radius-hero) var(--radius-join);
  }

  .hero-art::before,
  .hero-art::after {
    width: 78%;
  }

  .hero-art img {
    width: clamp(178px, min(22vw, 29vh), 260px);
  }

  .media-story {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: center;
  }

  .lyrics-gallery {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: start;
  }

  .audio-details {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1200px) {
  .salt-home {
    --page-margin: 48px;
    --section-gap: 96px;
  }
}
</style>
