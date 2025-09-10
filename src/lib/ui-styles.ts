/**
 * UIスタイル定数
 * アプリ全体で共通利用するダークテーマスタイル
 */

// デザインシステムのスタイル定数（ダークテーマ）
export const glassCardStyles = "backdrop-blur-lg bg-[#1A1A23] border border-gray-600/30 shadow-xl";

export const paddingStyles = {
  sm: "p-2",
  md: "p-4",
  lg: "p-6",
  xl: "p-8"
} as const;

export const interactiveGlassCardStyles = "backdrop-blur-lg bg-[#1A1A23] border border-gray-600/30 shadow-xl hover:bg-gray-700/80 transition-all duration-300 cursor-pointer";

export const textSizeStyles = {
  xs: "text-xs",
  sm: "text-sm", 
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl"
} as const;

export const accentTextStyles = "text-purple-400 font-medium";

export const groupHoverScaleStyles = "group-hover:scale-105 transition-transform duration-300";

export const mutedTextStyles = "text-gray-400";

export const textareaStyles = "bg-[#121118] border-gray-600/30";
