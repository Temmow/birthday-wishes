import { gsap } from 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';

export function initInteractiveEffects() {
  initSakura();
  initCakeClick();
  initLanternClick();
}

function initSakura() {
  const insideRoom = document.getElementById('inside-room');

  insideRoom.addEventListener('click', (e) => {
    // 创建一个樱花飘动效果
    for (let i = 0; i < 5; i++) {
      const petal = document.createElement('div');
      petal.className = 'sakura-petal';
      petal.style.left = `${e.clientX}px`;
      petal.style.top = `${e.clientY}px`;
      document.body.appendChild(petal);

      gsap.to(petal, {
        x: (Math.random() - 0.5) * 200,
        y: Math.random() * 200 + 100,
        rotation: Math.random() * 720,
        opacity: 0,
        duration: 1 + Math.random(),
        ease: 'power1.out',
        onComplete: () => petal.remove()
      });
    }
  });
}

function initCakeClick() {
  const cake = document.getElementById('cake');

  cake.addEventListener('click', (e) => {
    e.stopPropagation();

    // 闪光效果
    for (let i = 0; i < 12; i++) {
      const sparkle = document.createElement('div');
      sparkle.innerHTML = '✨';
      sparkle.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        font-size: 20px;
        pointer-events: none;
        z-index: 1000;
      `;
      document.body.appendChild(sparkle);

      const angle = (i / 12) * Math.PI * 2;
      const distance = 50 + Math.random() * 50;

      gsap.to(sparkle, {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        opacity: 0,
        scale: 0.5,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => sparkle.remove()
      });
    }
  });
}

function initLanternClick() {
  const lanterns = document.querySelectorAll('.lantern');

  lanterns.forEach(lantern => {
    lantern.style.cursor = 'pointer';

    lantern.addEventListener('click', (e) => {
      e.stopPropagation();
      gsap.to(lantern, {
        x: 10,
        rotation: 15,
        duration: 0.1,
        yoyo: true,
        repeat: 3,
        ease: 'power1.inOut'
      });
    });
  });
}