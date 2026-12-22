'use client'

import { useEffect, useRef } from 'react'
import { type Line, mergeLines, underline } from './marker'

const SVG = 'http://www.w3.org/2000/svg'
const MOST = 80

/** The boxes around the selected words themselves, not around the elements holding them. */
function textBoxes(range: Range): Line[] {
  const root = range.commonAncestorContainer
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const boxes: Line[] = []
  let node = root.nodeType === Node.TEXT_NODE ? root : walker.nextNode()
  for (; node && boxes.length < MOST; node = walker.nextNode()) {
    if (!range.intersectsNode(node) || !node.textContent?.trim()) continue
    const part = document.createRange()
    part.selectNodeContents(node)
    if (node === range.startContainer) part.setStart(node, range.startOffset)
    if (node === range.endContainer) part.setEnd(node, range.endOffset)
    for (const rect of part.getClientRects()) {
      if (rect.width < 2) continue
      const x = rect.x + window.scrollX
      const y = rect.y + window.scrollY
      boxes.push({ x, y, width: rect.width, height: rect.height })
    }
  }
  return boxes
}

/**
 * Selecting text underlines it with the pen, in the colour of whatever it belongs to
 * (`--mark`, else the accent).
 */
export function MarkerSelection() {
  const layer = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = layer.current
    if (!svg || !document.createRange().getClientRects) return
    document.documentElement.classList.add('ink-select')
    let frame = 0

    const paint = () => {
      frame = 0
      const selection = window.getSelection()
      const range = selection && !selection.isCollapsed ? selection.getRangeAt(0) : null
      const lines = range ? mergeLines(textBoxes(range)) : []
      const from = range?.startContainer.parentElement
      svg.style.color = (from && getComputedStyle(from).getPropertyValue('--mark')) || ''
      // Keep the strokes already down, so only a new line is swiped on.
      while (svg.childElementCount > lines.length) svg.lastElementChild?.remove()
      lines.forEach((line, index) => {
        let path = svg.children[index]
        if (!path) {
          path = svg.appendChild(document.createElementNS(SVG, 'path'))
          path.setAttribute('class', 'marker-stroke')
          path.setAttribute('pathLength', '1')
        }
        path.setAttribute('d', underline(line))
      })
    }
    const queue = () => {
      frame ||= requestAnimationFrame(paint)
    }

    document.addEventListener('selectionchange', queue)
    window.addEventListener('resize', queue)
    // Words can still be sliding into place when they are selected.
    document.addEventListener('transitionend', queue)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('selectionchange', queue)
      window.removeEventListener('resize', queue)
      document.removeEventListener('transitionend', queue)
      document.documentElement.classList.remove('ink-select')
    }
  }, [])

  return <svg ref={layer} aria-hidden="true" className="marker-layer" />
}
