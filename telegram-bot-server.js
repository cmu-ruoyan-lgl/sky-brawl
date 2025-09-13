const express = require('express');
const path = require('path');
const https = require('https');
const fs = require('fs');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, 'build/web-mobile')));

// 验证Telegram WebApp数据
function validateTelegramData(data, botToken) {
    const secretKey = crypto.createHash('sha256').update(botToken).digest();
    const { hash, ...dataToCheck } = data;
    
    const dataCheckString = Object.keys(dataToCheck)
        .sort()
        .map(key => `${key}=${dataToCheck[key]}`)
        .join('\n');
    
    const hmac = crypto.createHmac('sha256', secretKey)
        .update(dataCheckString)
        .digest('hex');
    
    return hmac === hash;
}

// 处理游戏分数保存
app.post('/api/save-score', (req, res) => {
    try {
        const { initData, score, highestScore } = req.body;
        
        // 验证Telegram数据（在生产环境中）
        // if (!validateTelegramData(initData, process.env.BOT_TOKEN)) {
        //     return res.status(401).json({ error: 'Invalid data' });
        // }
        
        console.log(`保存分数: ${score}, 最高分: ${highestScore}`);
        
        // 这里可以保存到数据库
        // 目前只是记录到控制台
        
        res.json({ success: true, message: '分数保存成功' });
    } catch (error) {
        console.error('保存分数错误:', error);
        res.status(500).json({ error: '服务器错误' });
    }
});

// 获取排行榜
app.get('/api/leaderboard', (req, res) => {
    // 这里应该从数据库获取排行榜数据
    const leaderboard = [
        { username: '玩家1', score: 1000 },
        { username: '玩家2', score: 950 },
        { username: '玩家3', score: 900 }
    ];
    
    res.json({ leaderboard });
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 所有其他请求都返回游戏页面
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'build/web-mobile/index.html'));
});

// 启动服务器
if (process.env.NODE_ENV === 'production') {
    // 生产环境使用HTTPS
    const options = {
        key: fs.readFileSync('path/to/private-key.pem'),
        cert: fs.readFileSync('path/to/certificate.pem')
    };
    
    https.createServer(options, app).listen(PORT, () => {
        console.log(`Telegram游戏服务器运行在 https://localhost:${PORT}`);
    });
} else {
    // 开发环境使用HTTP
    app.listen(PORT, () => {
        console.log(`Telegram游戏服务器运行在 http://localhost:${PORT}`);
        console.log(`请在Telegram Bot设置中将Web App URL设置为: http://your-domain.com`);
    });
}
