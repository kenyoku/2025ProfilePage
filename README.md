
# RPG Landing (Vite + React + Tailwind)

## セットアップ
```bash
npm install
npm run dev
```

ブラウザで http://localhost:5173 を開いてください。

## メール送信
- デフォルトは EmailJS デモ。実送信したい場合は `src/App.tsx` の先頭で EmailJS をアンコメントし、
  `SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY` を設定してください。
- Resend を使う場合は `emailProvider` を `resend` に変更し、`/api/contact` のバックエンドを用意してください。

## ビルド
```bash
npm run build
npm run preview
```
