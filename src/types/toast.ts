import * as React from "react"

// Toast関連の型定義を分離
export type ToastProps = {
  id?: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  variant?: "default" | "destructive"
  duration?: number
}

export type ToastActionElement = React.ReactElement<{
  onClick?: () => void
  children: React.ReactNode
}>
