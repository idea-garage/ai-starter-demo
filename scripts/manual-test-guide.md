# 配布パッケージ自動動作確認ガイド

## 概要
配布パッケージの動作確認を自動で行うためのガイドです。
除外設定が正しく適用されているか、アプリケーションが正常に動作するかを自動テストで確認します。

## 自動テスト実行

### 1. デフォルト設定でテスト
```bash
./scripts/prepare-distribution.sh
```

### 2. -no-admin設定でテスト
```bash
./scripts/prepare-distribution.sh -no-admin
```

## 自動テストの内容

### ✅ 自動実行される項目
- [ ] 配布用zipファイルの作成
- [ ] 一時ディレクトリへの展開
- [ ] 依存関係のインストール
- [ ] Viteバイナリの確認
- [ ] ビルドテストの実行
- [ ] 開発サーバーの起動
- [ ] サーバー応答の確認
- [ ] 自動クリーンアップ

### ✅ 除外設定の自動確認
- [ ] 除外したファイルが存在しない
- [ ] 除外したプラグインが含まれていない
- [ ] ビルドが正常に完了する
- [ ] 開発サーバーが正常に起動する

## 配布設定

### 利用可能な設定

#### デフォルト設定（最小限）
```bash
./scripts/prepare-distribution.sh
```
**除外されるもの:**
- 商用プラグイン（Stripe決済、Resendメール）
- 管理画面（AppAdmin）
- 管理ユーザー管理プラグイン

#### -no-admin設定（管理画面以外）
```bash
./scripts/prepare-distribution.sh -no-admin
```
**除外されるもの:**
- 管理画面（AppAdmin）
- 管理ユーザー管理プラグイン

**含まれるもの:**
- 商用プラグイン（Stripe決済、Resendメール）

### 共通除外設定
```bash
# 全設定で除外されるもの
-x ".git/*"                    # Gitリポジトリ
-x "node_modules/*"            # 依存関係
-x "dist/*"                    # ビルド成果物
-x "scripts/*"                 # スクリプトファイル
-x "*.sh"                      # シェルスクリプト
-x ".env*"                     # 環境変数ファイル
-x "package-lock.json"         # ロックファイル
-x ".vscode/*"                 # VS Code設定
-x ".cursor/*"                 # Cursor設定
-x "supabase/schemas/*"        # Supabaseスキーマ
-x "supabase/seeds/*"          # Supabaseシード
-x "sugoude_copy/*"            # コピーディレクトリ
-x "src/plugins/design-system/*" # デザインシステム
```

## トラブルシューティング

### よくある問題

#### 1. ビルドエラー
```bash
# 依存関係を再インストール
rm -rf node_modules package-lock.json
npm install
```

#### 2. インポートエラー
```bash
# 除外したファイルを参照している箇所を確認
grep -r "appadmin" src/
grep -r "stripe-payment" src/
grep -r "resend-email" src/
```

#### 3. 開発サーバー起動エラー
```bash
# ポートが使用中の場合
lsof -ti:8080 | xargs kill -9
```

#### 4. 管理画面エラー
```bash
# App.tsxで管理画面のインポートがコメントアウトされているか確認
# 配布パッケージでは管理画面が除外されるため
```

## 自動テストスクリプト

### 完全自動テスト（推奨）
```bash
# デフォルト設定でテスト
./scripts/prepare-distribution.sh

# -no-admin設定でテスト
./scripts/prepare-distribution.sh -no-admin
```

### zip作成のみ
```bash
# zip作成のみ（テストなし）
./scripts/_prepare-distribution.sh
```

## 注意事項

1. **環境変数**: 配布パッケージには環境変数が含まれていません
2. **Supabase接続**: 環境変数未設定のため接続エラーは正常です
3. **管理画面**: 配布パッケージでは管理画面が除外されます
4. **商用プラグイン**: デフォルト設定では商用プラグインが除外されます
