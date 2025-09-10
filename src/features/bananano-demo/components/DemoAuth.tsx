import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Banana, Sparkles } from "lucide-react";
import { getAppName, getAppDescription, getDemoModeConfig } from "@/config/app";
import { useNavigate } from "react-router-dom";

export const DemoAuth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const demoConfig = getDemoModeConfig();

  const handleDemoLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // デモ用のログイン処理（実際のAPIは呼ばない）
    setTimeout(() => {
      setIsLoading(false);
      navigate("/demo");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* デモバナー */}
        {demoConfig.SHOW_DEMO_BANNER && (
          <div className="mb-6 p-3 bg-yellow-100 border border-yellow-300 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2 text-yellow-800">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">{demoConfig.DEMO_BANNER_TEXT}</span>
            </div>
          </div>
        )}

        <Card className="glass-card border-accent/30">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500">
                <Banana className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">{getAppName()}</h1>
            </div>
            <p className="text-muted-foreground text-sm">
              {getAppDescription()}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleDemoLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="demo@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">パスワード</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="任意のパスワード"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? "ログイン中..." : "デモモードでログイン"}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">
                デモモードでは実際の認証は行われません
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
