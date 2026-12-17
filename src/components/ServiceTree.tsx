import { useEffect, useRef, type RefObject } from 'react'
import { createTree, drawTree, type Tree } from './limbs'

const GROW_MS = 1900

/**
 * The banyan behind the services list. Each limb runs under its service's text,
 * grows when it scrolls into view and rustles while that service is in use.
 * Nothing is redrawn while the tree is at rest.
 */
export function ServiceTree({ list }: { list: RefObject<HTMLUListElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const listEl = list.current!
    const c = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const items = [...listEl.children] as HTMLElement[]
    const growth: number[] = items.map(() => (still ? 1 : 0))
    const growing = items.map(() => still)
    const breeze = items.map(() => 0)
    let tree: Tree | undefined
    let inUse = -1
    let frame = 0
    let last = 0

    const build = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      if (!w || !h) return
      const ratio = Math.min(devicePixelRatio || 1, 2)
      canvas.width = w * ratio
      canvas.height = h * ratio
      c.setTransform(ratio, 0, 0, ratio, 0, 0)
      const box = canvas.getBoundingClientRect()
      const boxes = items.map((item) => {
        const { left, right, bottom } = item.firstElementChild!.getBoundingClientRect()
        return { left: left - box.left, right: right - box.left, bottom: bottom - box.top }
      })
      tree = createTree(w, h, boxes)
      drawTree(c, tree, growth, breeze, last)
      look()
    }
    const loop = (time: number) => {
      frame = 0
      if (!tree) return
      const passed = last ? Math.min(50, time - last) : 16
      last = time
      let moving = false
      items.forEach((_, i) => {
        if (growing[i] && growth[i] < 1) {
          growth[i] = Math.min(1, growth[i] + passed / GROW_MS)
          moving = true
        }
        const target = i === inUse ? 1 : 0
        breeze[i] += (target - breeze[i]) * Math.min(1, passed / 350)
        if (breeze[i] > 0.01) moving = true
        else if (!target) breeze[i] = 0
        else moving = true
      })
      drawTree(c, tree, growth, breeze, time)
      if (moving) frame = requestAnimationFrame(loop)
      else last = 0
    }
    const play = () => {
      if (!still) frame ||= requestAnimationFrame(loop)
    }
    // Starts the limbs that have come into view
    const look = () => {
      if (!tree || growing.every(Boolean)) return
      const { top } = canvas.getBoundingClientRect()
      tree.limbs.forEach(({ level }, i) => {
        if (growing[i] || top + level > innerHeight * 0.92) return
        growing[i] = true
        play()
      })
    }
    const use = (e: Event) => {
      inUse = items.findIndex((item) => item.contains(e.target as Element))
      play()
    }
    const leave = () => {
      inUse = -1
    }

    build()
    const resize = new ResizeObserver(build)
    resize.observe(canvas)
    resize.observe(listEl)
    addEventListener('scroll', look, { passive: true })
    listEl.addEventListener('pointerover', use)
    listEl.addEventListener('focusin', use)
    listEl.addEventListener('pointerleave', leave)
    listEl.addEventListener('focusout', leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      removeEventListener('scroll', look)
      listEl.removeEventListener('pointerover', use)
      listEl.removeEventListener('focusin', use)
      listEl.removeEventListener('pointerleave', leave)
      listEl.removeEventListener('focusout', leave)
    }
  }, [list])

  return <canvas className="services__tree" ref={ref} aria-hidden="true" />
}
