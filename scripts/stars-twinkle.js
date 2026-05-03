import { gsap } from 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';

export function initStars() {
  const starsContainer = document.getElementById('stars-container');
  const floatingLanterns = document.getElementById('floating-lanterns');

  // 创建星星
  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 60}%`;
    star.style.width = `${1 + Math.random() * 3}px`;
    star.style.height = star.style.width;
    star.style.opacity = Math.random() * 0.5 + 0.3;
    starsContainer.appendChild(star);

    // 闪烁动画
    gsap.to(star, {
      opacity: Math.random() * 0.3 + 0.1,
      duration: 0.5 + Math.random() * 1,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  }

  // 创建漂浮灯笼
  for (let i = 0; i < 4; i++) {
    const lantern = document.createElement('div');
    lantern.className = 'lantern';
    lantern.style.left = `${10 + i * 25}%`;
    lantern.style.top = `${5 + Math.random() * 20}%`;
    floatingLanterns.appendChild(lantern);

    // 漂浮动画
    gsap.to(lantern, {
      y: 20 + Math.random() * 30,
      x: 10 + Math.random() * 20,
      duration: 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  }
}