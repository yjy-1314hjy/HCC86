#!/bin/bash

# GitHub Pages 自动部署脚本
# 使用方法: bash deploy.sh

echo "========================================="
echo "  GitHub Pages 自动部署脚本"
echo "========================================="
echo ""

# 检查 dist 目录是否存在
if [ ! -d "dist" ]; then
    echo "正在构建项目..."
    # 尝试使用 pnpm，如果失败则使用 npm
    if command -v pnpm &> /dev/null; then
        pnpm run build
    else
        npm run build
    fi
    if [ $? -ne 0 ]; then
        echo "❌ 构建失败，请检查错误信息"
        exit 1
    fi
    echo "✅ 构建成功"
else
    echo "⚠️  dist 目录已存在，跳过构建"
fi

echo ""
echo "正在初始化 git 仓库..."
git init
git add dist/
git commit -m "Deploy to GitHub Pages"

echo ""
echo "========================================="
echo "  部署准备完成！"
echo "========================================="
echo ""
echo "接下来请手动执行以下步骤："
echo ""
echo "1. 在 GitHub 创建新仓库（或使用现有仓库）"
echo "   仓库名建议: HCC86"
echo ""
echo "2. 将本地仓库关联到 GitHub："
echo "   git remote add origin https://github.com/yjy-1314hjy/HCC86.git"
echo ""
echo "3. 推送到 gh-pages 分支："
echo "   git subtree push --prefix dist origin gh-pages"
echo ""
echo "4. 在 GitHub 仓库 Settings > Pages 中："
echo "   - Source 选择: Deploy from a branch"
echo "   - Branch 选择: gh-pages / root"
echo "   - 点击 Save"
echo ""
echo "5. 等待几分钟后访问："
echo "   https://yjy-1314hjy.github.io/HCC86/"
echo ""
echo "========================================="
