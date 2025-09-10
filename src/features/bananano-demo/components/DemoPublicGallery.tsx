import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Download, Share2, Shuffle, Globe, Users, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { demoImageData } from "../data/demoImages";

interface UserSharedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  likes: number;
  isLiked: boolean;
  author: {
    name: string;
    avatar: string;
  };
  featured: boolean;
}

interface DemoPublicGalleryProps {
  onRemixImage: (image: any) => void;
}

export const DemoPublicGallery = ({ onRemixImage }: DemoPublicGalleryProps) => {
  const [userImages, setUserImages] = useState<UserSharedImage[]>([]);
  const [featuredImages, setFeaturedImages] = useState<UserSharedImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const { toast } = useToast();

  // デモ用のサンプル画像データ（ローカル画像を使用）
  const demoImages: UserSharedImage[] = demoImageData.map((img, index) => ({
    ...img,
    id: `demo-public-${index + 1}`,
    likes: img.likes || Math.floor(Math.random() * 20) + 1,
    isLiked: Math.random() > 0.5,
    author: { 
      name: `アーティスト${index + 1}`, 
      avatar: ["👨‍🎨", "👩‍🎨", "👨‍💻", "👩‍💼", "👨‍🚀", "👩‍🎭"][index] || "👨‍🎨"
    },
    featured: img.featured || Math.random() > 0.3
  }));

  useEffect(() => {
    // デモ用の即座ロード（遅延なし）
    setLoading(true);
    setUserImages(demoImages);
    setFeaturedImages(demoImages.filter(img => img.featured));
    setLoading(false);
  }, []);

  const handleToggleLike = (imageId: string) => {
    setUserImages(prev => prev.map(img => 
      img.id === imageId ? { ...img, isLiked: !img.isLiked, likes: img.isLiked ? img.likes - 1 : img.likes + 1 } : img
    ));
    setFeaturedImages(prev => prev.map(img => 
      img.id === imageId ? { ...img, isLiked: !img.isLiked, likes: img.isLiked ? img.likes - 1 : img.likes + 1 } : img
    ));
    
    toast({
      title: "いいねを更新しました",
      description: "デモモードでは実際のデータベースは更新されません",
    });
  };

  const handleDownload = async (image: UserSharedImage) => {
    try {
      const response = await fetch(image.url);
      const blob = await response.blob();
      const imageData = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      
      const link = document.createElement('a');
      link.href = imageData;
      link.download = `bananano-demo-${image.id}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "ダウンロード完了",
        description: "デモ画像をダウンロードしました",
      });
    } catch (error) {
      toast({
        title: "ダウンロードエラー",
        description: "画像のダウンロードに失敗しました",
        variant: "destructive",
      });
    }
  };

  const handleShare = (image: UserSharedImage) => {
    toast({
      title: "リンクをコピーしました！",
      description: "デモ画像の共有リンクがクリップボードにコピーされました",
    });
  };

  const displayImages = featuredImages.length > 0 ? featuredImages : userImages.slice(0, 3);
  const badgeText = featuredImages.length > 0 ? "注目の作品のみ表示中" : "最新の作品を表示中";

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="glass-card p-8 max-w-md mx-auto">
          <Loader2 className="w-8 h-8 mx-auto mb-4 animate-spin text-accent" />
          <h3 className="text-xl font-semibold mb-2">作品を読み込み中...</h3>
          <p className="text-muted-foreground">
            デモモードでサンプル作品を準備しています
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ヘッダー */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">コミュニティギャラリー</h2>
        <p className="text-muted-foreground mb-6">
          他のユーザーがシェアした素晴らしい作品をご覧ください
        </p>
        
        <div className="flex items-center justify-center gap-4 mb-6">
          <Badge variant="secondary" className="glass-card">
            <Sparkles className="w-3 h-3 mr-1" />
            デモモード
          </Badge>
          <Badge variant="outline" className="glass-card">
            {badgeText}
          </Badge>
        </div>
      </div>

      {/* フィルター */}
      <div className="flex justify-center">
        <Button
          variant={showLikedOnly ? "default" : "outline"}
          onClick={() => setShowLikedOnly(!showLikedOnly)}
          className="glass-card"
        >
          <Heart className="w-4 h-4 mr-2" />
          {showLikedOnly ? "全て表示" : "いいねのみ"}
        </Button>
      </div>

      {/* 作品一覧 */}
      {displayImages.length === 0 ? (
        <div className="text-center py-12">
          <div className="glass-card p-8 max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">まだ作品がありません</h3>
            <p className="text-muted-foreground">
              デモモードでサンプル作品を表示しています
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayImages
            .filter(img => !showLikedOnly || img.isLiked)
            .map((image) => (
            <Card 
              key={image.id} 
              className="glass-card border-accent/30 group overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.prompt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* 注目作品バッジ */}
                {image.featured && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-yellow-500/90 text-white border-yellow-400">
                      ⭐ 注目
                    </Badge>
                  </div>
                )}

                {/* オーバーレイ */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="glass"
                        onClick={() => handleToggleLike(image.id)}
                      >
                        <Heart 
                          className={`w-4 h-4 ${
                            image.isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                          }`} 
                        />
                      </Button>
                      <Button
                        size="icon"
                        variant="glass"
                        onClick={() => handleDownload(image)}
                      >
                        <Download className="w-4 h-4 text-white" />
                      </Button>
                      <Button
                        size="icon"
                        variant="glass"
                        onClick={() => handleShare(image)}
                      >
                        <Share2 className="w-4 h-4 text-white" />
                      </Button>
                      <Button
                        size="icon"
                        variant="glass"
                        onClick={() => onRemixImage(image)}
                      >
                        <Shuffle className="w-4 h-4 text-white" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium">{image.author.name}</span>
                  <span className="text-lg">{image.author.avatar}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {image.prompt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{image.timestamp.toLocaleDateString()}</span>
                  <div className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    <span>{image.likes}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* デモモード説明 */}
      <div className="text-center">
        <div className="glass-card p-4 max-w-2xl mx-auto">
          <p className="text-sm text-muted-foreground">
            デモモードでは実際のコミュニティ作品ではなく、サンプル画像を表示しています。
            実際のアプリケーションでは、ユーザーがシェアした作品が表示されます。
          </p>
        </div>
      </div>
    </div>
  );
};
