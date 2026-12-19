import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];
const warnings = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

function warn(cond, msg) {
  if (!cond) warnings.push(msg);
}

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function walkFiles(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (!exts || exts.some((e) => entry.name.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Check required files exist
const requiredFiles = [
  'package.json',
  'vite.config.ts',
  'tsconfig.json',
  'index.html',
  '.github/workflows/deploy.yml',
  'THIRD_PARTY_NOTICES.md',
  'README.md',
  'src/data/index.ts',
  'src/components/ui/Layout.tsx',
  'src/components/legal/LegalContent.tsx',
  'src/pages/LegalPage.tsx',
];
for (const f of requiredFiles) {
  check(fs.existsSync(path.join(ROOT, f)), `Missing required file: ${f}`);
}

// 2. License audit in node_modules
const copyleftPattern = /(^|[^A-Za-z])(GPL|AGPL|LGPL|SSPL)([^A-Za-z]|$)/i;
const licenseCounts = {};
const nonMit = [];
const keyPkgs = new Set([
  'react',
  'react-dom',
  'react-router-dom',
  'lucide-react',
  'vite',
  '@vitejs/plugin-react',
  'typescript',
  '@types/react',
  '@types/react-dom',
]);
const keyPkgList = [];

function scanNodeModules(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('@')) {
      scanNodeModules(path.join(dir, entry.name));
      continue;
    }
    const pkgPath = path.join(dir, entry.name, 'package.json');
    if (!fs.existsSync(pkgPath)) continue;
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    const lic = String(pkg.license ?? JSON.stringify(pkg.licenses ?? 'UNKNOWN'));
    licenseCounts[lic] = (licenseCounts[lic] ?? 0) + 1;
    check(!copyleftPattern.test(lic), `Disallowed copyleft license found: ${pkg.name}@${pkg.version} (${lic})`);
    if (keyPkgs.has(pkg.name)) {
      keyPkgList.push(`${pkg.name}@${pkg.version} => ${lic}`);
    }
    if (lic !== 'MIT') {
      nonMit.push(`${pkg.name}@${pkg.version} => ${lic}`);
    }
  }
}
scanNodeModules(path.join(ROOT, 'node_modules'));

// 3. Static checks for external images & trademark disclaimers
const sourceFiles = [path.join(ROOT, 'index.html'), ...walkFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css'])];
for (const file of sourceFiles) {
  const txt = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);
  check(!/<img[^>]+src=["']https?:/i.test(txt), `External <img> hotlink found in ${rel}`);
  check(!/dangerouslySetInnerHTML/.test(txt), `dangerouslySetInnerHTML found in ${rel}`);
}

const layoutText = readText('src/components/ui/Layout.tsx');
check(layoutText.includes('Liferay, Inc.'), 'Footer missing Liferay, Inc. trademark notice');
check(layoutText.includes('非公式'), 'Footer missing unofficial教材 disclaimer');

const legalText = readText('src/components/legal/LegalContent.tsx');
check(legalText.includes('Liferay, Inc.'), 'LegalContent missing Liferay, Inc. trademark notice');
check(legalText.includes('非公式'), 'LegalContent missing unofficial disclaimer');

// 4. Vite relative base & dist output check
const viteConfig = readText('vite.config.ts');
check(viteConfig.includes("base: './'"), "vite.config.ts should configure base: './' for GitHub Pages");

const distHtmlPath = path.join(ROOT, 'dist', 'index.html');
if (fs.existsSync(distHtmlPath)) {
  const distHtml = fs.readFileSync(distHtmlPath, 'utf8');
  check(/\.\/assets\//.test(distHtml), 'dist/index.html should reference ./assets/ relative paths');
} else {
  warn(false, 'dist/index.html not found (run npm run build first)');
}

// 5. Inspect curriculum content via TypeScript compilation or regex sanity
// Load compiled bundle via esbuild/vite is not needed; use TypeScript API to transpile data checks cleanly.
const tsMod = await import('typescript');
const ts = tsMod.default ?? tsMod;

function loadTsModuleTree(entryRel) {
  const cache = new Map();
  const absEntry = path.resolve(ROOT, entryRel);

  function resolveFile(fromFile, specifier) {
    if (!specifier.startsWith('.')) return null;
    const base = path.resolve(path.dirname(fromFile), specifier);
    const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')];
    for (const c of candidates) {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
    }
    throw new Error(`Cannot resolve ${specifier} from ${fromFile}`);
  }

  function exec(filePath) {
    if (cache.has(filePath)) return cache.get(filePath).exports;
    const source = fs.readFileSync(filePath, 'utf8');
    const transpiled = ts.transpileModule(source, {
      fileName: filePath,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    }).outputText;

    const mod = { exports: {} };
    cache.set(filePath, mod);

    const localRequire = (specifier) => {
      const target = resolveFile(filePath, specifier);
      if (!target) return {};
      return exec(target);
    };

    const fn = new Function('require', 'module', 'exports', transpiled);
    fn(localRequire, mod, mod.exports);
    return mod.exports;
  }

  return exec(absEntry);
}

const data = loadTsModuleTree('src/data/index.ts');
const programs = data.PROGRAMS ?? [];
const defaultProgramId = data.DEFAULT_PROGRAM_ID;
const modules = data.MODULES ?? [];
const slides = data.ALL_SLIDES ?? [];
const questions = data.ALL_QUESTIONS ?? [];
const apiRefs = data.API_REFERENCE ?? [];

check(modules.length === 12, `Expected 12 modules, got ${modules.length}`);
const moduleIds = new Set(modules.map((m) => m.id));
for (let i = 1; i <= 8; i++) {
  check(moduleIds.has(`m${i}`), `Missing module id m${i}`);
}
for (let i = 1; i <= 4; i++) {
  check(moduleIds.has(`u${i}`), `Missing module id u${i}`);
}

check(programs.length >= 3, `Expected >= 3 programs, got ${programs.length}`);
const programIds = new Set();
for (const p of programs) {
  check(!programIds.has(p.id), `Duplicate program id: ${p.id}`);
  programIds.add(p.id);
  check(Array.isArray(p.moduleIds) && p.moduleIds.length >= 3, `Program ${p.id} has too few modules`);
  for (const mid of p.moduleIds ?? []) {
    check(moduleIds.has(mid), `Program ${p.id} references unknown module ${mid}`);
  }
}
check(programIds.has(defaultProgramId), `DEFAULT_PROGRAM_ID ${defaultProgramId} not found in PROGRAMS`);

check(slides.length >= 60, `Expected >= 60 slides, got ${slides.length}`);
const slideIds = new Set();
let annotatedCount = 0;
for (const s of slides) {
  check(!slideIds.has(s.id), `Duplicate slide id: ${s.id}`);
  slideIds.add(s.id);
  check(moduleIds.has(s.moduleId), `Slide ${s.id} references unknown module ${s.moduleId}`);
  check(Boolean(s.diagramType), `Slide ${s.id} missing diagramType`);
  check(Array.isArray(s.dialogues) && s.dialogues.length >= 1, `Slide ${s.id} missing dialogues`);
  if (s.diagramType === 'annotated-jsp') {
    annotatedCount++;
    check(Array.isArray(s.annotatedJspLines) && s.annotatedJspLines.length >= 5, `Annotated slide ${s.id} has too few lines`);
  }
}
check(annotatedCount >= 4, `Expected >= 4 annotated-jsp slides, got ${annotatedCount}`);

// API references
check(apiRefs.length >= 35, `Expected >= 35 API reference entries, got ${apiRefs.length}`);
const apiRefIds = new Set();
for (const r of apiRefs) {
  check(!apiRefIds.has(r.id), `Duplicate API ref id: ${r.id}`);
  apiRefIds.add(r.id);
  for (const mid of r.relatedModuleIds ?? []) {
    check(moduleIds.has(mid), `API ref ${r.id} references unknown module ${mid}`);
  }
}

// Verify annotated-jsp apiRefId cross-references
for (const s of slides) {
  for (const line of s.annotatedJspLines ?? []) {
    if (line.apiRefId) {
      check(apiRefIds.has(line.apiRefId), `Slide ${s.id} line ${line.lineNo} references unknown apiRefId: ${line.apiRefId}`);
    }
  }
}

// Questions
check(questions.length >= 120, `Expected >= 120 questions, got ${questions.length}`);
const qIds = new Set();
const byModule = {};
const byType = { choice: 0, ordering: 0, inclusion: 0 };

for (const q of questions) {
  check(!qIds.has(q.id), `Duplicate question id: ${q.id}`);
  qIds.add(q.id);
  check(moduleIds.has(q.moduleId), `Question ${q.id} references unknown module ${q.moduleId}`);
  byModule[q.moduleId] = byModule[q.moduleId] ?? { choice: 0, ordering: 0, inclusion: 0, total: 0 };
  byModule[q.moduleId].total++;
  byModule[q.moduleId][q.type]++;
  byType[q.type]++;

  check(
    Boolean(q.guideFeedback?.pathosOnWrong && q.guideFeedback?.logosLogic && q.guideFeedback?.ethosInsight),
    `Question ${q.id} missing complete guideFeedback`
  );

  for (const refId of q.relatedRefIds ?? []) {
    check(apiRefIds.has(refId), `Question ${q.id} references unknown relatedRefId: ${refId}`);
  }

  if (q.type === 'choice') {
    const optIds = new Set((q.options ?? []).map((o) => o.id));
    check(optIds.has(q.correctOptionId), `Choice question ${q.id} correctOptionId ${q.correctOptionId} not in options`);
  } else if (q.type === 'ordering') {
    const itemIds = new Set((q.items ?? []).map((i) => i.id));
    check(itemIds.size === q.correctOrder.length, `Ordering question ${q.id} correctOrder length mismatch`);
    for (const cid of q.correctOrder) {
      check(itemIds.has(cid), `Ordering question ${q.id} correctOrder id ${cid} missing from items`);
    }
  } else if (q.type === 'inclusion') {
    const containerIds = new Set((q.containers ?? []).map((c) => c.id));
    check(containerIds.size >= 2, `Inclusion question ${q.id} should have >= 2 containers`);
    check((q.tokens ?? []).length >= 2, `Inclusion question ${q.id} should have >= 2 tokens`);
    for (const t of q.tokens ?? []) {
      check(containerIds.has(t.targetContainerId), `Inclusion question ${q.id} token ${t.id} has invalid targetContainerId ${t.targetContainerId}`);
    }
  } else {
    check(false, `Question ${q.id} has unknown type: ${q.type}`);
  }
}

for (const m of modules) {
  const stats = byModule[m.id] ?? { choice: 0, ordering: 0, inclusion: 0, total: 0 };
  check(stats.total >= 10, `Module ${m.id} has only ${stats.total} questions (expected >= 10)`);
  check(stats.choice >= 1 && stats.ordering >= 1 && stats.inclusion >= 1, `Module ${m.id} missing one of the 3 question types`);
}

console.log('=== JSP Craft Lab Verification Summary ===');
console.log(`Programs: ${programs.length} (default: ${defaultProgramId})`);
console.log(`Modules: ${modules.length}`);
console.log(`Slides: ${slides.length} (annotated-jsp: ${annotatedCount})`);
console.log(`Questions: ${questions.length} (choice: ${byType.choice}, ordering: ${byType.ordering}, inclusion: ${byType.inclusion})`);
console.log('Questions per module:', JSON.stringify(byModule));
console.log(`API Reference entries: ${apiRefs.length}`);
console.log('License distribution:', JSON.stringify(licenseCounts));
console.log('Key packages:', keyPkgList.sort().join(', '));
console.log('Non-MIT packages:', nonMit.sort().join(', '));

if (warnings.length > 0) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\nFAILED with errors:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('\nALL CHECKS PASSED.');
