# GitHub Pages 部署修复计划

## 问题分析
用户将 React 项目部署到 GitHub Pages 后页面全黑，主要原因是：
1. Webpack 构建时未正确配置 `publicPath`，导致资源路径在子目录部署时失效
2. 静态资源（JS/CSS）引用路径错误，浏览器无法加载

## 修复步骤

### 1. 修改 webpack.config.js
- 在 `output` 配置中添加 `publicPath: './'`，使所有资源使用相对路径
- 确保构建产物能在任意子目录下正常加载

### 2. 验证构建配置
- 检查 HtmlWebpackPlugin 配置是否正确注入脚本
- 确认 CopyWebpackPlugin 正确复制 assets 目录

### 3. 提供部署指南
- 说明如何在 GitHub Pages 正确部署
- 提醒用户确保仓库设置为 Public
- 说明 GitHub Pages 的分支选择（gh-pages 或 main/dist）

## 技术细节

### webpack.config.js 修改点
```javascript
output: {
  path: path.resolve(__dirname, 'dist'),
  filename: 'bundle.js',
  publicPath: './'  // 新增：使用相对路径
}
```

### 部署注意事项
1. 运行 `pnpm run build` 生成 dist 目录
2. 将 dist 目录内容推送到 GitHub 仓库
3. 在 GitHub 仓库 Settings > Pages 中选择正确的分支和文件夹
4. 如果使用自定义域名，需配置 CNAME 文件

## 预期结果
修复后，GitHub Pages 部署的页面应能正常显示所有内容，包括：
- Hero 区域
- Resume 简历
- Video Portfolio 作品集
- Skills Radar 技能雷达图
- Contact 联系方式
