<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'
import { appStore, googlePlay, internationalAppStore, microsoftStore, steam } from '../downloadLinks'
import { homeCopy } from './homeCopy'

const { localeIndex } = useData()
const isEnglish = computed(() => localeIndex.value === 'en')
const copy = computed(() => homeCopy[isEnglish.value ? 'en' : 'zh'])
const downloadsPage = computed(() => withBase(isEnglish.value ? '/en/download.html' : '/download.html'))

const platformGroups = computed(() => {
  const downloads = copy.value.downloads
  const regionalAndroid = {
    label: downloads.android,
    href: downloadsPage.value + (isEnglish.value ? '#android-apk' : '#android'),
  }
  const playStore = { label: 'Google Play', href: googlePlay }

  return [
    {
      name: downloads.mobile,
      platforms: [
        {
          name: 'Android',
          links: isEnglish.value ? [playStore, regionalAndroid] : [regionalAndroid, playStore],
        },
        {
          name: downloads.iphone,
          links: [{ label: 'App Store', href: isEnglish.value ? internationalAppStore : appStore }],
        },
        {
          name: 'HarmonyOS',
          links: [{ label: downloads.harmony, href: downloadsPage.value + '#harmonyos' }],
        },
      ],
    },
    {
      name: downloads.desktop,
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
})
</script>

<template>
  <main class="salt-home" :class="{ 'salt-home-en': isEnglish }">
    <div class="salt-container">
      <section class="salt-hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="product-name">{{ copy.hero.name }}</p>
          <h1 id="home-title">{{ copy.hero.title[0] }}<br>{{ copy.hero.title[1] }}</h1>
          <p class="hero-description"><strong>{{ copy.hero.description }}</strong></p>
          <a class="primary-link" href="#download">{{ copy.hero.download }}</a>
        </div>
        <div class="hero-art">
          <img
            :src="withBase('/media/home/android-player.webp')"
            :alt="copy.hero.imageAlt"
            width="613"
            height="1280"
            fetchpriority="high"
          >
        </div>
      </section>

      <section id="download" class="salt-section" aria-labelledby="download-title">
        <header class="section-heading">
          <h2 id="download-title">{{ copy.downloads.title }}</h2>
          <a class="text-link" :href="downloadsPage">{{ copy.downloads.all }}</a>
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
          <h2 id="audio-title">{{ copy.audio.title }}</h2>
          <p>{{ copy.audio.description }}</p>
          <a class="text-link" href="https://github.com/Moriafly/SaltPlayerSource/releases">{{ copy.audio.link }}</a>
        </header>
        <article id="usb-exclusive" class="feature media-story usb-story" aria-labelledby="usb-title">
          <div class="feature-copy">
            <h3 id="usb-title">{{ copy.usb.title }}</h3>
            <p>{{ copy.usb.description }}</p>
            <a class="text-link" :href="withBase('/audio/usb-exclusive.html')">{{ copy.usb.link }}</a>
          </div>
          <figure class="media-figure">
            <img
              :src="withBase('/media/home/usb-exclusive-dc04u.webp')"
              :alt="copy.usb.imageAlt"
              width="960"
              height="1280"
              loading="lazy"
              decoding="async"
            >
            <figcaption>{{ copy.usb.caption }}</figcaption>
          </figure>
        </article>
        <dl class="detail-grid audio-details">
          <div>
            <dt>{{ copy.morvanium.title }}</dt>
            <dd>{{ copy.morvanium.description }}</dd>
            <dd><a class="text-link" :href="withBase('/morvanium.html')">{{ copy.morvanium.link }}</a></dd>
          </div>
          <div>
            <dt>{{ copy.maxAudio.title }}</dt>
            <dd>{{ copy.maxAudio.before }}<strong>{{ copy.maxAudio.effect }}</strong>{{ copy.maxAudio.after }}</dd>
            <dd><a class="text-link" href="https://moriafly.com/program/maxaudio.html">{{ copy.maxAudio.link }}</a></dd>
          </div>
          <div>
            <dt>{{ copy.pisces.title }}</dt>
            <dd>{{ copy.pisces.description }}</dd>
            <dd><a class="text-link" :href="withBase(isEnglish ? '/en/ios/' : '/ios/audio.html')" :target="isEnglish ? '_self' : undefined">{{ copy.pisces.link }}</a></dd>
          </div>
        </dl>
      </section>

      <section id="features" class="salt-section" aria-labelledby="features-title">
        <h2 id="features-title" class="features-title">{{ copy.featuresTitle }}</h2>
        <div class="feature-grid">
          <article id="library" class="feature feature-library media-story" aria-labelledby="library-title">
            <div class="feature-copy">
              <h3 id="library-title">{{ copy.library.title }}</h3>
              <p>{{ copy.library.description }}</p>
              <a class="text-link" href="https://moriafly.com/program/spw/doc/music-library.html">{{ copy.library.link }}</a>
            </div>
            <figure class="media-figure">
              <img
                :src="withBase('/media/home/windows-album.webp')"
                :alt="copy.library.imageAlt"
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
              >
            </figure>
          </article>

          <article id="lyrics" class="feature feature-lyrics" aria-labelledby="lyrics-title">
            <div class="feature-copy">
              <h3 id="lyrics-title">{{ copy.lyrics.title }}</h3>
              <p>{{ copy.lyrics.description }}</p>
              <a class="text-link" :href="withBase('/lyrics.html')">{{ copy.lyrics.link }}</a>
            </div>
            <div class="lyrics-gallery">
              <figure class="media-figure">
                <a :href="withBase('/media/home/lyrics-desktop.webp')" :aria-label="copy.lyrics.desktop.open">
                  <img
                    :src="withBase('/media/home/lyrics-desktop.webp')"
                    :alt="copy.lyrics.desktop.imageAlt"
                    width="1280"
                    height="975"
                    loading="lazy"
                    decoding="async"
                  >
                </a>
                <figcaption>{{ copy.lyrics.desktop.caption }}</figcaption>
              </figure>
              <figure class="media-figure">
                <a :href="withBase('/media/home/lyrics-horizontal.webp')" :aria-label="copy.lyrics.landscape.open">
                  <img
                    :src="withBase('/media/home/lyrics-horizontal.webp')"
                    :alt="copy.lyrics.landscape.imageAlt"
                    width="1280"
                    height="589"
                    loading="lazy"
                    decoding="async"
                  >
                </a>
                <figcaption>{{ copy.lyrics.landscape.caption }}</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>

      <section id="development" class="salt-section" aria-labelledby="development-title">
        <h2 id="development-title" class="features-title">{{ copy.developmentTitle }}</h2>
        <article id="saltui" class="feature media-story saltui-story" aria-labelledby="saltui-title">
          <div class="feature-copy">
            <h3 id="saltui-title">{{ copy.saltui.title }}</h3>
            <p>{{ copy.saltui.description }}</p>
            <a class="text-link" href="https://github.com/Moriafly/SaltUI">{{ copy.saltui.link }}</a>
          </div>
          <figure class="media-figure">
            <img
              :src="withBase('/media/home/saltui-track-menu.webp')"
              :alt="copy.saltui.imageAlt"
              width="660"
              height="306"
              loading="lazy"
              decoding="async"
            >
            <figcaption>{{ copy.saltui.caption }}</figcaption>
          </figure>
        </article>
        <dl class="detail-grid">
          <div>
            <dt>{{ copy.workshop.title }}</dt>
            <dd>{{ copy.workshop.description }}</dd>
            <dd><a class="text-link" :href="isEnglish ? 'https://steamcommunity.com/app/3009140/workshop/' : withBase('/workshop/')">{{ copy.workshop.link }}</a></dd>
          </div>
          <div>
            <dt>{{ copy.listenTogether.title }}</dt>
            <dd>{{ copy.listenTogether.description }}</dd>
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

.salt-home-en .hero-copy h1 {
  font-size: clamp(2rem, 7.1vw, 3.9rem);
  letter-spacing: -0.058em;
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

  .salt-home-en .hero-copy h1 {
    font-size: clamp(2.4rem, 5.1vw, 4.8rem);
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
