import { gsap } from 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
import { loadConfig, formatDate } from './config.js';
import { initDoorAnimation } from './door-animation.js';
import { initMusic } from './music.js';
import { initBlessingWall } from './firebase.js';
import { initStars } from './stars-twinkle.js';
import { initBlessingEffects } from './blessing-effects.js';
import { initInteractiveEffects } from './interactive-effects.js';

// 樱花飘落动画
export function createSakura() {
  const container = document.getElementById('sakura-container');
  if (!container) return;

  function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'sakura-petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.top = '-20px';
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(petal);

    const duration = 5 + Math.random() * 5;
    const swayAmount = 50 + Math.random() * 50;

    gsap.to(petal, {
      y: window.innerHeight + 50,
      x: `+=${swayAmount}`,
      rotation: `+=${720 + Math.random() * 360}`,
      duration,
      ease: 'linear',
      onComplete: () => petal.remove()
    });

    // 左右摆动
    gsap.to(petal, {
      x: `-=${swayAmount * 2}`,
      duration: duration / 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  // 初始创建多个花瓣
  for (let i = 0; i < 20; i++) {
    setTimeout(createPetal, Math.random() * 2000);
  }

  // 持续生成
  setInterval(createPetal, 300);
}

document.addEventListener('DOMContentLoaded', async () => {
  // 加载配置
  const config = await loadConfig();

  // 填充页面内容
  document.getElementById('birthday-name').textContent = config.name;
  document.getElementById('birthday-message').textContent = config.message;
  document.getElementById('birthday-date').textContent = formatDate(config.date);

  // 设置背景图（如果有）
  if (config.backgroundImage) {
    document.body.style.backgroundImage = `url(${config.backgroundImage})`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
  }

  // 初始化各模块
  initStars();
  initBlessingEffects();
  initInteractiveEffects();
  initDoorAnimation();
  initMusic(config.musicQuery);
  initBlessingWall();
  createSakura();
});