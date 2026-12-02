import type { DefaultTheme } from 'vitepress'
import type { TeekConfig } from 'vitepress-theme-teek/config'

const iosSidebar = [
  {
    text: 'iPhone and iPad',
    items: [
      { text: 'Overview', link: '/en/ios/' },
      { text: 'Getting Started', link: '/en/ios/getting-started' },
      { text: 'Pro', link: '/en/ios/pro' },
      { text: 'Audio', link: '/en/ios/audio' },
      { text: 'Release Notes', link: '/en/ios/changelog' },
      { text: 'Support', link: '/en/ios/#support' }
    ]
  }
]

export const englishConfig = {
  nav: [
    { text: 'Download', link: '/en/download' },
    { text: 'Docs', link: '/en/guide/' },
    { text: 'iOS', link: '/en/ios/', activeMatch: '^/en/ios/' },
    { text: 'News', link: '/en/news/' }
  ],
  sidebar: {
    '/en/news/': [],
    '/en/ios/': iosSidebar,
    '/en/': [
      { text: 'Getting Started', link: '/en/guide/' },
      { text: 'Download', link: '/en/download' },
      { text: 'Lyrics', link: '/en/lyrics' },
      {
        text: 'Audio',
        link: '/en/audio/',
        items: [
          { text: 'USB Exclusive Mode', link: '/en/audio/usb-exclusive' }
        ]
      },
      { text: 'Morvanium', link: '/en/morvanium' },
      {
        text: 'Workshop',
        link: '/en/workshop/',
        items: [
          { text: 'Install and Manage Mods', link: '/en/workshop/usage' },
          { text: 'Developer Quickstart', link: '/en/workshop/getting-started' },
          { text: 'Plugin Configuration', link: '/en/workshop/configs' },
          { text: 'Plugin Permissions', link: '/en/workshop/permissions' },
          { text: 'Direct Hook API', link: '/en/workshop/hook' },
          { text: 'Plugin Performance', link: '/en/workshop/performance' },
          { text: 'Publish Mods', link: '/en/workshop/publishing' }
        ]
      },
      {
        text: 'Android',
        items: [
          { text: 'Release Notes', link: '/en/android/changelog' },
          { text: 'OEM Compatibility', link: '/en/android/oem-compatibility' }
        ]
      },
      {
        text: 'iOS',
        link: '/en/ios/',
        items: [
          { text: 'Overview', link: '/en/ios/' },
          { text: 'Getting Started', link: '/en/ios/getting-started' },
          { text: 'Release Notes', link: '/en/ios/changelog' }
        ]
      }
    ]
  },
  sidebarMenuLabel: 'Menu',
  langMenuLabel: 'Change language',
  outline: { label: 'On this page' },
  darkModeSwitchLabel: 'Appearance',
  returnToTopLabel: 'Return to top',
  footerGroup: [
    { title: 'About', links: [{ name: 'Moriafly', link: 'https://moriafly.com' }] },
    { title: 'Related', links: [{ name: 'SaltUI', link: 'https://github.com/Moriafly/SaltUI' }] }
  ]
} satisfies DefaultTheme.Config & Pick<TeekConfig, 'footerGroup'>
