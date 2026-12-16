import { useEffect, useRef } from 'react'
import { createScene, drawBack, drawCanopy, drawMoving, step, type Pointer, type Scene } from './banyan'

/**
 * Three stacked canvases: trunk, moving roots and swing, canopy.
 * Only the middle one is redrawn, and only while it is on screen.
 * `corner` grows the tree from the right-hand corner, for the service popups.
 */
export function BanyanCanvas({ corner = false }: { corner?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current!
    const [back, moving, front] = [...el.querySelectorAll('canvas')].map((c) => c.getContext('2d')!)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer: Pointer = { x: 0, y: 0, vx: 0, vy: 0, active: false }
    let scene: Scene | undefined
    let frame = 0
    let visible = true

    const build = () => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h || (scene?.w === w && scene.h === h)) return
      const ratio = Math.min(devicePixelRatio || 1, 2)
      for (const c of [back, moving, front]) {
        c.canvas.width = w * ratio
        c.canvas.height = h * ratio
        c.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      // Beside the words, as on a phone held sideways, it also thins out on the left
      scene = createScene(w, h, corner || el.offsetLeft > 0)
      drawBack(back, scene)
      drawCanopy(front, scene)
      drawMoving(moving, scene, 0)
    }
    const loop = (time: number) => {
      frame = 0
      if (!scene || !visible) return
      step(scene, time, pointer)
      drawMoving(moving, scene, time)
      frame = requestAnimationFrame(loop)
    }
    const play = () => {
      if (!still && visible) frame ||= requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      const x = e.clientX - box.left
      const y = e.clientY - box.top
      if (pointer.active) {
        pointer.vx = x - pointer.x
        pointer.vy = y - pointer.y
      }
      Object.assign(pointer, { x, y, active: y < box.height })
    }

    build()
    play()
    const resize = new ResizeObserver(build)
    resize.observe(el)
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      play()
    })
    seen.observe(el)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [corner])

  return (
    <div
      ref={wrap}
      className="banyan"
      role="img"
      aria-label="A great banyan tree with hanging roots, and a traditional wooden swing in its shade"
    >
      <canvas />
      <canvas />
      <canvas />
    </div>
  )
}
