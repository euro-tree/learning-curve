// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {themes as prismThemes} from 'prism-react-renderer';

// ---- Site details to customize (update these for your GitHub account) ----
const githubUsername = 'YOUR-GITHUB-USERNAME';
const repoName = 'learning-curve';
// --------------------------------------------------------------------------

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const coursesDir = path.join(__dirname, 'courses');

/**
 * Automatically discover every course folder inside `courses/` that contains
 * a `course.json` file. Adding a new course folder automatically creates its
 * docs instance, sidebar, homepage card, navbar link, and search index.
 */
function loadCourses() {
  if (!fs.existsSync(coursesDir)) {
    return [];
  }

  return fs
    .readdirSync(coursesDir, {withFileTypes: true})
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const slug = entry.name;
      const metaPath = path.join(coursesDir, slug, 'course.json');
      if (!fs.existsSync(metaPath)) {
        return null;
      }
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      return {
        slug,
        title: meta.title ?? slug,
        description: meta.description ?? '',
        level: meta.level ?? '',
        order: typeof meta.order === 'number' ? meta.order : 999,
      };
    })
    .filter((course) => course !== null)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

const courses = loadCourses();

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Learning Curve',
  tagline:
    'Lessons written to refresh my memory, learn new things, and teach others.',
  favicon: 'img/logo.svg',

  // Improve compatibility with the upcoming Docusaurus v4
  future: {
    v4: true,
  },

  // Production URL and base path for GitHub Pages
  url: `https://${githubUsername}.github.io`,
  baseUrl: `/${repoName}/`,
  trailingSlash: false,

  // GitHub Pages metadata
  organizationName: githubUsername,
  projectName: repoName,

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // Site language
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Readable geometric display + body + monospace fonts (with system fallbacks)
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@500;600;700&display=swap',
      rel: 'stylesheet',
    },
  ],

  // Expose discovered courses to the homepage component
  customFields: {
    courses,
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // Disabled because each course uses its own docs plugin instance below.
        docs: false,
        // Blog renamed to "Discoveries" for short notes on new things you learn.
        blog: {
          path: 'discoveries',
          routeBasePath: 'discoveries',
          blogTitle: 'Discoveries',
          blogDescription: 'Short posts on new things I learn.',
          blogSidebarTitle: 'Recent discoveries',
          blogSidebarCount: 'ALL',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: 'Discoveries',
            description: 'Short posts on new things I learn.',
          },
          editUrl: `https://github.com/${githubUsername}/${repoName}/tree/main/`,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  // One independent docs plugin instance per course folder, each with an automatic sidebar.
  plugins: courses.map((course) => [
    '@docusaurus/plugin-content-docs',
    {
      id: course.slug,
      path: `courses/${course.slug}`,
      routeBasePath: `courses/${course.slug}`,
      sidebarPath: './sidebars.js',
      editUrl: `https://github.com/${githubUsername}/${repoName}/tree/main/`,
    },
  ]),

  // Offline-capable local search (indexes all courses and Discoveries at build time)
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['en'],
        indexDocs: courses.length > 0,
        indexBlog: true,
        indexPages: false,
        docsDir: courses.map((course) => `courses/${course.slug}`),
        docsRouteBasePath: courses.map((course) => `courses/${course.slug}`),
        blogDir: 'discoveries',
        blogRouteBasePath: 'discoveries',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        ...(courses.length > 0
          ? {docsPluginIdForPreferredVersion: courses[0].slug}
          : {}),
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Learning Curve',
        logo: {
          alt: 'Learning Curve logo',
          src: 'img/logo.svg',
        },
        items: [
          ...(courses.length > 0
            ? [
                {
                  type: 'dropdown',
                  label: 'Courses',
                  position: 'left',
                  items: courses.map((course) => ({
                    label: course.title,
                    to: `/courses/${course.slug}`,
                  })),
                },
              ]
            : []),
          {to: '/discoveries', label: 'Discoveries', position: 'left'},
          {
            href: `https://github.com/${githubUsername}/${repoName}`,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Courses',
            items: courses.map((course) => ({
              label: course.title,
              to: `/courses/${course.slug}`,
            })),
          },
          {
            title: 'More',
            items: [
              {
                label: 'Discoveries',
                to: '/discoveries',
              },
              {
                label: 'GitHub',
                href: `https://github.com/${githubUsername}/${repoName}`,
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Learning Curve. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
