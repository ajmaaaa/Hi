'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, DOMAttributes, KeyboardEvent, MouseEvent, PointerEvent, RefObject } from 'react'
import { useMedia } from './useMedia'

type Layout = 'photos' | 'projects' | 'tech'

export interface CardLayout<T extends HTMLElement = HTMLDivElement> {
  stage: RefObject<T | null>
  index: number
  compact: boolean
  jump(index: number): void
  move(delta: number): void
  select(index: number): void
  slot(index: number): number
  position(index: number): CSSProperties
  gestures: Pick<DOMAttributes<T>, 'onPointerDown' | 'onPointerUp' | 'onPointerCancel' | 'onClickCapture'>
  onKeyDown(event: KeyboardEvent<HTMLElement>): void
}

// Positions are relative to the cards, so a resize preserves the original arcs.
const photos = {
  slots: [
    'translate(0, 0) rotate(0deg) scale(1)',
    'translate(17%, 1%) rotate(9deg) scale(.94)',
    'translate(0, -12.5%) rotate(-2deg) scale(.9)',
    'translate(-17%, 1%) rotate(-9deg) scale(.94)',
  ],
  outside: 'translate(-102%, 2%) rotate(-14deg) scale(.94)',
  duration: 700,
  crossover: .5,
}
const projects = {
  slots: ['translateY(0) scale(1)', 'translateY(-4.44%) scale(.965)', 'translateY(-8.89%) scale(.93)'],
  outside: 'translateY(93.34%) scale(.93)',
  duration: 450,
  crossover: .55,
}

function cycleStack(stage: HTMLElement, front: number, step: number, stack: typeof projects) {
  const { slots, outside, duration, crossover } = stack
  // Run the same path backwards for Previous. Change layers only once the card is clear.
  const count = stage.childElementCount
  const first = step > 0 ? front : (front + count - 1) % count
  const options: KeyframeAnimationOptions = { duration, fill: 'both', direction: step > 0 ? 'normal' : 'reverse' }
  const animations = slots.map((transform, depth) => {
    const card = stage.children[(first + depth) % count]
    const zIndex = slots.length + 1 - depth
    if (depth === 0) {
      return card.animate([
        { transform, zIndex, easing: stack === photos ? 'ease-in-out' : 'ease-in' },
        { transform: outside, zIndex, offset: crossover },
        { transform: outside, zIndex: 0, offset: crossover, easing: stack === photos ? 'ease-in-out' : 'ease-out' },
        { transform: slots[slots.length - 1], zIndex: 0 },
      ], options)
    }
    return card.animate([
      { transform, zIndex },
      { transform, zIndex, offset: stack === photos ? 0 : crossover, easing: 'ease-in-out' },
      { transform: slots[depth - 1], zIndex },
    ], options)
  })
  if (stack === photos) {
    // The captions share the exact timeline and direction of their own prints.
    const captions = stage.querySelectorAll('[data-caption]')
    animations.push(
      captions[first].animate([
        { opacity: 1 }, { opacity: 1, offset: .63 }, { opacity: 0, offset: .9 }, { opacity: 0 },
      ], options),
      captions[(first + 1) % count].animate([
        { opacity: 0 }, { opacity: 1, offset: .28 }, { opacity: 1 },
      ], options),
    )
  }
  return animations
}

function railSlot(item: number, front: number, count: number) {
  const offset = (item - front + count) % count
  return offset > count / 2 ? offset - count : offset
}

function railPosition(offset: number, layout: Layout) {
  const x = `calc(${offset} * (100% + var(--rail-gap)))`
  if (layout !== 'tech') return { transform: `translateX(${x})` }
  if (Math.abs(offset) > 1) {
    return { transform: 'translate(0%, -6%) scale(.52)', opacity: 0, zIndex: 0 }
  }
  return {
    transform: `translate(${x}, 0%) scale(${offset === 0 ? 1 : .8})`,
    opacity: 1,
    zIndex: offset === 0 ? 3 : 2,
  }
}

