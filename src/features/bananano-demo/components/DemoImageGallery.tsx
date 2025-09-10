import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Heart, Download, Share2, Trash2, Shuffle, Globe, Lock, Users, Filter, Maximize, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface DemoImageGalleryProps {
  images: GeneratedImage[];
  onToggleLike: (id: string) => void;
  onRemixImage: (image: GeneratedImage) => void;
  onToggleVisibility?: (id: string) => void;
  onDeleteImage?: (id: string) => void;
}

export const DemoImageGallery = ({ 
  images, 
  onToggleLike, 
  onRemixImage, 
  onToggleVisibility, 
  onDeleteImage 
}: DemoImageGalleryProps) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredImages = showLikedOnly ? images.filter(img => img.isLiked) : images;

  const handleDownload = async (image: GeneratedImage) => {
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

  const handleShare = (image: GeneratedImage) => {
    toast({
      title: "リンクをコピーしました！",
      description: "デモ画像の共有リンクがクリップボードにコピーされました",
    });
  };

  const handleCycleVisibility = (image: GeneratedImage) => {
    if (!onToggleVisibility) return;
    
    const visibilityOrder: ("private" | "community" | "public")[] = ["private", "community", "public"];
    const currentIndex = visibilityOrder.indexOf(image.visibility);
    const nextIndex = (currentIndex + 1) % visibilityOrder.length;
    const newVisibility = visibilityOrder[nextIndex];
    
    onToggleVisibility(image.id);
    
    const visibilityLabels = {
      private: "プライベート",
      community: "コミュニティ限定", 
      public: "一般公開"
    };
    
    toast({
      title: `${visibilityLabels[newVisibility]}に変更しました`,
      description: "デモモードでは実際の設定は保存されません",
    });
  };

  const handleDeleteConfirm = async (imageId: string) => {
    if (onDeleteImage) {
      onDeleteImage(imageId);
    }
    setDeleteConfirmId(null);
  };

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="glass-card p-8 max-w-md mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
            <Shuffle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">まだ画像がありません</h3>
          <p className="text-muted-foreground">
            デモモードで最初の画像を生成してみましょう！
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-2xl font-bold">あなたの作品</h2>
        <div className="flex items-center gap-2">
          <Button
            variant={showLikedOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowLikedOnly(!showLikedOnly)}
            className="glass-card text-xs sm:text-sm"
          >
            <Filter className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">{showLikedOnly ? "全て表示" : "お気に入りのみ"}</span>
            <span className="sm:hidden">{showLikedOnly ? "全て" : "お気に入り"}</span>
          </Button>
          <Badge variant="secondary" className="glass-card text-xs sm:text-sm">
            <Sparkles className="w-3 h-3 mr-1" />
            デモ
          </Badge>
          <Badge variant="secondary" className="glass-card text-xs sm:text-sm">
            {showLikedOnly ? `${filteredImages.length} / ` : ""}{images.length} 枚
          </Badge>
        </div>
      </div>

      {filteredImages.length === 0 && showLikedOnly ? (
        <div className="text-center py-12">
          <div className="glass-card p-8 max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-red-400 to-pink-500 flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">お気に入りの画像がありません</h3>
            <p className="text-muted-foreground">
              画像にハートマークを付けてお気に入りに追加しましょう！
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
          <Card 
            key={image.id} 
            className="glass-card border-accent/30 group overflow-hidden"
            onMouseEnter={() => setHoveredImage(image.id)}
            onMouseLeave={() => setHoveredImage(null)}
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={image.url}
                alt={image.prompt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              
              {/* Visibility indicator */}
              <div className="absolute top-2 right-2">
                <Badge 
                  variant={image.visibility === "private" ? "secondary" : "default"}
                  className={`${
                    image.visibility === "private"
                      ? "glass-card border-muted"
                      : image.visibility === "community" 
                      ? "bg-blue-500/90 text-white border-blue-400"
                      : "bg-primary/90 text-white border-primary"
                  }`}
                >
                  {image.visibility === "private" ? (
                    <>
                      <Lock className="w-3 h-3 mr-1" />
                      非公開
                    </>
                  ) : image.visibility === "community" ? (
                    <>
                      <Users className="w-3 h-3 mr-1" />
                      コミュニティ
                    </>
                  ) : (
                    <>
                      <Globe className="w-3 h-3 mr-1" />
                      一般公開
                    </>
                  )}
                </Badge>
              </div>

              {/* Overlay on hover */}
              <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
                hoveredImage === image.id ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={() => onToggleLike(image.id)}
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
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={() => setFullscreenImage(image.url)}
                    >
                      <Maximize className="w-4 h-4 text-white" />
                    </Button>
                    {onToggleVisibility && (
                      <Button
                        size="icon"
                        variant="glass"
                        onClick={() => handleCycleVisibility(image)}
                        title="公開設定を変更"
                      >
                        {image.visibility === "private" ? (
                          <Lock className="w-4 h-4 text-white" />
                        ) : image.visibility === "community" ? (
                          <Users className="w-4 h-4 text-white" />
                        ) : (
                          <Globe className="w-4 h-4 text-white" />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
                
                {/* Delete button - bottom right with glass variant */}
                {onDeleteImage && (
                  <div className="absolute bottom-2 right-2">
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteConfirmId(image.id);
                      }}
                      title="画像を削除"
                    >
                      <Trash2 className="w-4 h-4 text-white" />
                    </Button>
                  </div>
                )}
              </div>

            </div>

            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {image.prompt}
              </p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{image.timestamp.toLocaleDateString()}</span>
                <div className="flex items-center gap-1">
                  {image.isLiked && (
                    <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        </div>
      )}

      {/* Fullscreen Modal */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in backdrop-blur-sm"
          onClick={() => setFullscreenImage(null)}
        >
          <div className="relative w-full h-full flex items-center justify-center animate-scale-in">
            <img
              src={fullscreenImage}
              alt="Fullscreen view"
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl transition-smooth"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-6 right-6 text-white/80 hover:text-white hover:bg-white/10 transition-smooth backdrop-blur-sm border border-white/20 rounded-full w-12 h-12"
            onClick={() => setFullscreenImage(null)}
          >
            <span className="text-xl">×</span>
          </Button>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirmId !== null} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent className="glass-card border-accent/30">
          <AlertDialogHeader>
            <AlertDialogTitle>画像を削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              デモモードでは実際のファイルは削除されません。表示から削除されます。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteConfirmId(null)}>
              キャンセル
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => deleteConfirmId && handleDeleteConfirm(deleteConfirmId)}
              className="bg-red-500 hover:bg-red-600"
            >
              削除する
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
