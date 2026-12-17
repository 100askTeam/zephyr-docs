// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Zephyr 教程',
  tagline: '从官方工作区到板级适配与板载外设验证',
  favicon: 'img/favicon.ico',
  url: 'https://zephyr.100ask.org',
  baseUrl: '/',
  organizationName: '100askTeam',
  projectName: 'zephyr-docs',
  onBrokenLinks: 'throw',
  future: {v4: true},
  i18n: {defaultLocale: 'zh-Hans', locales: ['zh-Hans']},
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'color-scheme',
        content: 'light dark',
      },
    },
  ],
  presets: [[
    'classic',
    /** @type {import('@docusaurus/preset-classic').Options} */
    ({
      docs: {sidebarPath: './sidebars.js', routeBasePath: 'docs'},
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }),
  ]],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {autoCollapseCategories: false, hideable: true}},
      navbar: {
        title: '东山Π',
        logo: {alt: '百问网 · 东山Π', src: 'img/logo.svg', href: '/docs/'},
        items: [
          {type: 'docSidebar', sidebarId: 'tutorialSidebar', label: 'HPM6E70 Zephyr 教程', position: 'left'},
          {type: 'docSidebar', sidebarId: 'ra6m5Sidebar', label: 'RA6M5 Zephyr 快速入门', position: 'left'},
          {type: 'docSidebar', sidebarId: 'yuzukiNekoSidebar', label: 'YuzukiNeko Zephyr 教程', position: 'left'},
          {href: 'https://video.100ask.net/p/t_pc/course_pc_detail/big_column/p_6b20fc14e4b0694c5c28d314', label: '配套视频教程', position: 'right'},
          {href: 'https://github.com/100askTeam/zephyr-docs', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {style: 'dark', copyright: `Copyright © ${new Date().getFullYear()} 百问网`},
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
  markdown: {
    mermaid: true,
    mdx1Compat: {comments: true, admonitions: true, headingIds: true},
    hooks: {onBrokenMarkdownImages: 'throw'},
  },
  themes: ['@docusaurus/theme-mermaid'],
  plugins: [[
    '@easyops-cn/docusaurus-search-local',
    {
      hashed: true,
      language: ['en', 'zh'],
      indexBlog: false,
      ignoreCssSelectors: ['pre', '.theme-code-block'],
    },
  ]],
};

export default config;
