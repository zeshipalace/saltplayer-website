<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { lyricsFormats } from './lyricsFormats'

const { localeIndex } = useData()
const english = computed(() => localeIndex.value === 'en')
const search = ref('')
const expanded = ref(false)
const query = computed(() => search.value.trim().toLowerCase())
const categories = lyricsFormats.map(group => ({
  ...group,
  formats: group.formats.map(([name, extensions, zh]) => ({
    name, zh, extensions: extensions.split(' ').map(ext => '.' + ext)
  }))
}))
// Match the longest known suffix first, e.g. song.jams.gz before .gz.
const suffixes = categories.flatMap(group => group.formats.flatMap(row => row.extensions))
  .sort((a, b) => b.length - a.length)

const results = computed(() => {
  const term = query.value
  const filename = term.replace(/\b(ttml\.xml|swlrc\.json|lrc\.txt)$/, value => value.slice(0, value.lastIndexOf('.')))
  const exact = term.includes('.') && suffixes.find(ext => filename.endsWith(ext) || filename === ext.slice(1))
  return categories.map(group => {
    const groupMatches = (group.zh + ' ' + group.en).toLowerCase().includes(term)
    const rows = group.formats.map(row => {
      const showFamily = groupMatches || (row.name + ' ' + (row.zh ?? '')).toLowerCase().includes(term)
      const extensions = row.extensions.filter(ext =>
        exact ? ext === exact : showFamily || ext.includes(term)
      )
      return { name: english.value ? row.name : row.zh ?? row.name, extensions }
    }).filter(row => row.extensions.length)
    return {
      title: english.value ? group.en : group.zh,
      rows,
      count: rows.reduce((sum, row) => sum + row.extensions.length, 0)
    }
  }).filter(group => group.count)
})
const count = computed(() => results.value.reduce((sum, group) => sum + group.count, 0))
</script>

<template>
  <div class="format-browser">
    <label>
      <span>{{ english ? 'Search by format, extension or filename' : '按格式、后缀或文件名查找' }}</span>
      <input
        v-model="search"
        type="search"
        autocomplete="off"
        autocapitalize="off"
        :spellcheck="false"
        :placeholder="english ? 'Try UltraStar, .qrc or Song.ttml' : '试试 UltraStar、.qrc 或 春天.ttml'"
      >
    </label>
    <div class="result-count" role="status">
      <template v-if="!count">
        {{ english ? 'No match. Check the extension or try a format name.' : '没有找到匹配项。请检查后缀，或换用格式名称查找。' }}
      </template>
      <template v-else>
        {{ english ? (count === 1 ? '1 extension' : count + ' extensions') : '共 ' + count + ' 个后缀' }}
        <button v-if="!query" type="button" @click="expanded = !expanded">
          {{ expanded ? (english ? 'Collapse all' : '全部收起') : (english ? 'Expand all' : '全部展开') }}
        </button>
      </template>
    </div>
    <details
      v-for="group in results"
      :key="group.title + query"
      :open="!!query || expanded"
    >
      <summary>{{ group.title }} <span>{{ group.count }}</span></summary>
      <dl>
        <div v-for="row in group.rows" :key="row.name">
          <dt>{{ row.name }}</dt>
          <dd>
            <code v-for="ext in row.extensions" :key="ext">{{ ext }}</code>
          </dd>
        </div>
      </dl>
    </details>
  </div>
</template>

<style scoped>
.format-browser {
  margin: 24px 0;
}
label, summary {
  font-weight: 600;
}
input {
  display: block;
  width: 100%;
  margin: 8px 0;
  border: 1px solid var(--vp-c-border);
  border-radius: 9px;
  padding: 10px 14px;
  font-weight: 400;
  font-size: 16px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  appearance: auto;
}
input:focus {
  border-color: var(--vp-c-brand-1);
  outline: 2px solid var(--vp-c-brand-soft);
}
.result-count {
  display: flex;
  justify-content: space-between;
  color: var(--vp-c-text-2);
  font-size: 14px;
  margin-bottom: 12px;
}
button {
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
details {
  border-block-start: 1px solid var(--vp-c-divider);
}
details:last-child {
  border-block-end: 1px solid var(--vp-c-divider);
}
summary {
  padding: 14px 0;
  cursor: pointer;
}
summary::marker, summary:hover {
  color: var(--vp-c-brand-1);
}
summary span {
  float: right;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
  font-weight: 400;
}
dl {
  margin: 0 0 16px;
}
dl > div {
  margin: 14px 0 0 16px;
}
dl > div:first-child {
  margin-top: 0;
}
dt {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
dd {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 4px 0 0;
}
code {
  font-size: 14px;
}
</style>
