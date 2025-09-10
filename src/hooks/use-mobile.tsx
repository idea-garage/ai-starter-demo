import * as React from "react"
import { getMobileBreakpoint } from "@/config/app"

/**
 * モバイルデバイス判定フック
 * 設定ファイルから取得した画面幅未満をモバイルとして判定
 * レスポンシブ対応のコンポーネントで使用
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)
  const mobileBreakpoint = getMobileBreakpoint()

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < mobileBreakpoint)
    return () => mql.removeEventListener("change", onChange)
  }, [mobileBreakpoint])

  return !!isMobile
}
