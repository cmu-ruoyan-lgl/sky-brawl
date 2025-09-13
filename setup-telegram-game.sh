#!/bin/bash

echo "🚀 Telegram飞机大战游戏部署脚本"
echo "=================================="

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js未安装，请先安装Node.js"
    echo "访问: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js已安装: $(node --version)"

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ npm未安装"
    exit 1
fi

echo "✅ npm已安装: $(npm --version)"

# 创建环境变量文件
if [ ! -f .env ]; then
    echo "📝 创建环境变量文件..."
    cp env.example .env
    echo "⚠️  请编辑 .env 文件，填入你的Bot Token和域名"
    echo "   1. BOT_TOKEN=你的Telegram Bot Token"
    echo "   2. WEB_APP_URL=https://你的域名.com"
    echo ""
    read -p "按Enter继续，或按Ctrl+C退出编辑.env文件..."
fi

# 安装依赖
echo "📦 安装服务器依赖..."
cp package-server.json package.json
npm install

# 创建构建目录
echo "📁 创建构建目录..."
mkdir -p build/web-mobile

echo ""
echo "🎯 下一步操作："
echo "1. 在Cocos Creator中构建Web Mobile版本到 build/web-mobile 目录"
echo "2. 编辑 .env 文件，设置你的Bot Token和域名"
echo "3. 运行 'npm start' 启动服务器"
echo "4. 运行 'node telegram-bot-setup.js' 配置Bot"
echo ""
echo "📖 详细说明请查看 DEPLOYMENT.md 文件"
echo ""
echo "✨ 准备就绪！"
