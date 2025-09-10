import { useState, useCallback } from 'react'

interface UseClipboardOptions {
  timeout?: number
}

interface UseClipboardReturn {
  value: string | null
  copy: (text: string) => Promise<boolean>
  copied: boolean
  error: Error | null
}

/**
 * クリップボード操作を管理するフック
 * コピー成功/失敗の状態管理とタイムアウト機能付き
 */
export function useClipboard(options: UseClipboardOptions = {}): UseClipboardReturn {
  const { timeout = 2000 } = options
  const [value, setValue] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const copy = useCallback(async (text: string): Promise<boolean> => {
    try {
      if (!navigator?.clipboard) {
        throw new Error('Clipboard API not supported')
      }
      
      await navigator.clipboard.writeText(text)
      setValue(text)
      setCopied(true)
      setError(null)
      
      // タイムアウト後にコピー状態をリセット
      if (timeout > 0) {
        setTimeout(() => setCopied(false), timeout)
      }
      
      return true
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to copy text')
      setError(error)
      setCopied(false)
      return false
    }
  }, [timeout])

  return { value, copy, copied, error }
}
