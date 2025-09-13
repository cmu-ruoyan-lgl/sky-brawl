# 🚀 Telegram Mini App 部署指南

## 概述
这个指南将帮助你将Cocos Creator飞机大战游戏部署为Telegram Mini App。

## 第一步：创建Telegram Bot

1. **创建Bot**
   - 在Telegram中搜索 `@BotFather`
   - 发送 `/newbot` 命令
   - 设置bot名称和用户名
   - 保存Bot Token

2. **创建Mini App**
   - 发送 `/newapp` 命令给BotFather
   - 选择你的bot
   - 设置应用信息：
     - 标题：飞机大战
     - 描述：经典的飞机大战游戏
     - 图标：上传游戏图标
     - Web App URL：暂时设置为 `https://example.com`（稍后更新）

## 第二步：部署服务器（获取域名）

### 选项1：使用Vercel（推荐，自动获取域名）

1. **安装Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **创建vercel.json配置**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "telegram-bot-server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "telegram-bot-server.js"
       }
     ],
     "env": {
       "BOT_TOKEN": "@bot-token",
       "WEB_APP_URL": "@web-app-url"
     }
   }
   ```

3. **首次部署（获取域名）**
   ```bash
   # 复制服务器配置
   cp package-server.json package.json
   
   # 部署到Vercel
   vercel
   
   # 记住Vercel给你的域名，类似：https://your-app-name.vercel.app
   ```

4. **设置环境变量**
   ```bash
   # 在Vercel Dashboard中设置环境变量：
   # BOT_TOKEN = 你的Bot_Token
   # WEB_APP_URL = https://your-app-name.vercel.app
   
   # 或者使用命令行：
   vercel env add BOT_TOKEN
   vercel env add WEB_APP_URL
   ```

### 选项2：使用Heroku（自动获取域名）

1. **安装Heroku CLI**
2. **创建Heroku应用**
   ```bash
   heroku create your-app-name
   # 记住Heroku给你的域名：https://your-app-name.herokuapp.com
   ```

3. **设置环境变量**
   ```bash
   heroku config:set BOT_TOKEN=你的Bot_Token
   heroku config:set WEB_APP_URL=https://your-app-name.herokuapp.com
   ```

4. **部署**
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push heroku main
   ```

## 第三步：构建游戏

1. **在Cocos Creator中构建**
   ```
   1. 打开Cocos Creator项目
   2. 选择 项目 -> 构建发布
   3. 选择 Web Mobile 平台
   4. 构建路径设置为: build/web-mobile
   5. 点击构建
   ```

2. **复制构建文件到服务器**
   ```bash
   # 将构建文件复制到项目根目录
   cp -r build/web-mobile/* ./
   
   # 提交到git（如果使用git部署）
   git add .
   git commit -m "Add game build files"
   ```

## 第四步：重新部署服务器（包含游戏文件）

### 使用Vercel（推荐）

```bash
# 重新部署到Vercel（包含游戏文件）
vercel --prod
```

### 使用Heroku

```bash
# 推送包含游戏文件的更新
git push heroku main
```

### 使用自己的服务器

```bash
# 重启服务器
pm2 restart telegram-game
```

## 第五步：设置Bot（使用获取到的域名）

1. **设置Bot命令和菜单**
   ```bash
   # 设置环境变量（使用第二步获取的域名）
   export BOT_TOKEN=你的Bot_Token
   export WEB_APP_URL=https://your-app-name.vercel.app  # 或你的Heroku域名
   
   # 运行设置脚本
   node telegram-bot-setup.js
   ```

2. **更新Web App URL**
   - 在Telegram中与@BotFather对话
   - 发送 `/editapp` 命令
   - 选择你的bot
   - 更新Web App URL为你的实际域名（如：https://your-app-name.vercel.app）

## 第六步：测试

1. **在Telegram中测试**
   - 搜索你的bot
   - 点击"开始游戏"按钮
   - 验证游戏是否正常加载

2. **检查功能**
   - 游戏控制是否正常
   - 分数保存是否工作
   - 返回按钮是否正常

## 故障排除

### 常见问题

1. **游戏无法加载**
   - 检查HTTPS证书是否有效
   - 确认服务器正在运行
   - 查看浏览器控制台错误

2. **Telegram按钮不工作**
   - 检查Bot Token是否正确
   - 确认Web App URL设置正确
   - 验证telegram-config.js是否正确加载

3. **分数无法保存**
   - 检查服务器API是否正常
   - 确认数据库连接（如果使用）
   - 查看服务器日志

### 调试技巧

1. **本地测试**
   ```bash
   # 使用ngrok创建HTTPS隧道
   npm install -g ngrok
   ngrok http 3000
   ```

2. **查看日志**
   ```bash
   # 如果使用PM2
   pm2 logs telegram-game
   
   # 如果使用Heroku
   heroku logs --tail
   ```

## 高级功能

### 添加排行榜

1. **数据库设置**
   - 安装PostgreSQL或MongoDB
   - 创建用户和分数表

2. **API实现**
   - 修改telegram-bot-server.js
   - 添加数据库操作

### 多语言支持

1. **检测用户语言**
   ```javascript
   const user = window.Telegram.WebApp.initDataUnsafe.user;
   const language = user.language_code;
   ```

2. **本地化游戏文本**
   - 创建语言文件
   - 动态加载对应语言

## 安全注意事项

1. **验证Telegram数据**
   - 在生产环境中启用数据验证
   - 使用HTTPS传输

2. **防止作弊**
   - 服务器端验证分数
   - 设置合理的时间限制

3. **隐私保护**
   - 不要存储敏感用户信息
   - 遵守Telegram的使用条款

## 性能优化

1. **资源优化**
   - 压缩图片和音频
   - 使用CDN加速

2. **缓存策略**
   - 设置适当的缓存头
   - 使用Service Worker

## 监控和维护

1. **设置监控**
   - 使用Uptime Robot监控服务
   - 设置错误日志收集

2. **定期更新**
   - 更新依赖包
   - 修复安全漏洞

---

## 联系支持

如果在部署过程中遇到问题，请：
1. 查看本文档的故障排除部分
2. 检查服务器和Telegram Bot日志
3. 参考Telegram Bot API文档
4. 在相关社区寻求帮助

祝你部署成功！🎮✨
