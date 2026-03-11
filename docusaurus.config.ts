import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const isProd = process.env.NODE_ENV === "production";

const config: Config = {
  title: "Python Documentation",
  tagline: "Comprehensive Python Reference & Cheatsheet",
  favicon: "img/favicon.svg",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://masterofowls.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/python-docs/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "Masterofowls", // Usually your GitHub org/user name.
  projectName: "python-docs", // Usually your repo name.
  trailingSlash: false,

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  // Stylesheets for KaTeX math and Google Fonts
  stylesheets: [
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css",
      type: "text/css",
      integrity:
        "sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV",
      crossorigin: "anonymous",
    },
    {
      href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      type: "text/css",
    },
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: false, // Disable blog
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-ideal-image",
      {
        quality: 85,
        max: 1920,
        min: 640,
        steps: 4,
        disableInDev: false,
      },
    ],
    // PWA plugin only in production to avoid dev mode issues
    ...(isProd
      ? [
          [
            "@docusaurus/plugin-pwa",
            {
              debug: false,
              offlineModeActivationStrategies: [
                "appInstalled",
                "standalone",
                "queryString",
                "mobile",
              ],
              injectManifestConfig: {
                globPatterns: ["**/*.{js,css,html,png,jpg,jpeg,svg,json}"],
              },
              pwaHead: [
                {
                  tagName: "link",
                  rel: "icon",
                  href: "/img/photo_9_2026-03-05_04-37-29.jpg",
                },
                {
                  tagName: "link",
                  rel: "manifest",
                  href: "/manifest.json",
                },
                {
                  tagName: "meta",
                  name: "theme-color",
                  content: "#10b981",
                },
                {
                  tagName: "meta",
                  name: "apple-mobile-web-app-capable",
                  content: "yes",
                },
                {
                  tagName: "meta",
                  name: "apple-mobile-web-app-status-bar-style",
                  content: "#10b981",
                },
                {
                  tagName: "link",
                  rel: "apple-touch-icon",
                  href: "/img/photo_9_2026-03-05_04-37-29.jpg",
                },
                {
                  tagName: "link",
                  rel: "mask-icon",
                  href: "/img/photo_9_2026-03-05_04-37-29.jpg",
                  color: "#10b981",
                },
                {
                  tagName: "meta",
                  name: "msapplication-TileImage",
                  content: "/img/photo_9_2026-03-05_04-37-29.jpg",
                },
                {
                  tagName: "meta",
                  name: "msapplication-TileColor",
                  content: "#10b981",
                },
              ],
            },
          ] as const,
        ]
      : []),
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/photo_9_2026-03-05_04-37-29.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: "Python Docs",
      hideOnScroll: true,
      logo: {
        alt: "Python Documentation",
        src: "img/photo_9_2026-03-05_04-37-29.jpg",
        style: { height: "32px", borderRadius: "6px" },
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Documentation",
        },
        {
          href: "https://github.com/python/cpython",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            {
              label: "Getting Started",
              to: "/docs/",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Stack Overflow",
              href: "https://stackoverflow.com/questions/tagged/python",
            },
            {
              label: "Python Discord",
              href: "https://discord.gg/python",
            },
            {
              label: "Reddit",
              href: "https://reddit.com/r/python",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Python.org",
              href: "https://python.org",
            },
            {
              label: "PyPI",
              href: "https://pypi.org",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Python Docs. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["python", "bash", "json", "yaml", "sql", "toml"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
