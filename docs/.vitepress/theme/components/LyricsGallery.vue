<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { createImageViewer } from 'vitepress-theme-teek'

const props = defineProps<{ group: 'colors' | 'music' }>()
const { localeIndex } = useData()
const english = computed(() => localeIndex.value === 'en')

const galleries = {
  colors: [
    { file: 'feel', format: 'TTML', track: 'Feel (Stripped)', zh: '浅蓝色重点词与中文译文', en: 'Blue emphasis and translation' },
    { file: 'is-it-right', format: 'TTML', track: 'Is It Right?', zh: '暖色尾音与小字和声', en: 'Warm accents and backing vocals' },
    { file: 'christmas', format: 'ASS', track: 'Christmas avec toi', zh: '粉色音节逐个亮起', en: 'Pink syllables light up in time' }
  ],
  music: [
    { file: 'chords', format: 'TTML + ChordPro', track: 'Auld Lang Syne', zh: '歌词上方的和弦', en: 'Chords above the words' },
    { file: 'moonlight', format: 'TTML', track: 'Auld Lang Syne', zh: '随音乐换色的图片歌词', en: 'Timed highlights in an image' },
    { file: 'on-the-run', format: 'UltraStar', track: 'On the Run', zh: '旋律线与金色音符', en: 'Pitch bars and golden notes' }
  ]
}

const shots = computed(() => galleries[props.group].map(shot => ({
  ...shot,
  url: withBase(`/media/lyrics/${shot.file}.png`),
  label: english.value ? shot.en : shot.zh
})))

function preview(initialIndex: number) {
  createImageViewer({ urlList: shots.value.map(shot => shot.url), initialIndex, infinite: false })
}
</script>

<template>
  <div class="lyrics-gallery">
    <figure v-for="(shot, index) in shots" :key="shot.file">
      <button
        type="button"
        :aria-label="(english ? 'Enlarge screenshot of ' : '放大截图 ') + shot.track + ' ' + shot.format + ' ' + shot.label"
        @click="preview(index)"
      >
        <img
          :src="shot.url"
          :alt="shot.label"
          :class="['no-preview', shot.file]"
          width="589"
          height="1280"
          loading="lazy"
          decoding="async"
        >
      </button>
      <figcaption>
        <strong>{{ shot.track }}</strong>
        {{ shot.label }}{{ english ? ` (${shot.format})` : `（${shot.format}）` }}
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.lyrics-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 24px 0;
}
figure {
  margin: 0;
}
button {
  display: block;
  width: 100%;
  background: var(--vp-c-bg-soft);
  border-radius: 14px;
  cursor: zoom-in;
}
button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
img {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: center 42%;
  border-radius: inherit;
}
figcaption {
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
strong {
  display: block;
  color: var(--vp-c-text-1);
}
@media (max-width: 600px) {
  .lyrics-gallery {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
  img {
    aspect-ratio: 1.45;
  }
  img.moonlight {
    aspect-ratio: 1;
    object-position: center 39%;
  }
  strong {
    display: inline;
    margin-inline-end: 8px;
  }
}
</style>
