# AIアプリ　スターターキット　テンプレートアプリ（デモ版）

Nano Banana(Gemini 2.5 Flash Image)による画像生成プラグインのテンプレートアプリの「デモ版」です。

このアプリはデモ版となっており、実際のAPIキーやデータベース接続なしでアプリの機能を体験できます。

## 本体の主な機能

- **AI画像生成**: Gemini 2.5 Flash Imageによる高品質な画像生成
- **画像編集**: 既存画像の編集・リミックス機能
- **画像合成**: 複数画像の合成機能
- **マイギャラリー**: 個人作品の管理
- **コミュニティギャラリー**: ユーザー作品の共有・いいね機能
- **公開設定**: プライベート/コミュニティ/一般公開の切り替え

## 技術スタック

- **フロントエンド**: React + TypeScript + Vite
- **バックエンド**: Supabase (PostgreSQL + Edge Functions)
- **AI**: Gemini 2.5 Flash Image / 2.5 Flash Lite
- **認証**: Supabase Auth
- **ストレージ**: Supabase Storage
- **デプロイ**: Cloudflare Pages

## セットアップ

セットアップ手順は [SETUP.md](./docs/SETUP.md) をご覧ください。

## カスタマイズ

カスタマイズ方法については [CUSTOMIZATION.md](./docs/CUSTOMIZATION.md) をご覧ください。

## ライセンス

MIT License