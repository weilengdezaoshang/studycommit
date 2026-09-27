/* Generated from common/src/sketch-runtime. Run: node scripts/generate-site-sketch.mjs */
/* eslint-disable curly -- esbuild emits unbraced control statements */
var StudyCommitSketch = (() => {
  var __defProp = Object.defineProperty
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor
  var __getOwnPropNames = Object.getOwnPropertyNames
  var __hasOwnProp = Object.prototype.hasOwnProperty
  var __export = (target, all) => {
    for (var name in all) __defProp(target, name, { get: all[name], enumerable: true })
  }
  var __copyProps = (to, from, except, desc) => {
    if ((from && typeof from === 'object') || typeof from === 'function') {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, {
            get: () => from[key],
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable,
          })
    }
    return to
  }
  var __toCommonJS = (mod) => __copyProps(__defProp({}, '__esModule', { value: true }), mod)

  // <stdin>
  var stdin_exports = {}
  __export(stdin_exports, {
    sketchPaperPath: () => sketchPaperPath,
  })

  // common/src/sketch-runtime/index.ts
  function sketchPaperPath(width, height, bubble = false) {
    const w = Math.max(0, width - 5)
    const h = Math.max(0, height - 6)
    return `M 7 5 L ${w * 0.18} 3 L ${w * 0.3} 5 L ${w * 0.46} 2 L ${w * 0.56} 5 L ${w * 0.78} 3 L ${w - 7} 2 L ${w - 2} 12 L ${w - 4} ${h * 0.5} L ${w} ${h * 0.76} L ${w - 3} ${h - 5} L ${w * 0.82} ${h - 3} ${bubble ? `L ${w * 0.88} ${h + 12} L ${w * 0.72} ${h - 2}` : ''} L ${w * 0.61} ${h} L ${w * 0.4} ${h - 2} L ${w * 0.2} ${h + 1} L 3 ${h - 3} L 5 ${h * 0.48} L 2 ${h * 0.25} Z`
  }
  return __toCommonJS(stdin_exports)
})()
globalThis.StudyCommitSketch = StudyCommitSketch
