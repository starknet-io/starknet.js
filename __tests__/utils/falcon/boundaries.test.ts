import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

// src/falcon/ reaches the core of starknet.js only through the package name, and stays browser-safe.
// Its only relative import outside its folder is the copy of noble, shared with src/slh-dsa/.
const SRC = path.join(__dirname, '..', '..', '..', 'src');
const FALCON = path.join(SRC, 'falcon');
const NOBLE = path.join(SRC, 'thirdParty', 'noble-post-quantum');
const ALLOWED_PACKAGES = [
  '@noble/ciphers',
  '@noble/curves',
  '@noble/hashes',
  '@scure/starknet',
  'starknet',
];
const STARKNET_IMPORT = "import * as starknet from 'starknet';";

const listTsFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) return listTsFiles(p);
    return p.endsWith('.ts') ? [p] : [];
  });

/** The code without its comments: an example inside a doc comment is not an import. */
const withoutComments = (source: string): string =>
  source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

/** Every module a file loads: `import … from`, `export … from`, `import 'x'` and `import('x')`. */
const importSpecifiers = (source: string): string[] => {
  const code = withoutComments(source);
  return [
    ...code.matchAll(/^\s*(?:import|export)\s[^;]*?\sfrom\s+'([^']+)'/gm),
    ...code.matchAll(/^\s*import\s+'([^']+)'/gm),
    ...code.matchAll(/\bimport\(\s*'([^']+)'\s*\)/g),
  ].map((m) => m[1]);
};

const falconFiles = listTsFiles(FALCON);
const nobleFiles = listTsFiles(NOBLE);
const relative = (file: string): string => path.relative(SRC, file);

/**
 * The folders that a relative import of this file may reach: a file of src/falcon/ may import from
 * src/falcon/ and from the noble copy; a file of the copy, only from the copy.
 */
const allowedFolders = (file: string): string[] =>
  file.startsWith(NOBLE) ? [NOBLE] : [FALCON, NOBLE];

describe('src/falcon boundaries', () => {
  test('the import scanner sees side-effect imports and import(), not commented ones', () => {
    const source = "import 'x';\nexport const m = import('y');\n// import('z');\n";
    expect(importSpecifiers(source)).toEqual(['x', 'y']);
  });

  test('relative imports stay inside src/falcon/ or the noble copy, and packages are in the allow-list', () => {
    const violations = [...falconFiles, ...nobleFiles].flatMap((file) =>
      importSpecifiers(readFileSync(file, 'utf8')).flatMap((specifier) => {
        if (specifier.startsWith('.')) {
          const target = path.resolve(path.dirname(file), specifier);
          const inside = allowedFolders(file).some((folder) => target.startsWith(folder));
          return inside ? [] : [`${relative(file)}: import '${specifier}' leaves its folders`];
        }
        const allowed = ALLOWED_PACKAGES.some(
          (pkg) => specifier === pkg || specifier.startsWith(`${pkg}/`)
        );
        return allowed ? [] : [`${relative(file)}: package '${specifier}' is not allowed`];
      })
    );
    expect(violations).toEqual([]);
  });

  test(`starknet is imported only as a namespace: ${STARKNET_IMPORT}`, () => {
    const violations = falconFiles.flatMap((file) =>
      [...withoutComments(readFileSync(file, 'utf8')).matchAll(/^import\s[^;]*?'starknet';/gm)]
        .map((m) => m[0].replace(/\s+/g, ' '))
        .filter((statement) => statement !== STARKNET_IMPORT)
        .map((statement) => `${relative(file)}: ${statement}`)
    );
    expect(violations).toEqual([]);
  });

  test('no Node-only API and no console output in src/falcon/', () => {
    const violations = falconFiles.flatMap((file) => {
      const code = withoutComments(readFileSync(file, 'utf8'));
      return [
        ...(/\b(Buffer|process|require)\s*[.(]/.test(code)
          ? [`${relative(file)}: Node-only API`]
          : []),
        ...(/console\.(log|info|debug)/.test(code) ? [`${relative(file)}: console output`] : []),
      ];
    });
    expect(violations).toEqual([]);
  });

  test('s2morrow/ and oz/ keep no module-level cache (secret-derived values would outlive their use)', () => {
    const moduleCache = /^(?:const|let|var)\s+(\w+)\s*(?::[^=]+)?=\s*new\s+(?:Map|Set|WeakMap)\b/gm;
    const violations = falconFiles
      .filter((file) =>
        ['s2morrow', 'oz'].some((dir) => file.includes(`${path.sep}${dir}${path.sep}`))
      )
      .flatMap((file) =>
        [...readFileSync(file, 'utf8').matchAll(moduleCache)].map(
          (m) => `${relative(file)}: module-level cache '${m[1]}'`
        )
      );
    expect(violations).toEqual([]);
  });
});
