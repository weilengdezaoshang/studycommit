export { drawerArtSvg, type DrawerArt } from './drawer-art'

/** 跨端共用纸片轮廓，仅返回 SVG 路径，不依赖 DOM 或原生视图。 */
export function sketchPaperPath(width: number, height: number, bubble = false): string {
  const w = Math.max(0, width - 5)
  const h = Math.max(0, height - 6)
  return `M 7 5 L ${w * 0.18} 3 L ${w * 0.3} 5 L ${w * 0.46} 2 L ${w * 0.56} 5 L ${w * 0.78} 3 L ${w - 7} 2 L ${w - 2} 12 L ${w - 4} ${h * 0.5} L ${w} ${h * 0.76} L ${w - 3} ${h - 5} L ${w * 0.82} ${h - 3} ${bubble ? `L ${w * 0.88} ${h + 12} L ${w * 0.72} ${h - 2}` : ''} L ${w * 0.61} ${h} L ${w * 0.4} ${h - 2} L ${w * 0.2} ${h + 1} L 3 ${h - 3} L 5 ${h * 0.48} L 2 ${h * 0.25} Z`
}

/** 微信 SVG 图片与 React Native 使用同一条轮廓；装饰不包含业务文字。 */
export function sketchPaperSvg(
  width: number,
  height: number,
  options: { fill: string; ink: string; shadow: string; strokeWidth: number; bubble?: boolean },
): string {
  const path = sketchPaperPath(width, height, options.bubble)
  const color = (value: string) => (/^#[0-9a-f]{3,8}$/i.test(value) ? value : '#303d50')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width + 6}" height="${height + 18}" viewBox="0 0 ${width + 6} ${height + 18}"><path d="${path}" fill="${color(options.shadow)}" transform="translate(3,4)"/><path d="${path}" fill="${color(options.fill)}" stroke="${color(options.ink)}" stroke-width="${options.strokeWidth}" stroke-linejoin="round"/></svg>`
}
