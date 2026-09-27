import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

// Bundle the exact cross-platform paper contour for the standalone Pages site.
const desktopRequire = createRequire(new URL('../apps/desktop/package.json', import.meta.url))
const viteRequire = createRequire(desktopRequire.resolve('vite'))
const { build } = viteRequire('esbuild')
await build({
  stdin: {
    contents: "export { sketchPaperPath } from './common/src/sketch-runtime/index.ts'",
    resolveDir: fileURLToPath(new URL('../', import.meta.url)),
  },
  bundle: true,
  format: 'iife',
  globalName: 'StudyCommitSketch',
  target: 'es2020',
  outfile: fileURLToPath(new URL('../docs/site/sketch-runtime.js', import.meta.url)),
  banner: {
    js: '/* Generated from common/src/sketch-runtime. Run: node scripts/generate-site-sketch.mjs */\n/* eslint-disable curly -- esbuild emits unbraced control statements */',
  },
  footer: { js: 'globalThis.StudyCommitSketch = StudyCommitSketch;' },
})
