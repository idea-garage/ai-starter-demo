import { Routes, Route, Navigate } from "react-router-dom";
import { DemoMainApp } from "./DemoMainApp";
import { DemoAuth } from "./DemoAuth";
import { getDemoModeConfig } from "@/config/app";

const DemoApp = () => {
  const demoConfig = getDemoModeConfig();
  
  console.log('DemoApp rendered', { demoConfig });

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/demo" replace />} />
      <Route path="/demo" element={<DemoMainApp />} />
      <Route path="/auth" element={<DemoAuth />} />
    </Routes>
  );
};

export default DemoApp;
