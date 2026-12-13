<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { localeIndex } = useData()
const english = computed(() => localeIndex.value === 'en')
const video = ref<HTMLVideoElement>()
const elapsed = ref(0)
const cues = [
  {
    start: 0,
    zh: '上一句唱完，三个点依次亮起。',
    en: 'The previous line ends and the three dots light up in turn.'
  },
  {
    start: 5,
    zh: '圆点收起，副歌第一句接着亮起。',
    en: 'The dots fade as the first line of the chorus begins.'
  },
  {
    start: 11,
    zh: '切到下一句，拼音和汉字一起高亮。',
    en: 'The next line scrolls into place. Pinyin and Chinese characters light up together.'
  }
]

function playFrom(start: number) {
  if (!video.value) return
  video.value.currentTime = start
  video.value.play().catch(() => {
    // Native playback controls remain available if the browser blocks scripted playback.
  })
}
</script>

<template>
  <figure class="interlude">
    <video
      ref="video"
      width="588"
      height="1280"
      controls
      playsinline
      muted
      preload="none"
      :poster="withBase('/media/lyrics/ttml-poster.jpg')"
      :src="withBase('/media/lyrics/ttml.mp4')"
      :aria-label="english ? 'Three-dot interlude and timed pinyin in TTML' : 'TTML 歌词的间奏提示与逐字拼音'"
      @timeupdate="elapsed = video?.currentTime ?? 0"
    />
    <figcaption>
      <strong>{{ english ? '无人之岛 by Ren Ran' : '任然《无人之岛》' }}</strong>
      <span>{{ english ? 'Silent screen recording. Select a moment to play.' : '无声实录，点选下方时间即可播放。' }}</span>
      <button
        v-for="(cue, index) in cues"
        :key="cue.start"
        type="button"
        :aria-current="elapsed >= cue.start && elapsed < (cues[index + 1]?.start ?? Infinity) ? 'true' : undefined"
        @click="playFrom(cue.start)"
      >
        <time :datetime="`PT${cue.start}S`">00:{{ String(cue.start).padStart(2, '0') }}</time>
        {{ english ? cue.en : cue.zh }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
.interlude {
  display: grid;
  grid-template-columns: minmax(0, 38%) 1fr;
  align-items: center;
  gap: clamp(20px, 3vw, 36px);
  margin: 24px 0;
}
video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 588 / 1280;
  border-radius: 14px;
  background-color: var(--vp-c-bg-soft);
}
strong, span {
  display: block;
}
strong {
  font-size: 18px;
}
span {
  font-size: 14px;
  color: var(--vp-c-text-2);
  margin: 6px 0 16px;
}
button {
  width: 100%;
  display: flex;
  gap: 12px;
  align-items: baseline;
  padding: 14px 0;
  text-align: start;
  border-top: 1px solid var(--vp-c-divider);
  line-height: 1.6;
  font-size: 15px;
}
button:hover, button:focus-visible, button[aria-current] {
  color: var(--vp-c-brand-1);
}
time {
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
@media (max-width: 600px) {
  .interlude {
    grid-template-columns: 1fr;
  }
  video {
    max-width: min(270px, 32vh);
    justify-self: center;
  }
}
</style>
