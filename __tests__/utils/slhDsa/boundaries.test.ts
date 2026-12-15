import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

// src/slh-dsa/ reaches the core of starknet.js only through the package name, and stays
// browser-safe. Its only relative import outside its folder is the copy of noble, shared with
// src/falcon/ (whose own boundaries test also checks the imports of the copy).
const SRC = path.join(__dirname, '..', '..', '..', 'src');
const SLH_DSA = path.join(SRC, 'slh-dsa');
const NOBLE = path.join(SRC, 'thirdParty', 'noble-post-quantum');
const ALLOWED_PACKAGES = ['@noble/hashes', 'starknet'];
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

const slhDsaFiles = listTsFiles(SLH_DSA);
const relative = (file: string): string => path.relative(SRC, file);

describe('src/slh-dsa boundaries', () => {
  test('relative imports stay inside src/slh-dsa/ or the noble copy, and packages are in the allow-list', () => {
    const violations = slhDsaFiles.flatMap((file) =>
      importSpecifiers(readFileSync(file, 'utf8')).flatMap((specifier) => {
        if (specifier.startsWith('.')) {
          const target = path.resolve(path.dirname(file), specifier);
          const inside = target.startsWith(SLH_DSA) || target.startsWith(NOBLE);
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
    const violations = slhDsaFiles.flatMap((file) =>
      [...withoutComments(readFileSync(file, 'utf8')).matchAll(/^import\s[^;]*?'starknet';/gm)]
        .map((m) => m[0].replace(/\s+/g, ' '))
        .filter((statement) => statement !== STARKNET_IMPORT)
        .map((statement) => `${relative(file)}: ${statement}`)
    );
    expect(violations).toEqual([]);
  });

  test('no Node-only API and no console output in src/slh-dsa/', () => {
    const violations = slhDsaFiles.flatMap((file) => {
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

  test('no import of another entry point: starknet/falcon imports starknet/slh-dsa, so the reverse would make a loop', () => {
    const violations = slhDsaFiles.flatMap((file) =>
      importSpecifiers(readFileSync(file, 'utf8'))
        .filter((specifier) => specifier.startsWith('starknet/'))
        .map((specifier) => `${relative(file)}: import '${specifier}'`)
    );
    expect(violations).toEqual([]);
  });
});
