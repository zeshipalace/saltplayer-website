import { inBrowser, useData } from 'vitepress'
import Teek, { en as teekEnglish } from 'vitepress-theme-teek'
import { h, watch } from 'vue'

import 'vitepress-theme-teek/index.css'
import 'vitepress-theme-teek/theme-chalk/tk-code-block-mobile.css' // 移动端代码块样式优化
import 'vitepress-theme-teek/theme-chalk/tk-sidebar.css' // 侧边栏优化
import 'vitepress-theme-teek/theme-chalk/tk-nav.css' // 导航栏优化
import 'vitepress-theme-teek/theme-chalk/tk-aside.css' // 右侧目录栏文字悬停和激活样式
import 'vitepress-theme-teek/theme-chalk/tk-doc-h1-gradient.css' // 一级标题渐变色
import 'vitepress-theme-teek/theme-chalk/tk-table.css' // 表格样式调整，去掉单元格之间的线条
import 'vitepress-theme-teek/theme-chalk/tk-mark.css' // <mark></mark> 样式
import 'vitepress-theme-teek/theme-chalk/tk-blockquote.css' // 引用块样式
import 'vitepress-theme-teek/theme-chalk/tk-index-rainbow.css' // 首页图片彩虹动画
import 'vitepress-theme-teek/theme-chalk/tk-banner-desc-gradient.css' // Banner 描述渐变样式
import 'vitepress-theme-teek/theme-chalk/tk-home-card-hover.css' // 首页卡片悬停效果
import 'vitepress-theme-teek/theme-chalk/tk-fade-up-animation.css' // 首次加载的动画效果
import './custom.css' // 项目级样式覆盖（修复一级标题渐变与行内 Badge 的重影）

export default {
  extends: Teek,
  Layout: {
    setup() {
      const { localeIndex } = useData()
      watch(localeIndex, locale => {
        if (!inBrowser) return
        try {
          window.localStorage.setItem('saltplayer-language', locale === 'en' ? 'en' : 'zh')
          const url = new URL(window.location.href)
          url.searchParams.delete('lang')
          window.history.replaceState(window.history.state, '', url)
        } catch {
          // Keep the explicit choice in the URL when storage is unavailable.
        }
      })
      return () => h(Teek.Layout, { locale: localeIndex.value === 'en' ? teekEnglish : undefined })
    }
  }
}
