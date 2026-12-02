<script setup>
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'
import { data as allPosts } from '../../../news/posts.data'

const { localeIndex } = useData()
const isEnglish = computed(() => localeIndex.value === 'en')
const posts = computed(() => {
  const prefix = isEnglish.value ? '/en/news/' : '/news/'
  return allPosts.filter(post => post.url.startsWith(prefix))
})

const englishDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

function formatDate(raw) {
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return ''
  if (isEnglish.value) return englishDate.format(date)
  return `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`
}
</script>

<template>
  <div class="news-page">
    <div class="news-list">
      <a
        v-for="post in posts"
        :key="post.url"
        :href="withBase(post.url)"
        class="news-item"
      >
        <span class="news-date">{{ formatDate(post.frontmatter.date) }}</span>
        <span class="news-title">{{ post.frontmatter.title }}</span>
        <p class="news-desc">{{ post.frontmatter.description }}</p>
      </a>
    </div>
  </div>
</template>

<style scoped>
.news-page {
  max-width: 792px;
  margin: 0 auto;
  padding: 32px 24px 64px;
}
.news-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.news-item {
  display: block;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 20px 24px;
  transition: border-color 0.25s, background-color 0.25s;
}
.news-item:hover {
  border-color: var(--vp-c-brand-1);
  text-decoration: none;
}
.news-date {
  display: block;
  font-size: 13px;
  color: var(--vp-c-text-3);
}
.news-title {
  display: block;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-top: 4px;
  font-size: 17px;
}
.news-desc {
  color: var(--vp-c-text-2);
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.6;
}
</style>
