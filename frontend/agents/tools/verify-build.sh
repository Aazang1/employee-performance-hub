#!/usr/bin/env bash

echo "=== Harness 验证：构建检查 ==="

cd "$(dirname "$0")/../.."

echo "1. 检查 Node 版本..."
node --version

echo "2. 安装依赖..."
npm install

echo "3. 运行构建..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ 构建成功"
  exit 0
else
  echo "❌ 构建失败"
  exit 1
fi