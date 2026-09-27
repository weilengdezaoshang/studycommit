/** 两端共用的抽屉钢笔线稿；只绘制装饰，文字和点击区域由平台渲染。 */
export type DrawerArt =
  | 'title'
  | 'selection'
  | 'underline'
  | 'divider'
  | 'ring'
  | 'book'
  | 'search'
  | 'inbox'
  | 'bulb'
  | 'topic'
type InkColors = { ink: string; accent: string; paper: string; lineStrong: string }

export function drawerArtSvg(kind: DrawerArt, colors: InkColors, strokeWidth: number): string {
  const { ink, accent, paper, lineStrong } = colors
  const paths: Record<DrawerArt, { width: number; height: number; body: string }> = {
    title: {
      width: 124,
      height: 44,
      body: `
      <path d="M5 5 Q49 1 117 5 L120 31 L28 34 L18 41 L19 33 L4 31 Z" fill="${paper}"/>
      <path d="M5 5 Q49 1 117 5 L120 31 L28 34 L18 41 L19 33 L4 31 Z M9 2 Q69 0 112 3 M121 10 L122 29"/>
      <path d="M29 29 Q66 26 107 28" stroke="${accent}" stroke-width="4"/>
    `,
    },
    selection: {
      width: 156,
      height: 44,
      body: `
      <path d="M5 6 L151 3 L153 36 L8 41 Z" fill="${lineStrong}" stroke="none"/>
      <path d="M3 3 Q69 6 148 2 L150 35 Q79 40 4 36 Z" fill="${accent}"/>
      <path d="M7 1 Q75 4 144 1 M2 9 L1 32 M130 7 L125 13 M138 6 L130 16 M144 9 L134 21 M145 17 L138 26 M147 26 L140 33" stroke-width="1"/>
    `,
    },
    underline: {
      width: 90,
      height: 12,
      body: `
      <path d="M3 6 Q41 1 86 6" stroke="${accent}" stroke-width="7"/>
      <path d="M2 6 Q41 3 88 5 M7 10 Q48 6 79 9" stroke-width="1.2"/>
    `,
    },
    divider: {
      width: 300,
      height: 12,
      body: `
      <path d="M2 5 Q70 2 149 5 T297 4 M5 9 Q88 6 168 8 T290 7" stroke="${lineStrong}" stroke-width="1"/>
      <path d="M277 2 L272 10 M283 2 L278 10 M289 2 L284 10" stroke-width="1"/>
    `,
    },
    ring: {
      width: 42,
      height: 28,
      body: `
      <path d="M36 6 C48 21 21 29 8 22 C-8 12 10 0 27 3 C37 3 40 10 36 17" fill="${accent}"/>
      <path d="M32 2 C6 -2 -7 20 13 25 C32 30 46 16 37 6" stroke-width="1"/>
    `,
    },
    book: {
      width: 24,
      height: 24,
      body: `
      <path d="M4 3 L10 4 L12 6 L15 3 L22 2 L21 19 L15 20 L12 22 L8 20 L3 20 Z" fill="${paper}"/>
      <path d="M12 6 L12 21 M6 7 L9 8 M6 11 L9 12 M16 7 L19 6 M16 11 L19 10 M2 5 L1 21 L8 22"/>
    `,
    },
    search: {
      width: 24,
      height: 24,
      body: `
      <path d="M16 4 C7 -2 -1 9 5 15 C11 22 23 11 16 4 Z M15 16 L21 22 L23 20 L17 14 M6 10 Q5 5 11 5"/>
    `,
    },
    inbox: {
      width: 24,
      height: 24,
      body: `
      <path d="M5 10 L7 3 L18 4 L19 11 M9 7 L15 7 M3 11 L8 11 L10 15 L15 15 L17 11 L22 10 L21 21 L3 22 Z" fill="${paper}"/>
      <path d="M6 19 L18 18 M1 13 L1 20"/>
    `,
    },
    bulb: {
      width: 24,
      height: 24,
      body: `
      <path d="M8 16 C-1 8 6 3 12 4 C20 3 23 11 16 16 L15 20 L9 20 Z" fill="${accent}"/>
      <path d="M10 23 L14 22 M12 17 L10 10 L14 12 L15 9 M2 3 L4 5 M12 1 L12 2 M21 3 L19 5 M1 12 L3 12 M21 12 L23 11"/>
    `,
    },
    topic: {
      width: 24,
      height: 24,
      body: `
      <path d="M2 7 L3 3 L10 4 L12 7 L22 6 L21 20 L3 21 Z" fill="${accent}"/>
      <path d="M3 10 L23 9 L20 21 L3 21 Z" fill="${paper}"/>
      <path d="M6 17 L14 16 M6 19 L10 18 M1 9 L1 19"/>
    `,
    },
  }
  const art = paths[kind]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${art.width}" height="${art.height}" viewBox="0 0 ${art.width} ${art.height}" preserveAspectRatio="none"><g fill="none" stroke="${ink}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${art.body}</g></svg>`
}
