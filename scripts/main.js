import { loadConfig, formatDate } from './config.js';
import { initDoorAnimation } from './door-animation.js';
import { initMusic } from './music.js';
import { initBlessingWall } from './firebase.js';
import { initStars } from './stars-twinkle.js';
import { initBlessingEffects } from './blessing-effects.js';
import { initInteractiveEffects } from './interactive-effects.js';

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
});