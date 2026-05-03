# 生日祝福网站模板 🌸

一个优雅的日式樱花风格生日祝福网页。通过修改配置文件，即可为任何人创建专属的生日祝福页面。

## 特性

- 🚪 日式推门体验 - 3D动画效果
- 🌸 樱花飘落 - 持续飘落的樱花花瓣
- 🎂 俯视蛋糕场景 - 日式矮桌+蛋糕+茶具
- ✨ 五种祝福动画 - 流星雨、礼物盒、烛光字、明信片、气球
- 💬 祝福墙 - 朋友可以留言祝福（需配置Firebase）
- 🎵 背景音乐 - Spotify/YouTube嵌入
- 📱 响应式 - 完美适配手机和桌面

## 快速开始

### 1. Fork 项目

点击 GitHub 右上角的 Fork 按钮。

### 2. 配置祝福内容

编辑 `config.json`：

```json
{
  "name": "小明",
  "date": "2000-06-01",
  "message": "生日快乐！愿你天天开心！",
  "musicQuery": "Happy Birthday",
  "backgroundImage": ""
}
```

| 字段 | 说明 | 示例 |
|------|------|------|
| name | 寿星名字 | `"小花"` |
| date | 生日日期 (YYYY-MM-DD) | `"2000-06-01"` |
| message | 祝福语 | `"生日快乐！"` |
| musicQuery | 音乐搜索词（Spotify/YouTube） | `"Happy Birthday"` |
| backgroundImage | 背景图URL（可选） | `""` |

### 3. 部署到 Vercel

1. 去 [vercel.com](https://vercel.com) 用 GitHub 登录
2. 点击 "Import Project"
3. 选择你 Fork 的仓库
4. 点击 Deploy

Vercel 会自动构建并给你一个链接，比如 `your-project.vercel.app`

### 4. 分享链接

把链接发给朋友，他们就能看到专属的生日祝福页面！

## 自定义音乐

`musicQuery` 支持任何 Spotify/YouTube 能搜到的歌曲或歌单。例如：

- `"Happy Birthday"`
- `"birthday song"`
- `"祝你生日快乐"`

## 可选：祝福墙功能

1. 去 [Firebase Console](https://console.firebase.google.com/) 创建项目
2. 启用 Firestore Database
3. 复制配置信息到 `scripts/firebase.js`

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

4. 设置 Firestore 规则：

```json
{
  "rules": {
    "messages": {
      ".read": true,
      ".write": true
    }
  }
}
```

## 技术栈

- HTML5 + CSS3 + JavaScript
- GSAP 动画引擎
- Firebase Firestore
- Vercel 部署

## 本地开发

```bash
# 克隆项目
git clone https://github.com/YOUR_USERNAME/birthday-wishes.git
cd birthday-wishes

# 本地预览（需要任意静态服务器）
npx serve .
```

## 目录结构

```
birthday-wishes/
├── index.html           # 主页面
├── config.json          # 配置文件
├── styles/
│   └── main.css         # 样式
├── scripts/
│   ├── main.js          # 主入口
│   ├── config.js        # 配置读取
│   ├── door-animation.js
│   ├── blessing-effects.js
│   ├── interactive-effects.js
│   ├── stars-twinkle.js
│   ├── music.js
│   └── firebase.js
└── README.md
```

## License

MIT