#!/bin/bash
# src/ から app.js と page.html を作る。裏で働く側（worker.js）を先にまとめて、画面側に文字として埋め込む
set -e
cd "$(dirname "$0")/.."; E=./node_modules/.bin/esbuild; O="--bundle --minify --format=iife --target=es2019 --legal-comments=none --log-level=warning"
$E src/worker.js $O --outfile=src/worker.txt
$E src/main.js $O --loader:.txt=text --outfile=app.min.js
{ echo '/* three.js r188, MIT License, Copyright 2010-2026 three.js authors (https://threejs.org) */'; cat app.min.js; } > app.js
rm -f app.min.js src/worker.txt
sed 's#<script>/\*APP\*/</script>#<script src="__B__app.js"></script>#' src/page.html > page.html
