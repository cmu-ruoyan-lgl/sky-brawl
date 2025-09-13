#!/bin/bash

echo "🚀 Telegram飞机大战快速部署脚本"
echo "=================================="

# 检查必要的工具
check_tool() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 未安装，请先安装 $1"
        return 1
    else
        echo "✅ $1 已安装"
        return 0
    fi
}

# 检查Node.js
if ! check_tool "node"; then
    echo "访问: https://nodejs.org/"
    exit 1
fi

# 检查npm
if ! check_tool "npm"; then
    exit 1
fi

echo ""
echo "📋 部署步骤："
echo "1. 创建Telegram Bot（如果还没有）"
echo "2. 部署服务器获取域名"
echo "3. 构建游戏文件"
echo "4. 重新部署包含游戏文件"
echo "5. 配置Bot"
echo ""

read -p "按Enter继续..."

# 第一步：检查Bot Token
echo ""
echo "🤖 第一步：检查Bot Token"
if [ ! -f .env ]; then
    cp env.example .env
    echo "📝 已创建.env文件"
fi

if grep -q "YOUR_BOT_TOKEN_HERE" .env; then
    echo "⚠️  请先在.env文件中设置你的BOT_TOKEN"
    echo "   获取方法：在Telegram中与@BotFather对话，发送/newbot"
    echo ""
    read -p "设置完成后按Enter继续..."
fi

# 第二步：部署服务器
echo ""
echo "🌐 第二步：部署服务器获取域名"

# 检查是否安装了Vercel
if check_tool "vercel"; then
    echo ""
    echo "选择部署平台："
    echo "1) Vercel (推荐，自动HTTPS)"
    echo "2) Heroku"
    read -p "请选择 (1-2): " choice
    
    case $choice in
        1)
            echo "🚀 使用Vercel部署..."
            cp package-server.json package.json
            echo "📦 安装依赖..."
            npm install
            
            echo "🌍 部署到Vercel..."
            vercel
            
            echo ""
            echo "✅ 部署完成！"
            echo "📝 请记录Vercel给你的域名（类似：https://your-app-name.vercel.app）"
            echo ""
            read -p "按Enter继续..."
            ;;
        2)
            echo "🚀 使用Heroku部署..."
            if ! check_tool "heroku"; then
                echo "请先安装Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli"
                exit 1
            fi
            
            echo "创建Heroku应用..."
            heroku create
            
            echo "设置环境变量..."
            heroku config:set BOT_TOKEN=$(grep BOT_TOKEN .env | cut -d'=' -f2)
            
            echo "部署到Heroku..."
            git add .
            git commit -m "Initial deployment"
            git push heroku main
            
            echo "✅ 部署完成！"
            echo "📝 请记录Heroku给你的域名（类似：https://your-app-name.herokuapp.com）"
            echo ""
            read -p "按Enter继续..."
            ;;
        *)
            echo "❌ 无效选择"
            exit 1
            ;;
    esac
else
    echo "📦 安装Vercel CLI..."
    npm install -g vercel
    echo "请重新运行此脚本"
    exit 1
fi

# 第三步：构建游戏
echo ""
echo "🎮 第三步：构建游戏"
echo "请在Cocos Creator中："
echo "1. 选择 项目 -> 构建发布"
echo "2. 选择 Web Mobile 平台"
echo "3. 构建路径设置为: build/web-mobile"
echo "4. 点击构建"
echo ""
read -p "构建完成后按Enter继续..."

# 检查构建文件是否存在
if [ ! -d "build/web-mobile" ]; then
    echo "❌ 未找到构建文件，请确保在Cocos Creator中正确构建"
    exit 1
fi

# 复制构建文件
echo "📁 复制构建文件..."
cp -r build/web-mobile/* ./

echo "✅ 构建文件已复制"

# 第四步：重新部署
echo ""
echo "🔄 第四步：重新部署包含游戏文件"

case $choice in
    1)
        echo "🚀 重新部署到Vercel..."
        vercel --prod
        ;;
    2)
        echo "🚀 重新部署到Heroku..."
        git add .
        git commit -m "Add game build files"
        git push heroku main
        ;;
esac

echo "✅ 重新部署完成！"

# 第五步：配置Bot
echo ""
echo "🤖 第五步：配置Bot"

# 获取域名
echo "请输入你的域名（如：https://your-app-name.vercel.app）:"
read -p "域名: " domain

# 设置环境变量并运行Bot配置脚本
export BOT_TOKEN=$(grep BOT_TOKEN .env | cut -d'=' -f2)
export WEB_APP_URL=$domain

echo "🔧 配置Bot命令和菜单..."
node telegram-bot-setup.js

echo ""
echo "🎉 部署完成！"
echo "=================================="
echo "📱 现在你可以："
echo "1. 在Telegram中搜索你的bot"
echo "2. 点击'开始游戏'按钮"
echo "3. 享受你的飞机大战游戏！"
echo ""
echo "🔗 Bot URL: $domain"
echo "📖 详细说明请查看 DEPLOYMENT.md"
echo ""
echo "✨ 祝你游戏愉快！🎮"
