import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Banana } from "lucide-react";
import NotFound from "@/components/NotFound";
import { DemoMainApp } from "@/features/bananano-demo/components/DemoMainApp";

export const AppRoutes = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Banana className="w-12 h-12 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">デモアプリを読み込み中...</p>
        </div>
      </div>
    }>
      <Routes>
        <Route path="/" element={<DemoMainApp />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
