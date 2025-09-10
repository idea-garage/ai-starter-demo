import { useEffect, useRef, useState } from 'react'

interface UseIntersectionOptions {
  threshold?: number | number[]
  root?: Element | null
  rootMargin?: string
  freezeOnceVisible?: boolean
}

interface UseIntersectionReturn {
  ref: React.RefObject<Element>
  isIntersecting: boolean
  entry: IntersectionObserverEntry | undefined
}

/**
 * 要素の可視性を監視するフック
 * Intersection Observer API を使用
 */
export function useIntersection(
  options: UseIntersectionOptions = {}
): UseIntersectionReturn {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0%',
    freezeOnceVisible = false,
  } = options

  const ref = useRef<Element>(null)
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [entry, setEntry] = useState<IntersectionObserverEntry | undefined>()

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setEntry(entry)
        setIsIntersecting(entry.isIntersecting)

        // 一度表示されたら監視を停止（オプション）
        if (freezeOnceVisible && entry.isIntersecting) {
          observer.disconnect()
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [threshold, root, rootMargin, freezeOnceVisible])

  return { ref, isIntersecting, entry }
}
