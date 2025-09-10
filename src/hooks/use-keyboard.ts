import { useEffect, useCallback } from 'react'

type KeyHandler = (event: KeyboardEvent) => void

interface UseKeyboardOptions {
  target?: EventTarget | null
  preventDefault?: boolean
  stopPropagation?: boolean
}

/**
 * キーボードイベントを管理するフック
 * キーの組み合わせや修飾キーに対応
 */
export function useKeyboard(
  key: string | string[],
  handler: KeyHandler,
  options: UseKeyboardOptions = {}
) {
  const { target = window, preventDefault = false, stopPropagation = false } = options

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const keys = Array.isArray(key) ? key : [key]
    const isTargetKey = keys.some(k => {
      // 修飾キー + メインキーの組み合わせをサポート
      const [modifier, mainKey] = k.split('+').map(s => s.trim())
      
      if (modifier && mainKey) {
        const hasModifier = modifier === 'ctrl' ? event.ctrlKey :
                           modifier === 'alt' ? event.altKey :
                           modifier === 'shift' ? event.shiftKey :
                           modifier === 'meta' ? event.metaKey : false
        
        return hasModifier && event.key.toLowerCase() === mainKey.toLowerCase()
      }
      
      return event.key.toLowerCase() === k.toLowerCase()
    })

    if (isTargetKey) {
      if (preventDefault) {
        event.preventDefault()
      }
      if (stopPropagation) {
        event.stopPropagation()
      }
      handler(event)
    }
  }, [key, handler, preventDefault, stopPropagation])

  useEffect(() => {
    if (!target) return

    target.addEventListener('keydown', handleKeyDown)
    return () => target.removeEventListener('keydown', handleKeyDown)
  }, [target, handleKeyDown])
}

/**
 * よく使われるキーボードショートカット用のヘルパー
 */
export const useKeyboardShortcuts = {
  // Ctrl/Cmd + S
  save: (handler: KeyHandler, options?: UseKeyboardOptions) => 
    useKeyboard('ctrl+s', handler, { preventDefault: true, ...options }),
  
  // Ctrl/Cmd + Z
  undo: (handler: KeyHandler, options?: UseKeyboardOptions) => 
    useKeyboard('ctrl+z', handler, { preventDefault: true, ...options }),
  
  // Ctrl/Cmd + Y
  redo: (handler: KeyHandler, options?: UseKeyboardOptions) => 
    useKeyboard('ctrl+y', handler, { preventDefault: true, ...options }),
  
  // Escape
  escape: (handler: KeyHandler, options?: UseKeyboardOptions) => 
    useKeyboard('Escape', handler, options),
  
  // Enter
  enter: (handler: KeyHandler, options?: UseKeyboardOptions) => 
    useKeyboard('Enter', handler, options),
}
