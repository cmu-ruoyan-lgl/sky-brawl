// Telegram Mini App 配置
window.Telegram = window.Telegram || {};

// Telegram WebApp API 初始化
if (window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    
    // 启用关闭确认
    tg.enableClosingConfirmation();
    
    // 设置主题参数
    tg.expand();
    
    // 准备就绪
    tg.ready();
    
    // 监听主题变化
    tg.onEvent('themeChanged', () => {
        // 处理主题变化
        console.log('主题已更改');
    });
    
    // 监听视口变化
    tg.onEvent('viewportChanged', () => {
        // 处理视口变化
        console.log('视口已更改');
    });
    
    // 设置主要按钮
    tg.MainButton.setText('重新开始');
    tg.MainButton.show();
    
    // 设置返回按钮
    tg.BackButton.show();
    
    // 监听返回按钮点击
    tg.onEvent('backButtonClicked', () => {
        // 处理返回逻辑
        console.log('返回按钮被点击');
        tg.close();
    });
}

// 游戏分数保存到Telegram
function saveScoreToTelegram(score) {
    if (window.Telegram && window.Telegram.WebApp) {
        const tg = window.Telegram.WebApp;
        
        // 发送数据到Telegram
        tg.sendData(JSON.stringify({
            action: 'save_score',
            score: score,
            timestamp: Date.now()
        }));
    }
}

// 获取用户信息
function getTelegramUser() {
    if (window.Telegram && window.Telegram.WebApp) {
        return window.Telegram.WebApp.initDataUnsafe.user;
    }
    return null;
}

// 显示Telegram确认弹窗
function showTelegramAlert(message) {
    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.showAlert(message);
    } else {
        alert(message);
    }
}

// 导出函数供游戏使用
window.TelegramGameAPI = {
    saveScore: saveScoreToTelegram,
    getUser: getTelegramUser,
    showAlert: showTelegramAlert
};
