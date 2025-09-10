import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wand2, Loader2, Sparkles, Settings, Palette, ChevronDown, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { glassCardStyles, accentTextStyles } from "@/lib/ui-styles";
import { demoImages } from "../data/demoImages";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface DemoImageGeneratorProps {
  onImageGenerated: (image: GeneratedImage) => void;
  mode: "standard" | "edit" | "mix";
  selectedImageUrl?: string;
  onClearRemixImage?: () => void;
}

export const DemoImageGenerator = ({ onImageGenerated, mode, selectedImageUrl, onClearRemixImage }: DemoImageGeneratorProps) => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<string>("");
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<string>("1:1");
  const [selectedQuality, setSelectedQuality] = useState<string>("");
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [selectedImage1, setSelectedImage1] = useState<string>("");
  const [selectedImage2, setSelectedImage2] = useState<string>("");
  const [isSelectingImage1, setIsSelectingImage1] = useState(false);
  const [isSelectingImage2, setIsSelectingImage2] = useState(false);
  const { toast } = useToast();

  // Style options
  const styleOptions = ["アニメ風", "リアル", "油絵", "水彩画", "ピクセルアート", "3Dレンダー", "スケッチ"];
  const aspectRatioOptions = ["1:1", "16:9", "9:16", "4:3", "3:4", "21:9"];
  const qualityOptions = ["標準", "高品質", "最高品質"];
  const moodOptions = ["明るい", "暗い", "神秘的", "カラフル", "モノクロ", "暖かい", "冷たい"];

  const handleSelectImage1 = async () => {
    setIsSelectingImage1(true);
    
    // 1秒遅延でユーザー選択をシミュレート
    setTimeout(() => {
      const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
      setSelectedImage1(randomImage);
      setIsSelectingImage1(false);
      
      toast({
        title: "画像を選択しました",
        description: "デモ用画像が選択されました",
      });
    }, 1000);
  };

  const handleSelectImage2 = async () => {
    setIsSelectingImage2(true);
    
    // 1秒遅延でユーザー選択をシミュレート
    setTimeout(() => {
      const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
      setSelectedImage2(randomImage);
      setIsSelectingImage2(false);
      
      toast({
        title: "画像を選択しました",
        description: "デモ用画像が選択されました",
      });
    }, 1000);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "プロンプトを入力してください",
        description: "画像を生成するための説明を入力してください",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    // デモ用の遅延（実際のAPI呼び出しをシミュレート）
    setTimeout(() => {
      const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
      
      const generatedImage: GeneratedImage = {
        id: `demo-${Date.now()}`,
        url: randomImage,
        prompt: prompt.trim(),
        timestamp: new Date(),
        isLiked: false,
        visibility: "private"
      };

      onImageGenerated(generatedImage);
      setIsGenerating(false);
      setPrompt("");
    }, 2000);
  };

  const getModeTitle = () => {
    switch (mode) {
      case "standard":
        return "テキストから画像生成";
      case "edit":
        return "画像編集";
      case "mix":
        return "画像合成";
      default:
        return "画像生成";
    }
  };

  const getModeDescription = () => {
    switch (mode) {
      case "standard":
        return "テキストの説明からAI画像を生成します";
      case "edit":
        return "既存の画像を編集・リミックスします";
      case "mix":
        return "複数の画像を合成して新しい作品を作成します";
      default:
        return "AI画像を生成します";
    }
  };

  return (
    <Card className={`${glassCardStyles} border-[var(--color-accent)]/30`}>
      <CardHeader>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Wand2 className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-semibold">{getModeTitle()}</h3>
            <Badge variant="secondary" className={glassCardStyles}>
              <Sparkles className="w-3 h-3 mr-1" />
              デモ
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">
            {getModeDescription()}
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-6">

        {/* リミックス画像表示 */}
        {selectedImageUrl && (
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">リミックス画像</div>
            <div className={`relative ${glassCardStyles} border-[var(--color-accent)]/30 rounded-lg p-2`}>
              <img 
                src={selectedImageUrl} 
                alt="リミックス画像" 
                className="w-20 h-20 object-cover rounded-lg"
              />
              <button
                onClick={() => {
                  onClearRemixImage?.();
                  setSelectedImage1("");
                }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* 画像アップロード */}
        {(mode === "edit" || mode === "mix") && (
          <div className="space-y-3">
            {/* 画像選択を横並び（モバイルでは縦並び）に配置 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 画像1（編集モードまたは合成モードの1枚目） */}
              {!selectedImageUrl && (
                <div
                  onClick={handleSelectImage1}
                  className="w-full flex flex-col gap-3 p-4 text-sm bg-background border border-input rounded-md hover:bg-accent/5 hover:border-accent/30 focus-within:ring-2 focus-within:ring-ring focus-within:border-ring transition-all duration-200 cursor-pointer ${glassCardStyles} border-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/50"
                >
                  {/* 上部：テキスト表示 */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      {selectedImage1 ? (
                        <span className="text-sm text-muted-foreground">画像が選択されています</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {mode === "mix" ? "1枚目の画像" : "画像を選択"}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                {/* 中部：画像プレビュー */}
                {selectedImage1 && (
                  <div className="flex justify-center relative">
                    <img
                      src={selectedImage1}
                      alt="選択された画像"
                      className="max-w-full h-32 object-contain rounded-lg border border-border shadow-sm"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage1("");
                      }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800 rounded-full border border-gray-300 hover:border-gray-400 flex items-center justify-center text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                      title="画像を解除"
                    >
                      ×
                    </button>
                  </div>
                )}

                  {/* 下部：ドラッグ&ドロップ指示 */}
                  {!selectedImage1 && (
                    <div className="text-center py-2">
                      {isSelectingImage1 ? (
                        <div className="flex flex-col items-center gap-2">
                          <Loader2 className="w-6 h-6 animate-spin text-accent" />
                          <p className="text-xs text-accent">画像を選択中...</p>
                        </div>
                      ) : (
                        <>
                          <div className="text-gray-400 mb-2">
                            <svg className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                          </div>
                          <p className="text-xs text-muted-foreground">クリックして画像を選択</p>
                          <p className="text-xs text-muted-foreground">デモ用画像</p>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 画像2（画像合成モードのみ表示） */}
              {mode === "mix" && (
                <div
                  onClick={handleSelectImage2}
                  className="w-full flex flex-col gap-3 p-4 text-sm bg-background border border-input rounded-md hover:bg-accent/5 hover:border-accent/30 focus-within:ring-2 focus-within:ring-ring focus-within:border-ring transition-all duration-200 cursor-pointer ${glassCardStyles} border-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/50"
                >
                  {/* 上部：テキスト表示 */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      {selectedImage2 ? (
                        <span className="text-sm text-muted-foreground">画像が選択されています</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">2枚目の画像</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 中部：画像プレビュー */}
                  {selectedImage2 && (
                    <div className="flex justify-center relative">
                      <img
                        src={selectedImage2}
                        alt="選択された画像"
                        className="max-w-full h-32 object-contain rounded-lg border border-border shadow-sm"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImage2("");
                        }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800 rounded-full border border-gray-300 hover:border-gray-400 flex items-center justify-center text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                        title="画像を解除"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  {/* 下部：ドラッグ&ドロップ指示 */}
                  {!selectedImage2 && (
                    <div className="text-center py-2">
                      {isSelectingImage2 ? (
                        <div className="flex flex-col items-center gap-2">
                          <Loader2 className="w-6 h-6 animate-spin text-accent" />
                          <p className="text-xs text-accent">画像を選択中...</p>
                        </div>
                      ) : (
                        <>
                          <div className="text-gray-400 mb-2">
                            <svg className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                          </div>
                          <p className="text-xs text-muted-foreground">クリックして画像を選択</p>
                          <p className="text-xs text-muted-foreground">デモ用画像</p>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* テキスト指示 */}
        <Textarea
          placeholder={mode === "edit" ? "編集内容の指示を入力..." : mode === "mix" ? "融合の指示（どのように混ぜるか等）を入力..." : "素晴らしい画像を生成するためのプロンプトを入力してください..."}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className={`${glassCardStyles} border-[var(--color-accent)]/50 min-h-[80px] resize-none`}
          maxLength={500}
        />

        {/* 共通スタイル設定コンポーネント */}
        <div className="space-y-4">
          {/* スタイル設定トグルボタン */}
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="w-full flex items-center justify-center gap-2 text-muted-foreground hover:text-accent transition-smooth p-2 rounded-lg hover:bg-accent/5"
          >
            <Settings className="w-4 h-4" />
            <span className="text-xs">スタイル設定</span>
            {showOptions ? (
              <ChevronDown className="w-4 h-4 transition-transform duration-200" />
            ) : (
              <ChevronRight className="w-4 h-4 transition-transform duration-200" />
            )}
          </button>

          {/* 折りたたみ可能なスタイル設定エリア */}
          {showOptions && (
            <div className={`space-y-4 p-4 ${glassCardStyles} border-[var(--color-accent)]/20 rounded-lg animate-in slide-in-from-top-2 duration-200`}>
              {/* スタイル選択 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">スタイル</label>
                <div className="flex flex-wrap gap-2">
                  {styleOptions.map((style) => (
                    <Badge
                      key={style}
                      variant={selectedStyle === style ? "default" : "secondary"}
                      className={`cursor-pointer transition-all hover:scale-105 ${
                        selectedStyle === style 
                          ? "bg-accent text-accent-foreground glow-effect" 
                          : `${glassCardStyles} hover:border-[var(--color-accent)]/50`
                      }`}
                      onClick={() => setSelectedStyle(selectedStyle === style ? "" : style)}
                    >
                      {style}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* アスペクト比選択 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">アスペクト比</label>
                <div className="flex flex-wrap gap-2">
                  {aspectRatioOptions.map((ratio) => (
                    <Badge
                      key={ratio}
                      variant={selectedAspectRatio === ratio ? "default" : "secondary"}
                      className={`cursor-pointer transition-all hover:scale-105 ${
                        selectedAspectRatio === ratio 
                          ? "bg-accent text-accent-foreground glow-effect" 
                          : `${glassCardStyles} hover:border-[var(--color-accent)]/50`
                      }`}
                      onClick={() => setSelectedAspectRatio(selectedAspectRatio === ratio ? "" : ratio)}
                    >
                      {ratio}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* 品質選択 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">品質</label>
                <div className="flex flex-wrap gap-2">
                  {qualityOptions.map((quality) => (
                    <Badge
                      key={quality}
                      variant={selectedQuality === quality ? "default" : "secondary"}
                      className={`cursor-pointer transition-all hover:scale-105 ${
                        selectedQuality === quality 
                          ? "bg-accent text-accent-foreground glow-effect" 
                          : `${glassCardStyles} hover:border-[var(--color-accent)]/50`
                      }`}
                      onClick={() => setSelectedQuality(selectedQuality === quality ? "" : quality)}
                    >
                      {quality}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {/* ムード選択 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">ムード</label>
                <div className="flex flex-wrap gap-2">
                  {moodOptions.map((mood) => (
                    <Badge
                      key={mood}
                      variant={selectedMood === mood ? "default" : "secondary"}
                      className={`cursor-pointer transition-all hover:scale-105 ${
                        selectedMood === mood 
                          ? "bg-accent text-accent-foreground glow-effect" 
                          : `${glassCardStyles} hover:border-[var(--color-accent)]/50`
                      }`}
                      onClick={() => setSelectedMood(selectedMood === mood ? "" : mood)}
                    >
                      {mood}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 実行 */}
        <Button onClick={handleGenerate} disabled={
          isGenerating || 
          !prompt.trim() || 
          (mode === "edit" && !selectedImageUrl && !selectedImage1) ||
          (mode === "mix" && (!selectedImageUrl && !selectedImage1) || !selectedImage2)
        } className="w-full" variant="hero" size="lg">
          {isGenerating ? (
            <>
              <Wand2 className="w-4 h-4 animate-spin" />
              実行中...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              画像を処理
            </>
          )}
        </Button>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            デモモードでは実際のAI生成は行われません
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
