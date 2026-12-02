import { readdirSync } from 'node:fs'
import { sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { englishConfig } from './englishConfig'
import { createLanguageScript, pagePath } from './language'
import { teekConfig } from './teekConfig'

const englishDirectory = fileURLToPath(new URL('../en/', import.meta.url))
const translatedPages = new Set(
  readdirSync(englishDirectory, { recursive: true })
    .map(path => path.split(sep).join('/'))
    .filter(path => path.endsWith('.md') && !path.endsWith('/changelog.md'))
)
const siteOrigin = 'https://saltplayer.com'

export default defineConfig({
  extends: teekConfig,
  lang: 'zh-CN',
  title: 'Salt Player',
  description: 'Salt Player 官方网站与使用文档',
  ignoreDeadLinks: false,
  head: [['script', {}, createLanguageScript([...translatedPages].map(pagePath))]],
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      // Teek writes its document analysis into each locale's theme config.
      themeConfig: {
        langMenuLabel: '切换语言'
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      description: 'The official Salt Player website',
      themeConfig: englishConfig
    }
  },
  transformPageData(pageData, { siteConfig }) {
    const { relativePath } = pageData
    const isEnglish = relativePath.startsWith('en/')
    const chinesePage = relativePath.replace(/^en\//, '')
    if (!translatedPages.has(chinesePage) || !siteConfig.pages.includes(chinesePage)) return

    const chineseUrl = siteOrigin + pagePath(chinesePage)
    const englishUrl = siteOrigin + pagePath('en/' + chinesePage)
    pageData.frontmatter.head = [
      ...(pageData.frontmatter.head ?? []),
      ['link', { rel: 'canonical', href: isEnglish ? englishUrl : chineseUrl }],
      ['link', { rel: 'alternate', hreflang: 'zh-CN', href: chineseUrl }],
      ['link', { rel: 'alternate', hreflang: 'en', href: englishUrl }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: chineseUrl }]
    ]
  },
  themeConfig: {
    logo: { src: '/spa.png', alt: '' },
    nav: [
      { text: '下载', link: '/download' },
      { text: '文档', link: '/guide/' },
      { text: 'iOS', link: '/ios/', activeMatch: '^/ios/' },
      { text: '新闻', link: '/news/' }
    ],
    outline: { label: '本页目录' },
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    returnToTopLabel: '返回顶部',
    // 多侧边栏：按路径前缀划分独立板块，最具体的前缀优先匹配
    sidebar: {
      // 新闻板块不显示侧边栏
      '/news/': [],
      '/ios/': [
        {
          text: 'iPhone 与 iPad',
          items: [
            { text: '简介', link: '/ios/' },
            { text: '开始使用', link: '/ios/getting-started' },
            { text: 'Pro', link: '/ios/pro' },
            { text: '音频', link: '/ios/audio' },
            { text: '更新日志', link: '/ios/changelog' },
            { text: '帮助与反馈', link: '/ios/#support' }
          ]
        }
      ],
      '/': [
      { text: '开始使用', link: '/guide/' },
      { text: '下载', link: '/download' },
      { text: '歌词', link: '/lyrics' },
      {
        text: '音频',
        link: '/audio/',
        items: [
          { text: 'USB 独占模式', link: '/audio/usb-exclusive' }
        ]
      },
      { text: 'Morvanium', link: '/morvanium' },
      {
        text: '创意工坊',
        link: '/workshop/',
        items: [
          { text: '安装与管理 Mod', link: '/workshop/usage' },
          { text: '开发入门', link: '/workshop/getting-started' },
          { text: '插件配置', link: '/workshop/configs' },
          { text: '插件权限', link: '/workshop/permissions' },
          { text: '直接 Hook API', link: '/workshop/hook' },
          { text: '插件性能优化', link: '/workshop/performance' },
          { text: '发布 Mod', link: '/workshop/publishing' }
        ]
      },
      {
        text: 'Android',
        items: [
          { text: '更新日志', link: '/android/changelog' },
          { text: 'OEM 兼容性', link: '/android/oem-compatibility' }
        ]
      },
      {
        text: 'iOS',
        link: '/ios/',
        items: [
          { text: '简介', link: '/ios/' },
          { text: '开始使用', link: '/ios/getting-started' },
          { text: '更新日志', link: '/ios/changelog' }
        ]
      }
      ]
    }
  }
})
