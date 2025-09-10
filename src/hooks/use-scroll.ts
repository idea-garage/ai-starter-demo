import { useState, useEffect } from 'react'

interface UseScrollOptions {
  target?: Element | Window | null
  throttle?: number
}

interface UseScrollReturn {
  x: number
  y: number
  direction: 'up' | 'down' | 'left' | 'right' | null
  isScrolling: boolean
}

/**
 * スクロール状態を管理するフック
 * スクロール位置、方向、スクロール中かどうかを追跡
 */
export function useScroll(options: UseScrollOptions = {}): UseScrollReturn {
  const { target = window, throttle = 100 } = options
  
  const [scroll, setScroll] = useState({
    x: 0,
    y: 0,
    direction: null as 'up' | 'down' | 'left' | 'right' | null,
    isScrolling: false,
  })

  useEffect(() => {
    let timeoutId: NodeJS.Timeout
    let lastX = 0
    let lastY = 0

    const handleScroll = () => {
      const currentX = target === window ? window.scrollX : (target as Element).scrollLeft
      const currentY = target === window ? window.scrollY : (target as Element).scrollTop

      // スクロール方向を計算
      let direction: 'up' | 'down' | 'left' | 'right' | null = null
      if (currentY !== lastY) {
        direction = currentY > lastY ? 'down' : 'up'
      } else if (currentX !== lastX) {
        direction = currentX > lastX ? 'right' : 'left'
      }

      setScroll({
        x: currentX,
        y: currentY,
        direction,
        isScrolling: true,
      })

      lastX = currentX
      lastY = currentY

      // スクロール停止を検出
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        setScroll(prev => ({ ...prev, isScrolling: false }))
      }, throttle)
    }

    if (target) {
      target.addEventListener('scroll', handleScroll, { passive: true })
      return () => {
        target.removeEventListener('scroll', handleScroll)
        clearTimeout(timeoutId)
      }
    }
  }, [target, throttle])

  return scroll
}
