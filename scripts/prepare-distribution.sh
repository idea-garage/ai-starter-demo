#!/bin/bash

# デモアプリ配布準備スクリプト
# シンプルな配布用zip作成
#
# 実行方法:
# 1. npm run prepare-dist
# 2. または直接実行: ./scripts/prepare-distribution.sh

set -e

echo "🚀 デモアプリの配布準備を開始します..."

# 基本設定
DIST_DIR="../output"
PROJECT_NAME=$(basename "$PWD")
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
ZIP_NAME="$DIST_DIR/${PROJECT_NAME}-${TIMESTAMP}.zip"

# 出力ディレクトリを作成
mkdir -p "$DIST_DIR"

# Git情報を完全にクリーンアップ
echo "🧹 Git情報をクリーンアップ中..."
if [ -d ".git" ]; then
    echo "⚠️  .gitディレクトリを一時的に削除します..."
    mv .git .git_backup
fi

# 配布用zipを作成
echo "📦 配布用zipを作成中..."
zip -r "$ZIP_NAME" . \
    -x ".git" \
    -x ".git/*" \
    -x ".git/" \
    -x ".git_backup/*" \
    -x "node_modules/*" \
    -x "dist/*" \
    -x "*.log" \
    -x ".DS_Store" \
    -x "scripts/*" \
    -x "*.sh" \
    -x ".env" \
    -x ".env.*" \
    -x "bun.lockb" \
    -x "package-lock.json" \
    -x "*.local" \
    -x ".vscode/*" \
    -x ".cursor/*" \
    -x ".idea/*" \
    -x ".dev/*" \
    -x ".gitattributes" \
    -x "**/.git/**" \
    -x "**/.gitattributes"

# Git情報を復元
if [ -d ".git_backup" ]; then
    echo "🔄 Git情報を復元中..."
    mv .git_backup .git
fi

echo "✅ zipファイルを作成しました: $ZIP_NAME"
echo "📁 ファイルサイズ: $(du -h "$ZIP_NAME" | cut -f1)"

echo ""
echo "🎉 配布準備が完了しました！"
echo "📦 配布パッケージ: $ZIP_NAME"
echo ""
echo "📋 配布パッケージの内容:"
echo "  - デモ機能のみのシンプルなアプリ"
echo "  - Supabase依存関係なし"
echo "  - 認証機能なし"
echo "  - プラグイン機能なし"
echo "  - GitHubリモート情報なし（クリーンアップ済み）"
echo ""
echo "🚀 使用方法:"
echo "  1. zipファイルを解凍"
echo "  2. npm install"
echo "  3. npm run dev"
echo "  4. http://localhost:5173 でアクセス"
