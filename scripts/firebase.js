import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Firebase配置 - 用户需要替换
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// 初始化Firebase（如果配置有效）
let db = null;
let app = null;

function initFirebase() {
  if (firebaseConfig.apiKey === "YOUR_API_KEY") {
    console.warn('Firebase not configured. Blessing wall will not work.');
    return false;
  }

  try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    return true;
  } catch (error) {
    console.error('Firebase init failed:', error);
    return false;
  }
}

// 防刷：记录最后发送时间
let lastSubmitTime = 0;
const COOLDOWN_MS = 5 * 60 * 1000; // 5分钟

export function initBlessingWall() {
  const wall = document.getElementById('blessing-wall');
  const openBtn = document.getElementById('blessing-wall-btn');
  const closeBtn = document.getElementById('close-wall');
  const form = document.getElementById('wall-form');
  const messagesContainer = document.getElementById('wall-messages');

  // 初始化Firebase
  const firebaseReady = initFirebase();

  if (!firebaseReady) {
    // 添加提示
    openBtn.addEventListener('click', () => {
      alert('祝福墙功能需要配置Firebase，请查看README.md');
    });
    return;
  }

  // 打开/关闭祝福墙
  openBtn.addEventListener('click', () => {
    wall.classList.remove('hidden');
  });

  closeBtn.addEventListener('click', () => {
    wall.classList.add('hidden');
  });

  // 监听留言
  const messagesRef = collection(db, 'messages');
  const q = query(messagesRef, orderBy('timestamp', 'desc'), limit(50));

  onSnapshot(q, (snapshot) => {
    messagesContainer.innerHTML = '';
    snapshot.forEach((doc) => {
      const data = doc.data();
      const card = document.createElement('div');
      card.className = 'message-card';
      card.innerHTML = `
        <div class="message-author">${escapeHtml(data.author)}</div>
        <div class="message-content">${escapeHtml(data.content)}</div>
      `;
      messagesContainer.appendChild(card);
    });
  });

  // 提交留言
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 防刷检查
    const now = Date.now();
    if (now - lastSubmitTime < COOLDOWN_MS) {
      alert('每5分钟只能发送一条祝福哦~');
      return;
    }

    const author = document.getElementById('author-input').value.trim();
    const content = document.getElementById('content-input').value.trim();

    if (!author || !content) return;

    try {
      await addDoc(messagesRef, {
        author,
        content,
        timestamp: serverTimestamp()
      });

      lastSubmitTime = now;
      form.reset();
    } catch (error) {
      console.error('Failed to submit:', error);
      alert('发送失败，请稍后再试');
    }
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}