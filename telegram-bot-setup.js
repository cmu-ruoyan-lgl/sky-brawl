// Telegram Bot 设置脚本
// 这个脚本帮助你设置Telegram Bot的命令和菜单

const https = require('https');

class TelegramBotSetup {
    constructor(botToken) {
        this.botToken = botToken;
        this.baseUrl = `https://api.telegram.org/bot${botToken}`;
    }

    // 发送API请求
    async makeRequest(method, data = {}) {
        return new Promise((resolve, reject) => {
            const postData = JSON.stringify(data);
            
            const options = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(postData)
                }
            };

            const req = https.request(`${this.baseUrl}/${method}`, options, (res) => {
                let responseData = '';
                
                res.on('data', (chunk) => {
                    responseData += chunk;
                });
                
                res.on('end', () => {
                    try {
                        const result = JSON.parse(responseData);
                        if (result.ok) {
                            resolve(result.result);
                        } else {
                            reject(new Error(result.description));
                        }
                    } catch (error) {
                        reject(error);
                    }
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            req.write(postData);
            req.end();
        });
    }

    // 设置Bot命令
    async setCommands() {
        const commands = [
            { command: 'start', description: '开始游戏' },
            { command: 'game', description: '打开飞机大战游戏' },
            { command: 'help', description: '显示帮助信息' },
            { command: 'leaderboard', description: '查看排行榜' }
        ];

        try {
            const result = await this.makeRequest('setMyCommands', { commands });
            console.log('Bot命令设置成功:', result);
        } catch (error) {
            console.error('设置Bot命令失败:', error.message);
        }
    }

    // 设置菜单按钮
    async setMenuButton(webAppUrl) {
        const menuButton = {
            type: 'web_app',
            text: '🚀 飞机大战',
            web_app: {
                url: webAppUrl
            }
        };

        try {
            const result = await this.makeRequest('setChatMenuButton', { menu_button: menuButton });
            console.log('菜单按钮设置成功:', result);
        } catch (error) {
            console.error('设置菜单按钮失败:', error.message);
        }
    }

    // 设置Web App
    async setWebApp(webAppUrl) {
        try {
            // 删除现有的Web App
            await this.makeRequest('deleteWebhook');
            
            // 设置新的Web App
            const webApp = {
                type: 'web_app',
                text: '🎮 开始游戏',
                web_app: {
                    url: webAppUrl
                }
            };

            console.log('Web App URL已设置:', webAppUrl);
            console.log('请在Telegram中测试你的游戏！');
            
        } catch (error) {
            console.error('设置Web App失败:', error.message);
        }
    }

    // 获取Bot信息
    async getBotInfo() {
        try {
            const result = await this.makeRequest('getMe');
            console.log('Bot信息:', {
                id: result.id,
                username: result.username,
                first_name: result.first_name
            });
            return result;
        } catch (error) {
            console.error('获取Bot信息失败:', error.message);
        }
    }
}

// 使用示例
async function setupBot() {
    const botToken = process.env.BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE';
    const webAppUrl = process.env.WEB_APP_URL || 'https://your-domain.com';
    
    if (botToken === 'YOUR_BOT_TOKEN_HERE') {
        console.log('请设置环境变量 BOT_TOKEN 或在代码中直接设置');
        console.log('获取Bot Token: 在Telegram中与@BotFather对话，发送/newbot');
        return;
    }

    const bot = new TelegramBotSetup(botToken);
    
    console.log('开始设置Telegram Bot...');
    
    // 获取Bot信息
    await bot.getBotInfo();
    
    // 设置命令
    await bot.setCommands();
    
    // 设置菜单按钮
    await bot.setMenuButton(webAppUrl);
    
    // 设置Web App
    await bot.setWebApp(webAppUrl);
    
    console.log('Bot设置完成！');
}

// 如果直接运行此脚本
if (require.main === module) {
    setupBot().catch(console.error);
}

module.exports = TelegramBotSetup;
