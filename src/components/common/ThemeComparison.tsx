import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Palette, Settings } from 'lucide-react';
import { GeminiImageThemeProvider } from '@/plugins/gemini-images/components/GeminiImageThemeProvider';
import { GeminiImageMain } from '@/plugins/gemini-images/components/GeminiImageMain';
import { getPresetTheme } from '@/plugins/gemini-images/config/theme';
// テーマ比較コンポーネント
export const ThemeComparison: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState<'default' | 'preset' | 'custom'>('default');
  const [showThemeComparison, setShowThemeComparison] = useState(false);
  
  const getCurrentTheme = () => {
    switch (selectedTheme) {
      case 'preset': return getPresetTheme('modern');
      case 'custom': return getPresetTheme('custom');
      default: return getPresetTheme('default');
    }
  };
  
  return (
    <Card className="glass-card border-accent/30 max-w-full overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg lg:text-xl">
          <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
          <span className="whitespace-nowrap">デザインシステム比較</span>
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm lg:text-base">
          新しいプラグインのテーマシステムを比較してみましょう
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* テーマ選択 */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedTheme === 'default' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTheme('default')}
                className="text-xs sm:text-sm"
              >
                デフォルト
              </Button>
              <Button
                variant={selectedTheme === 'preset' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTheme('preset')}
                className="text-xs sm:text-sm"
              >
                プリセット（Modern）
              </Button>
              <Button
                variant={selectedTheme === 'custom' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTheme('custom')}
                className="text-xs sm:text-sm"
              >
                カスタム（現在のスタイル）
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowThemeComparison(!showThemeComparison)}
              className="text-xs sm:text-sm"
            >
              <Settings className="w-4 h-4" />
              {showThemeComparison ? '隠す' : '表示'}
            </Button>
          </div>
          
          {/* ダークモード切り替えスイッチ */}
          <div className="flex items-center gap-2 lg:border-l lg:border-accent/20 lg:pl-4">
            <span className="text-xs sm:text-sm text-white font-medium whitespace-nowrap">ダークモード:</span>
            <div className="text-xs text-gray-400">（プラグイン内で切り替え）</div>
          </div>
        </div>

        {/* プラグイン表示エリア */}
        {showThemeComparison && (
          <div className="border border-accent/20 rounded-lg overflow-hidden">
            <div className="bg-accent/5 p-2 text-xs text-accent font-medium">
              新しいプラグイン: {selectedTheme === 'default' ? 'デフォルトテーマ' : selectedTheme === 'preset' ? 'Modernプリセット' : 'カスタムテーマ'}
            </div>
            <div className="max-h-80 sm:max-h-96 overflow-y-auto">
              <GeminiImageThemeProvider theme={getCurrentTheme()}>
                <GeminiImageMain theme={getCurrentTheme()} />
              </GeminiImageThemeProvider>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
