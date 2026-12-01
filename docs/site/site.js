/* global document, ResizeObserver, StudyCommitSketch, window */
/* Standalone, progressively enhanced product demos. No account data is used. */
const menu = document.querySelector('.mobile-menu')
const menuSummary = menu?.querySelector('summary')
menu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu.open = false
  }
})
document.addEventListener('click', (event) => {
  if (menu?.open && !menu.contains(event.target)) {
    menu.open = false
  }
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false
    menuSummary?.focus()
  }
})

const tabList = document.querySelector('[data-tabs]')
const tabs = Array.from(document.querySelectorAll('[data-panel]'))
const panels = Array.from(document.querySelectorAll('[data-product-panel]'))
function selectPanel(tab, focus = false) {
  tabs.forEach((item) => {
    const selected = item === tab
    item.setAttribute('aria-selected', String(selected))
    item.tabIndex = selected ? 0 : -1
  })
  panels.forEach((panel) => {
    panel.hidden = panel.dataset.productPanel !== tab.dataset.panel
  })
  if (focus) {
    tab.focus()
  }
}
if (tabList && tabs.length && panels.length) {
  tabList.setAttribute('role', 'tablist')
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-controls', `panel-${tab.dataset.panel}`)
    tab.addEventListener('click', () => selectPanel(tab))
    tab.addEventListener('keydown', (event) => {
      let target = index
      if (event.key === 'ArrowRight') {
        target = (index + 1) % tabs.length
      } else if (event.key === 'ArrowLeft') {
        target = (index - 1 + tabs.length) % tabs.length
      } else if (event.key === 'Home') {
        target = 0
      } else if (event.key === 'End') {
        target = tabs.length - 1
      } else {
        return
      }
      event.preventDefault()
      selectPanel(tabs[target], true)
    })
  })
  panels.forEach((panel) => {
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', `tab-${panel.dataset.productPanel}`)
    panel.tabIndex = 0
  })
  const initialTab = window.matchMedia('(max-width: 760px)').matches
    ? (tabs.find((tab) => tab.dataset.panel === 'mobile') ?? tabs[0])
    : tabs[0]
  selectPanel(initialTab)
  tabList.hidden = false
  document.querySelector('.product-section').classList.add('tabs-ready')
}

const artworks = {
  spring: {
    src: './assets/puzzles/spring-rabbit.jpg',
    title: '春日来信',
    number: '001',
    alt: '水彩画《春日来信》：兔子带着信，走过开满鲜花的春日小路',
  },
  seaside: {
    src: './assets/puzzles/seaside-cat.jpg',
    title: '海边慢读',
    number: '002',
    alt: '彩铅画《海边慢读》：小猫坐在海边读书，远处是蓝色的大海',
  },
}
const puzzleGrid = document.querySelector('.puzzle-grid')
const pieces = Array.from(puzzleGrid?.children ?? [])
const revealButton = document.querySelector('#reveal-piece')
const progress = document.querySelector('#puzzle-progress')
const artworkButtons = Array.from(document.querySelectorAll('[data-artwork]'))
// Reveal an irregular patchwork, keeping the final scene a little surprising.
const revealOrder = [0, 2, 4, 5, 8, 10, 6, 9, 1, 7, 3, 11]
let revealedCount = 6
function renderPuzzle() {
  const revealed = new Set(revealOrder.slice(0, revealedCount))
  pieces.forEach((piece, index) => piece.classList.toggle('revealed', revealed.has(index)))
  const complete = revealedCount === pieces.length
  progress.textContent = complete
    ? '12 / 12 块 · 已收集完整'
    : `${revealedCount} / 12 块 · 风景正在出现`
  revealButton.disabled = complete
  revealButton.firstChild.textContent = complete ? '这一幅，拼好啦 ' : '看看下一块 '
}
if (puzzleGrid && pieces.length === 12 && revealButton && progress) {
  puzzleGrid.hidden = false
  document.querySelector('[data-puzzle-picker]').hidden = false
  document.querySelector('.puzzle-controls').hidden = false
  renderPuzzle()
  revealButton.addEventListener('click', () => {
    revealedCount = Math.min(pieces.length, revealedCount + 1)
    renderPuzzle()
  })
  document.querySelector('#reset-puzzle').addEventListener('click', () => {
    revealedCount = 6
    renderPuzzle()
  })
  artworkButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const artwork = artworks[button.dataset.artwork]
      if (!artwork) {
        return
      }
      const image = document.querySelector('#puzzle-art')
      image.src = artwork.src
      image.alt = artwork.alt
      document.querySelector('#artwork-title').textContent = artwork.title
      document.querySelector('.artwork-number').textContent = `画册 / ${artwork.number}`
      artworkButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
      revealedCount = 6
      renderPuzzle()
    })
  })
}

const copyButton = document.querySelector('#copy-command')
const copyStatus = document.querySelector('#copy-status')
if (copyButton && navigator.clipboard?.writeText) {
  copyButton.hidden = false
  copyButton.addEventListener('click', async () => {
    copyButton.disabled = true
    try {
      await navigator.clipboard.writeText(
        document.querySelector('#start-command').textContent.trim(),
      )
      copyStatus.textContent = '命令已复制，记得先进入项目目录。'
    } catch {
      copyStatus.textContent = '未能自动复制，请直接选中上方命令复制。'
    } finally {
      copyButton.disabled = false
    }
  })
}

// The website uses the applications' shared paper contour, measured at its real size.
if (typeof StudyCommitSketch !== 'undefined' && typeof ResizeObserver !== 'undefined') {
  const namespace = 'http://www.w3.org/2000/svg'
  document.querySelectorAll('[data-sketch]').forEach((element) => {
    const svg = document.createElementNS(namespace, 'svg')
    svg.setAttribute('aria-hidden', 'true')
    svg.classList.add('sketch-contour')
    const shadow = document.createElementNS(namespace, 'path')
    const face = document.createElementNS(namespace, 'path')
    shadow.classList.add('sketch-shadow')
    shadow.setAttribute('transform', 'translate(3,4)')
    face.classList.add('sketch-face')
    svg.append(shadow, face)
    element.prepend(svg)
    const draw = () => {
      const { width, height } = element.getBoundingClientRect()
      if (!width || !height) {
        return
      }
      const path = StudyCommitSketch.sketchPaperPath(
        width - 5,
        height - 2,
        element.dataset.sketch === 'bubble',
      )
      svg.setAttribute('viewBox', `0 0 ${width} ${height + 14}`)
      shadow.setAttribute('d', path)
      face.setAttribute('d', path)
      element.classList.add('sketch-ready')
    }
    new ResizeObserver(draw).observe(element)
    draw()
  })
}

// 版本说明、历史列表和移动端换行都可能改变同源下载便签的高度。
const downloadFrame = document.querySelector('#apk-download')
function fitDownloadFrame() {
  const content = downloadFrame?.contentDocument?.querySelector('main')
  if (!content) return
  const fit = () => {
    downloadFrame.style.height = Math.ceil(content.getBoundingClientRect().height) + 'px'
  }
  fit()
  new ResizeObserver(fit).observe(content)
}
downloadFrame?.addEventListener('load', fitDownloadFrame)
fitDownloadFrame()
