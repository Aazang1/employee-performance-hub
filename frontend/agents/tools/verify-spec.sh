#!/usr/bin/env bash

echo "=== Harness 验证：规格覆盖检查 ==="

cd "$(dirname "$0")/../.."

echo "1. 检查 specs/ 目录是否存在..."
if [ -d "specs/" ]; then
  echo "✅ specs/ 目录存在"
else
  echo "❌ specs/ 目录缺失"
  exit 1
fi

echo "2. 检查 system.md 是否存在..."
if [ -f "specs/system.md" ]; then
  echo "✅ specs/system.md 存在"
else
  echo "❌ specs/system.md 缺失"
  exit 1
fi

echo "3. 检查页面规格..."
PAGES=$(ls specs/pages/ 2>/dev/null | wc -l)
echo "✅ 找到 $PAGES 个页面规格"

echo "4. 检查场景文件..."
SCENARIOS=$(ls specs/scenarios/ 2>/dev/null | wc -l)
echo "✅ 找到 $SCENARIOS 个场景文件"

echo "5. 验证构建..."
npm run build > /dev/null 2>&1
if [ $? -eq 0 ]; then
  echo "✅ 构建验证通过"
else
  echo "❌ 构建验证失败"
  exit 1
fi

echo ""
echo "=== 所有检查通过！ ==="
exit 0