function slide(stage: HTMLElement, index: number, step: number, compact: boolean, layout: Layout) {
  const animations: Animation[] = []
  for (let item = 0; item < stage.childElementCount; item++) {
    const offset = railSlot(item, index, stage.childElementCount)
    const from = railPosition(offset, layout)
    const to = railPosition(offset - step, layout)
    if (from.opacity === 0 && to.opacity === 0) continue

    let frames: Keyframe[] = [from, to]
    if (from.opacity === 0 || to.opacity === 0) {
      // At halfway the retiring and emerging cards are tucked under the two foreground cards.
      // Only change visibility here, never at a viewport edge.
      frames = [
        { ...from, zIndex: 1 },
        { opacity: from.opacity, offset: .46 },
        { opacity: to.opacity, offset: .54 },
        { ...to, zIndex: 1 },
      ]
    }
    animations.push(stage.children[item].animate(frames, {
      duration: compact ? 340 : 480, easing: 'ease-in-out', fill: 'both',
    }))
  }
  return animations
}

export function useCardLayout<T extends HTMLElement = HTMLDivElement>(layout: Layout, count: number, initial = 0): CardLayout<T> {
  const compact = useMedia('(width < 48rem)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const stack = layout === 'photos' ? photos : layout === 'projects' && !compact ? projects : null
  const compactRail = !stack && compact
  const stage = useRef<T>(null)
  const [{ index, step, queued }, setPosition] = useState({ index: initial, step: 0, queued: 0 })
  const wrap = useCallback((value: number) => (value % count + count) % count, [count])

  const jump = useCallback((index: number) => setPosition({ index, step: 0, queued: 0 }), [])

  function move(delta: number) {
    setPosition(current => {
      if (reduced) return { index: wrap(current.index + current.step + current.queued + delta), step: 0, queued: 0 }
      if (current.step) return { ...current, queued: current.queued + delta }
      const step = Math.sign(delta)
      return { index: current.index, step, queued: delta - step }
    })
  }

  function select(target: number) {
    const distance = wrap(target - index - step - queued)
    move(distance > count / 2 ? distance - count : distance)
  }

  // Queue intentions, not timers. The current movement always completes before rebasing.
  useLayoutEffect(() => {
    if (!step || !stage.current) return
    if (reduced) {
      setPosition(current => ({ index: wrap(current.index + current.step + current.queued), step: 0, queued: 0 }))
      return
    }
    const animations = stack
      ? cycleStack(stage.current, index, step, stack)
      : slide(stage.current, index, step, compactRail, layout)
    animations[0].onfinish = () => {
      setPosition(({ queued }) => {
        const next = Math.sign(queued)
        return { index: wrap(index + step), step: next, queued: queued - next }
      })
    }
    return () => {
      animations[0].onfinish = null
      for (const animation of animations) animation.cancel()
    }
  }, [index, step, compactRail, reduced, stack, layout, wrap])

  function slot(item: number) {
    return stack ? wrap(item - index) : railSlot(item, index, count)
  }

  function position(item: number): CSSProperties {
    const offset = slot(item)
    if (!stack) return railPosition(offset, layout)

    // During a turn the incoming card starts behind the visible layers.
    const depth = Math.min(offset, stack.slots.length - 1)
    const entering = (step > 0 && offset === stack.slots.length) || (step < 0 && offset === count - 1)
    return {
      transform: stack.slots[depth],
      zIndex: stack.slots.length - depth,
      visibility: offset === depth || entering ? 'visible' : 'hidden',
    }
  }

  const down = useRef<{ x: number; y: number; id: number } | null>(null)
  const swiped = useRef(false)
  const gestures = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!event.isPrimary || event.button !== 0) return
      swiped.current = false
      const control = (event.target as Element).closest('a, button')
      if (control && control !== event.currentTarget && event.pointerType !== 'touch') return
      down.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
      // Keep clicks on controls and static previews while allowing swipes to bubble to the deck.
      const target = control ?? (event.target as Element).closest('[data-card-static]') ?? event.currentTarget
      target.setPointerCapture(event.pointerId)
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      const start = down.current
      if (start?.id !== event.pointerId) return
      down.current = null
      const dx = event.clientX - start.x
      const dy = event.clientY - start.y
      if (Math.abs(dx) < 36 || Math.abs(dx) <= Math.abs(dy)) return
      swiped.current = true
      move(dx < 0 ? 1 : -1)
    },
    onPointerCancel() { down.current = null },
    onClickCapture(event: MouseEvent) {
      if (swiped.current && event.detail !== 0) {
        event.preventDefault()
        event.stopPropagation()
      }
    },
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    // Focus must not stay inside a card about to become inert.
    if (event.target instanceof Element && event.target.closest('article')) {
      event.currentTarget.focus({ preventScroll: true })
    }
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  return { stage, index, compact, jump, move, select, slot, position, gestures, onKeyDown }
}
