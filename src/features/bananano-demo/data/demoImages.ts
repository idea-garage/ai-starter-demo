// デモ用画像データ
import heroBg from "@/assets/hero-bg.jpg";
import bgWind from "@/assets/bg-wind.jpg";
import bgSea from "@/assets/bg-sea.jpg";
import bgSky from "@/assets/bg-sky.jpg";
import bgAurora from "@/assets/bg-aurora.jpg";

export const demoImages = [
  heroBg,
  bgWind,
  bgSea,
  bgSky,
  bgAurora,
];

export const demoImageData = [
  {
    id: "demo-1",
    url: heroBg,
    prompt: "A beautiful sunset over mountains",
    timestamp: new Date(Date.now() - 86400000),
    likes: 12,
    isLiked: false,
    author: { name: "アーティスト1", avatar: "👨‍🎨" },
    featured: true
  },
  {
    id: "demo-2",
    url: bgWind,
    prompt: "Abstract digital art with vibrant colors",
    timestamp: new Date(Date.now() - 172800000),
    likes: 8,
    isLiked: true,
    author: { name: "アーティスト2", avatar: "👩‍🎨" },
    featured: true
  },
  {
    id: "demo-3",
    url: bgSea,
    prompt: "Futuristic cityscape at night",
    timestamp: new Date(Date.now() - 259200000),
    likes: 15,
    isLiked: false,
    author: { name: "アーティスト3", avatar: "👨‍💻" },
    featured: true
  },
  {
    id: "demo-4",
    url: bgSky,
    prompt: "Minimalist landscape painting",
    timestamp: new Date(Date.now() - 345600000),
    likes: 5,
    isLiked: false,
    author: { name: "アーティスト4", avatar: "👩‍💼" },
    featured: false
  },
  {
    id: "demo-5",
    url: bgAurora,
    prompt: "Cyberpunk street scene",
    timestamp: new Date(Date.now() - 432000000),
    likes: 20,
    isLiked: true,
    author: { name: "アーティスト5", avatar: "👨‍🚀" },
    featured: true
  }
];
