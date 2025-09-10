/**
 * デモアプリケーション設定
 * デモ機能に特化した設定値を定義
 */
export const APP_CONFIG = {
  // アプリケーション名
  NAME: 'Bananano Demo',
  
  // アプリケーションの説明
  DESCRIPTION: 'AI画像生成アプリのデモ - アイデアを美しいビジュアルアートに変換',
  
  // アプリケーションのバージョン
  VERSION: '1.0.0',
  
  // デモバナー設定
  DEMO_BANNER: {
    SHOW: true, // デモバナーの表示/非表示
    TEXT: 'デモモード - 実際のAPIは使用されません'
  },
  
  // 公開ギャラリー設定
  PUBLIC_GALLERY: {
    SHOW_MOCK_DATA: true, // モックデータの表示/非表示を切り替え
    MOCK_SECTION_TITLE: 'サンプル作品', // モックセクションのタイトル
    USER_SECTION_TITLE: 'コミュニティ作品', // ユーザー作品セクションのタイトル
  },
  
  // レスポンシブ設定
  RESPONSIVE: {
    MOBILE_BREAKPOINT: 768, // モバイル判定の画面幅（px）
    TABLET_BREAKPOINT: 1024, // タブレット判定の画面幅（px）
    DESKTOP_BREAKPOINT: 1280, // デスクトップ判定の画面幅（px）
  },
} as const;

/**
 * アプリ名を取得
 */
export const getAppName = (): string => {
  return APP_CONFIG.NAME;
};

/**
 * アプリの説明を取得
 */
export const getAppDescription = (): string => {
  return APP_CONFIG.DESCRIPTION;
};

/**
 * デモバナー設定を取得
 */
export const getDemoBannerConfig = () => {
  return APP_CONFIG.DEMO_BANNER;
};

/**
 * 公開ギャラリー設定を取得
 */
export const getPublicGalleryConfig = () => {
  return APP_CONFIG.PUBLIC_GALLERY;
};

/**
 * レスポンシブ設定を取得
 */
export const getResponsiveConfig = () => {
  return APP_CONFIG.RESPONSIVE;
};

/**
 * モバイルブレークポイントを取得
 */
export const getMobileBreakpoint = (): number => {
  return APP_CONFIG.RESPONSIVE.MOBILE_BREAKPOINT;
};
