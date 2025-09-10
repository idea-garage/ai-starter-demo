import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DemoImageGenerator } from "./DemoImageGenerator";
import { DemoImageGallery } from "./DemoImageGallery";
import { DemoPublicGallery } from "./DemoPublicGallery";
import { useToast } from "@/hooks/use-toast";
import { Banana, LogOut, Image, Wand2, Users, Sparkles } from "lucide-react";
import { glassCardStyles } from "@/lib/ui-styles";
import { getAppName, getDemoBannerConfig } from "@/config/app";
import { useNavigate } from "react-router-dom";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

export const DemoMainApp = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const demoBannerConfig = getDemoBannerConfig();
  
  console.log('DemoMainApp rendered', { demoBannerConfig });
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [activeTab, setActiveTab] = useState("generate");
  const [generatorMode, setGeneratorMode] = useState<"standard" | "edit" | "mix">("standard");
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);

  // デモ用の初期画像データを読み込み
  useEffect(() => {
    // デモ用のサンプル画像を設定
    const demoImages: GeneratedImage[] = [
      {
        id: "demo-1",
        url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
        prompt: "A beautiful sunset over mountains",
        timestamp: new Date(Date.now() - 86400000), // 1日前
        isLiked: false,
        visibility: "public"
      },
      {
        id: "demo-2", 
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
        prompt: "Abstract digital art with vibrant colors",
        timestamp: new Date(Date.now() - 172800000), // 2日前
        isLiked: true,
        visibility: "community"
      },
      {
        id: "demo-3",
        url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop", 
        prompt: "Futuristic cityscape at night",
        timestamp: new Date(Date.now() - 259200000), // 3日前
        isLiked: false,
        visibility: "private"
      }
    ];
    setImages(demoImages);
  }, []);

  const handleImageGenerated = (image: GeneratedImage) => {
    setImages(prev => [image, ...prev]);
    setActiveTab("gallery");
    toast({
      title: "画像を生成しました！",
      description: "デモモードでは実際のAI生成は行われません",
    });
  };

  const handleToggleLike = (id: string) => {
    setImages(prev => prev.map(img => 
      img.id === id ? { ...img, isLiked: !img.isLiked } : img
    ));
    toast({
      title: "お気に入りを更新しました",
      description: "デモモードでは実際のデータベースは更新されません",
    });
  };

  const handleRemixImage = (image: GeneratedImage) => {
    setSelectedImageUrl(image.url);
    setGeneratorMode("edit");
    setActiveTab("generate");
    toast({
      title: "リミックスモードに切り替えました",
      description: "選択した画像を編集できます",
    });
  };

  const handleToggleVisibility = (id: string) => {
    setImages(prev => prev.map(img => {
      if (img.id === id) {
        const nextVisibility = 
          img.visibility === "private" ? "community" :
          img.visibility === "community" ? "public" : "private";
        return { ...img, visibility: nextVisibility };
      }
      return img;
    }));
    toast({
      title: "公開設定を変更しました",
      description: "デモモードでは実際の設定は保存されません",
    });
  };

  const handleDeleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
    toast({
      title: "画像を削除しました",
      description: "デモモードでは実際のファイルは削除されません",
    });
  };

  const handleLogout = () => {
    // デモモードでは単純にトーストを表示
    toast({
      title: "デモモード",
      description: "デモモードではログアウト機能は無効です",
    });
  };

  return (
    <div className="min-h-screen">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="min-h-screen">
        {/* Header */}
        <header className={`${glassCardStyles} border-b border-[var(--color-accent)]/30 sticky top-0 z-40`}>
          <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              {/* ロゴ部分 */}
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500">
                  <Banana className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h1 className="hidden sm:block text-xl sm:text-2xl font-bold gradient-text">
                  {getAppName()}
                </h1>
              </div>
              
              {/* デモバナー */}
              {demoBannerConfig.SHOW && (
                <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-yellow-100 border border-yellow-300 rounded-lg">
                  <Sparkles className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-yellow-800 font-medium">デモモード</span>
                </div>
              )}
              
              {/* ナビゲーションタブ */}
              <div className="hidden md:flex items-center gap-4">
                <TabsList className={`${glassCardStyles} p-1 grid grid-cols-3 w-80`}>
                  <TabsTrigger value="generate" className="flex items-center gap-2">
                    <Wand2 className="w-4 h-4" />
                    生成
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="flex items-center gap-2">
                    <Image className="w-4 h-4" />
                    ギャラリー
                  </TabsTrigger>
                  <TabsTrigger value="public" className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    公開作品
                  </TabsTrigger>
                </TabsList>
              </div>
              
              {/* モバイル用ナビゲーション */}
              <div className="md:hidden flex items-center gap-2">
                <TabsList className={`${glassCardStyles} p-1 grid grid-cols-3 w-32`}>
                  <TabsTrigger value="generate" className="p-2">
                    <Wand2 className="w-4 h-4" />
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="p-2">
                    <Image className="w-4 h-4" />
                  </TabsTrigger>
                  <TabsTrigger value="public" className="p-2">
                    <Users className="w-4 h-4" />
                  </TabsTrigger>
                </TabsList>
              </div>
              
              {/* 右側メニュー */}
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{images.length}</span>
                  <span>作品</span>
                </div>
                
                <Button variant="ghost" size="icon" onClick={handleLogout} title="ログアウト" className="w-8 h-8 sm:w-10 sm:h-10">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <TabsContent value="generate" className="space-y-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-4">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">素晴らしい作品を作りましょう</h2>
                <p className="text-muted-foreground text-xs sm:text-sm lg:text-base">
                  {getAppName()}のデモモードで機能をお試しください
                </p>
              </div>
              
              {/* 生成モード切替 */}
              <div className="flex gap-2 mb-4 w-full max-w-2xl mx-auto">
                <Button
                  variant={generatorMode === "standard" ? "hero" : "outline"}
                  size="sm"
                  onClick={() => setGeneratorMode("standard")}
                  className="flex-1"
                >
                  テキストから
                </Button>
                <Button
                  variant={generatorMode === "edit" ? "hero" : "outline"}
                  size="sm"
                  onClick={() => setGeneratorMode("edit")}
                  className="flex-1"
                >
                  画像編集
                </Button>
                <Button
                  variant={generatorMode === "mix" ? "hero" : "outline"}
                  size="sm"
                  onClick={() => setGeneratorMode("mix")}
                  className="flex-1"
                >
                  画像合成
                </Button>
              </div>
              
              <DemoImageGenerator 
                onImageGenerated={handleImageGenerated}
                mode={generatorMode}
                selectedImageUrl={selectedImageUrl || undefined}
                onClearRemixImage={() => setSelectedImageUrl(null)}
              />
            </div>
          </TabsContent>

          <TabsContent value="gallery">
            <DemoImageGallery 
              images={images}
              onToggleLike={handleToggleLike}
              onRemixImage={handleRemixImage}
              onToggleVisibility={handleToggleVisibility}
              onDeleteImage={handleDeleteImage}
            />
          </TabsContent>

          <TabsContent value="public">
            <DemoPublicGallery onRemixImage={handleRemixImage} />
          </TabsContent>
        </main>
      </Tabs>
    </div>
  );
};
