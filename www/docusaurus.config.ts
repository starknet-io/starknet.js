import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes } from 'prism-react-renderer';

const { github: lightCodeTheme, dracula: darkCodeTheme } = themes;

const generateBaseUrl = (baseUrl = ''): string => `/${baseUrl.trim()}/`.replace(/\/+/g, '/');

const requireEnv = (name: string, fallback?: string): string => {
  const value = process.env[name]?.trim();
  if (!value) {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const generateSourceLinkTemplate = (gitRevision?: string): string =>
  `https://github.com/starknet-foundation/starknet.js/blob/${
    gitRevision || '{gitRevision}'
  }/{path}#L{line}`;

type CompatAnchorRule = {
  test: (path: string) => boolean;
  targets: {
    heading: string;
    anchors: string[];
  }[];
};

type MarkdownPreprocessorArgs = {
  fileContent: string;
  filePath: string;
};

type VersionedGuideLinkRule = {
  test: (path: string) => boolean;
  replacements: [RegExp, string][];
};

type GeneratedSidebarItem = {
  type?: string;
  label?: string;
  items?: GeneratedSidebarItem[];
  [key: string]: unknown;
};

/*
 * Frozen versioned API docs (TypeDoc 0.25 + typedoc-plugin-markdown 3 output) link to
 * enum-member anchors like `#declare` or `#skip_validate`. Those anchors were generated
 * from table rows by the old plugin; v4 keeps the same table layout but stops emitting
 * the per-row anchors, so the in-page links now 404. The new (post-upgrade) API output
 * uses proper headings per member and does not need this shim — it only patches frozen
 * versioned files. Delete this block (and `markdown.preprocessor` below) once all
 * affected versioned snapshots are pruned.
 *
 * Each entry: locate the const declaration of the named enum (the second `### Name`
 * occurrence in the file — the first is the typeof alias) and inject invisible
 * <a id="..."> anchors right after it so the old in-page links resolve.
 */
const COMPAT_ANCHOR_RULES: CompatAnchorRule[] = [
  {
    test: (path) => /\/API\/namespaces\/(?:types\.)?RPC\.RPCSPEC\d+\.API\.md$/.test(path),
    targets: [
      {
        heading: '### ETransactionType',
        anchors: ['declare', 'deploy', 'deploy_account', 'invoke'],
      },
      { heading: '### ESimulationFlag', anchors: ['skip_validate', 'skip_fee_charge'] },
      {
        heading: '### ETransactionVersion',
        anchors: ['v0', 'v1', 'v2', 'v3', 'f0', 'f1', 'f2', 'f3'],
      },
    ],
  },
  {
    test: (path) => path.endsWith('/API/namespaces/types.md'),
    targets: [
      {
        heading: '### TransactionType',
        anchors: ['declare', 'deploy', 'deploy_account', 'invoke'],
      },
      { heading: '### TransactionStatus', anchors: ['rejected', 'reverted'] },
    ],
  },
];

/*
 * Only two frozen snapshots need this: 8.6.0 and 9.2.1, whose `guides/account/` pages sit
 * one level deeper than their `API/` tree but still carry `../API/classes/` links (and, in
 * 8.6.0, a `./doc_scripts/` one). The 6.24.1 and 7.6.4 guides are flat, so the test never
 * matches them and their links are already correct. The current guides use the right depth,
 * which makes this rule a no-op on any snapshot taken from them.
 */
const VERSIONED_GUIDE_LINK_RULES: VersionedGuideLinkRule[] = [
  {
    test: (path) => /\/versioned_docs\/version-[^/]+\/guides\/account\//.test(path),
    replacements: [
      [/\]\(\.\.\/API\/classes\//g, '](../../API/classes/'],
      [/\]\(\.\/doc_scripts\/deployBraavos\.ts\)/g, '](../doc_scripts/deployBraavos.ts)'],
    ],
  },
];

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const injectMissingAnchors = (content: string, heading: string, anchors: string[]): string => {
  const missing = anchors.filter(
    (id) =>
      !content.includes(`id="${id}"`) &&
      !content.includes(`id='${id}'`) &&
      !content.includes(`{#${id}}`)
  );
  if (missing.length === 0) return content;

  let occurrence = 0;
  return content.replace(new RegExp(`${escapeRegExp(heading)}\\n`, 'g'), (match) => {
    occurrence += 1;
    // The const declaration (with the type-declaration table) is the second occurrence;
    // the first is the typeof alias that has no member rows.
    if (occurrence !== 2) return match;
    const tags = missing.map((id) => `<a id="${id}"></a>`).join('');
    return `${match}\n${tags}\n`;
  });
};

const addGeneratedApiCompatibilityAnchors = ({
  fileContent,
  filePath,
}: MarkdownPreprocessorArgs): string => {
  const path = filePath.replace(/\\/g, '/');
  const normalizedContent = VERSIONED_GUIDE_LINK_RULES.filter((rule) => rule.test(path))
    .flatMap((rule) => rule.replacements)
    .reduce((content, [search, replacement]) => content.replace(search, replacement), fileContent);

  // Belt-and-braces: only patch frozen versioned snapshots, never the freshly
  // generated docs/API tree (TypeDoc 0.28 emits proper member headings already).
  if (!path.includes('/versioned_docs/')) return normalizedContent;
  return COMPAT_ANCHOR_RULES.filter((rule) => rule.test(path))
    .flatMap((rule) => rule.targets)
    .reduce(
      (content, { heading, anchors }) => injectMissingAnchors(content, heading, anchors),
      normalizedContent
    );
};

const sidebarLabelReplacements: Record<string, string> = {
  classes: 'Classes',
  functions: 'Functions',
  interfaces: 'Interfaces',
  namespaces: 'Namespaces',
  'type-aliases': 'Type Aliases',
  variables: 'Variables',
};

const normalizeGeneratedSidebarLabels = <T extends GeneratedSidebarItem>(item: T): T => {
  if (item.type !== 'category' || !Array.isArray(item.items)) {
    return item;
  }

  return {
    ...item,
    label:
      typeof item.label === 'string'
        ? sidebarLabelReplacements[item.label] || item.label
        : item.label,
    items: item.items.map(normalizeGeneratedSidebarLabels),
  } as T;
};

const DEFAULT_DOCS_URL = 'http://localhost:3000';
const DEFAULT_DOCS_BASE_URL = '/';
const docsBaseUrl = generateBaseUrl(process.env.DOCS_BASE_URL || DEFAULT_DOCS_BASE_URL);
const migrationGuideLink = `${docsBaseUrl}docs/guides/migrate`;
// const migrationGuideLink = `${docsBaseUrl}docs/next/guides/migrate`;

/*
 * The landing page states which starknet.js release the agent skill was verified against. The
 * stamp is written by hand in SKILL.md; this only copies it at build time. Rewording the stamp
 * fails the build on purpose, rather than shipping a landing page that silently lost the version.
 */
const readSkillVersion = (): string => {
  const skillPath = join(__dirname, '../skills/starknet-js/SKILL.md');
  const match = readFileSync(skillPath, 'utf8').match(
    /Skill verified against \*\*starknet\.js ([^*\s]+)\*\*/
  );
  if (!match) {
    throw new Error(`Missing "Skill verified against **starknet.js X.Y.Z**" stamp in ${skillPath}`);
  }
  return match[1];
};
const skillVersion = readSkillVersion();

/*
 * TypeDoc options shared by the API instances below. `starknet/ledger`, `starknet/falcon` and
 * `starknet/slh-dsa` have their own instance: another entry point in the main one would move every
 * API page under `API/index/`.
 */
const typedocSharedOptions = {
  tsconfig: '../tsconfig.json',
  // Keep `docs/API/.gitkeep` (see www/.gitignore) by not wiping the output dir on build.
  cleanOutputDir: false,
  // No version in the titles: TypeDoc would take it from package.json at build time, which can be
  // out of date. The "Version: 11.x" badge of the docs shows the version.
  includeVersion: false,
  fileExtension: '.md',
  sourceLinkTemplate: generateSourceLinkTemplate(process.env.GIT_REVISION_OVERRIDE || 'develop'),
  visibilityFilters: {
    protected: false,
    private: false,
  },
  // Protected members (like `signRaw` of the signers) are for subclasses, not for the users of an
  // object: keep them out of the API docs.
  excludeProtected: true,
  sort: ['kind'],
  kindSortOrder: [
    'Reference',
    'Project',
    'Module',
    'Class',
    'Namespace',
    'Enum',
    'EnumMember',
    'Interface',
    'TypeAlias',
    'Constructor',
    'Property',
    'Variable',
    'Function',
    'Accessor',
    'Method',
    'Parameter',
    'TypeParameter',
    'TypeLiteral',
    'CallSignature',
    'ConstructorSignature',
    'IndexSignature',
    'GetSignature',
    'SetSignature',
  ],
};

const config: Config = {
  title: 'Starknet.js',
  tagline: 'JavaScript library for Starknet',
  url: requireEnv('DOCS_URL', DEFAULT_DOCS_URL),
  baseUrl: docsBaseUrl,
  markdown: {
    format: 'detect',
    preprocessor: addGeneratedApiCompatibilityAnchors,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  onBrokenLinks: 'throw',
  // Docusaurus 3 only warns about broken anchors by default.
  onBrokenAnchors: 'throw',
  favicon: 'img/favicon.ico',
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'algolia-site-verification',
        content: '0F4C4F228CB73707',
      },
    },
  ],
  organizationName: 'starknet-foundation', // Usually your GitHub org/user name.
  projectName: 'starknet.js', // Usually your repo name.
  customFields: { skillVersion },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          // `www/docs` tracks the 11.x development line, so it is the default version and
          // served at /docs/. `10.8.0` is a frozen copy of the 10.x line, which npm still
          // serves under the `latest` tag, so it carries no banner either; the older
          // snapshots are end-of-life and are flagged as unmaintained. Flag `10.8.0`
          // unmaintained in turn only once 11.x takes over the `latest` tag — until then it
          // is what `npm install starknet` gives, and the banner would say otherwise. Every
          // new snapshot needs an explicit `banner` entry here.
          lastVersion: 'current',
          versions: {
            current: { label: '11.x', banner: 'none' },
            '10.8.0': { banner: 'none' },
            '9.2.1': { banner: 'unmaintained' },
            '8.6.0': { banner: 'unmaintained' },
            '7.6.4': { banner: 'unmaintained' },
          },
          async sidebarItemsGenerator(args) {
            const sidebarItems = await args.defaultSidebarItemsGenerator(args);

            return sidebarItems.map(normalizeGeneratedSidebarLabels);
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    algolia: {
      // The application ID provided by Algolia
      appId: '86VVNRI64B',

      // Public API key: it is safe to commit it
      apiKey: '1e38429d50835ef8fcae055fba695062',

      indexName: 'starknet-js',

      // Algolia "Ask AI" conversational assistant (DocSearch v4).
      // The assistantId is a public value (configured in the Algolia dashboard,
      // LLM provider: Google Gemini). indexName/apiKey/appId are inherited from
      // the options above.
      askAi: 'f949afac-da08-4698-82a3-a22b60af6fd3',

      // Optional: see doc section below
      contextualSearch: true,

      // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      //externalUrlRegex: 'external\\.com|domain\\.com',

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      //replaceSearchResultPathname: {
      // from: '/docs/', // or as RegExp: /\/docs\//
      // to: '/',

      // Optional: Algolia search parameters
      //searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      //searchPagePath: 'search',

      //... other Algolia param
    },
    announcementBar: {
      content: `<a href="${migrationGuideLink}">Migrate to Latest Version</a>`,
      backgroundColor: 'rgb(230 231 232)',
    },
    navbar: {
      title: 'Home',
      logo: {
        alt: 'Starknet.js Logo',
        src: 'img/Starknet-JS_navbar.png',
      },
      items: [
        {
          label: 'API',
          docId: 'API/index',
          type: 'doc',
          position: 'left',
        },
        {
          label: 'Guides',
          docId: 'guides/intro',
          type: 'doc',
          position: 'left',
        },
        {
          type: 'docsVersionDropdown',
          dropdownActiveClassDisabled: true,
          position: 'left',
        },

        {
          label: 'GitHub',
          href: 'https://github.com/starknet-foundation/starknet.js',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'API',
              to: '/docs/API/',
            },
            {
              label: 'Guides',
              to: '/docs/guides/intro',
            },
            {
              label: 'Migrate to v11',
              to: migrationGuideLink,
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Discord',
              href: 'https://discord.com/channels/793094838509764618/1270119831559078061',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/starknet-foundation/starknet.js',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} StarkWare`,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
    },
  } satisfies Preset.ThemeConfig,

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Until 10.x became the default version, the current docs were served under
        // /docs/next/. Keep those links alive by redirecting every /docs/next/* page to
        // its /docs/* counterpart. Paths here are relative to `baseUrl`. Versioned
        // snapshots (/docs/9.2.1/...) never lived under /docs/next/ and are skipped.
        createRedirects(existingPath: string) {
          const match = existingPath.match(/^\/docs\/(.+)$/);
          if (!match || /^\d/.test(match[1])) return undefined;
          return [`/docs/next/${match[1]}`];
        },
      },
    ],
    [
      'docusaurus-plugin-typedoc',
      {
        ...typedocSharedOptions,
        entryPoints: ['../src/index.ts'],
        out: 'docs/API',
        name: 'Starknet.js API',
        readme: './ApiTitle.md',
      },
    ],
    [
      'docusaurus-plugin-typedoc',
      {
        ...typedocSharedOptions,
        // A second instance of a plugin needs its own id.
        id: 'ledger',
        entryPoints: ['../src/ledger/index.ts'],
        out: 'docs/API/ledger',
        name: 'starknet/ledger',
        // `ApiTitle.md` links to the pages of the main instance, so this one has no readme.
        readme: 'none',
      },
    ],
    [
      'docusaurus-plugin-typedoc',
      {
        ...typedocSharedOptions,
        id: 'falcon',
        entryPoints: ['../src/falcon/index.ts'],
        out: 'docs/API/falcon',
        name: 'starknet/falcon',
        // The index page shows the module comment of `src/falcon/index.ts`: no readme.
        readme: 'none',
      },
    ],
    [
      'docusaurus-plugin-typedoc',
      {
        ...typedocSharedOptions,
        id: 'slh-dsa',
        entryPoints: ['../src/slh-dsa/index.ts'],
        out: 'docs/API/slh-dsa',
        name: 'starknet/slh-dsa',
        // The index page shows the module comment of `src/slh-dsa/index.ts`: no readme.
        readme: 'none',
      },
    ],
  ],
};

export default config;
