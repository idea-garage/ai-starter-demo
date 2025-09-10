import { useState, useCallback, useEffect } from 'react'

interface UseModalOptions {
  defaultOpen?: boolean
  closeOnEscape?: boolean
  closeOnOverlayClick?: boolean
  preventBodyScroll?: boolean
}

interface UseModalReturn {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
}

/**
 * モーダル状態を管理するフック
 * キーボードショートカットとボディスクロール制御付き
 */
export function useModal(options: UseModalOptions = {}): UseModalReturn {
  const {
    defaultOpen = false,
    closeOnEscape = true,
    closeOnOverlayClick = true,
    preventBodyScroll = true,
  } = options

  const [isOpen, setIsOpen] = useState(defaultOpen)

  const open = useCallback(() => {
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  const toggle = useCallback(() => {
    setIsOpen(prev => !prev)
  }, [])

  // Escape キーで閉じる
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, closeOnEscape, close])

  // ボディスクロール制御
  useEffect(() => {
    if (!preventBodyScroll) return

    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, preventBodyScroll])

  return {
    isOpen,
    open,
    close,
    toggle,
  }
}
