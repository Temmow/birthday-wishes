import { gsap } from 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';

const effectsLayer = document.getElementById('blessing-effects-layer');
const config = { name: '', message: '' };

export function setBlessingConfig(name, message) {
  config.name = name;
  config.message = message;
}

const effects = ['meteor', 'giftBox', 'candleWord', 'postcard', 'balloon'];

function getRandomEffect() {
  return effects[Math.floor(Math.random() * effects.length)];
}

// 🌠 流星雨
function playMeteor() {
  const message = config.message;

  for (let i = 0; i < 5; i++) {
    const meteor = document.createElement('div');
    meteor.innerHTML = `<span style="font-family: 'Ma Shan Zheng'; font-size: 20px; color: #FFD700;">${message}</span>`;
    meteor.style.cssText = `
      position: absolute;
      top: -50px;
      right: ${100 + i * 80}px;
      color: white;
    `;

    effectsLayer.appendChild(meteor);

    gsap.to(meteor, {
      x: 400 + Math.random() * 200,
      y: 600,
      rotation: 45,
      duration: 2 + Math.random(),
      ease: 'power1.in',
      delay: i * 0.3,
      onComplete: () => meteor.remove()
    });
  }
}

// 🎁 礼物盒
function playGiftBox() {
  const message = config.message;
  const colors = ['#FF69B4', '#FFB6C1', '#FFD700', '#9370DB', '#87CEEB'];

  for (let i = 0; i < 8; i++) {
    const gift = document.createElement('div');
    gift.innerHTML = `<div style="font-size: 30px;">🎁</div><div style="font-size: 12px; color: white; text-align: center;">${message.substring(0, 10)}</div>`;
    gift.style.cssText = `
      position: absolute;
      bottom: -100px;
      left: ${50 + i * 100}px;
      display: flex;
      flex-direction: column;
      align-items: center;
    `;

    effectsLayer.appendChild(gift);

    gsap.to(gift, {
      x: (Math.random() - 0.5) * 200,
      y: -window.innerHeight - 100,
      rotation: (Math.random() - 0.5) * 360,
      duration: 2 + Math.random(),
      ease: 'power1.out',
      delay: i * 0.15,
      onComplete: () => gift.remove()
    });
  }
}

// 🕯️ 烛光字
function playCandleWord() {
  const words = config.message.split('');
  const container = document.createElement('div');
  container.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    gap: 5px;
  `;

  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.textContent = word;
    span.style.cssText = `
      font-family: 'Ma Shan Zheng';
      font-size: 36px;
      color: #FFD700;
      opacity: 0;
      text-shadow: 0 0 10px #FFD700, 0 0 20px #FF6B35;
    `;
    container.appendChild(span);
  });

  effectsLayer.appendChild(container);

  gsap.to(container.children, {
    opacity: 1,
    duration: 0.3,
    stagger: 0.15,
    ease: 'power2.out',
    onComplete: () => {
      gsap.to(container, {
        opacity: 0,
        y: -20,
        delay: 1,
        onComplete: () => container.remove()
      });
    }
  });
}

// 📮 明信片
function playPostcard() {
  const message = config.message;

  for (let i = 0; i < 4; i++) {
    const postcard = document.createElement('div');
    postcard.style.cssText = `
      position: absolute;
      bottom: -200px;
      left: ${15 + i * 20}%;
      width: 120px;
      height: 80px;
      background: linear-gradient(135deg, #FFF5EE 0%, #FFE4E1 100%);
      border-radius: 5px;
      padding: 10px;
      font-size: 12px;
      color: var(--text-brown);
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      transform: rotate(${-5 + i * 3}deg);
    `;
    postcard.innerHTML = `
      <div style="font-weight: bold; margin-bottom: 5px;">${config.name}</div>
      <div>${message}</div>
    `;

    effectsLayer.appendChild(postcard);

    gsap.to(postcard, {
      y: -window.innerHeight / 2 - 100 + i * 50,
      duration: 1.5,
      delay: i * 0.2,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(postcard, {
          opacity: 0,
          y: '-=50',
          delay: 1,
          onComplete: () => postcard.remove()
        });
      }
    });
  }
}

// 🎈 气球
function playBalloon() {
  const colors = ['#FF69B4', '#FFB6C1', '#FFD700', '#9370DB', '#87CEEB'];

  for (let i = 0; i < 6; i++) {
    const balloon = document.createElement('div');
    balloon.innerHTML = `
      <div style="
        width: 40px;
        height: 50px;
        background: ${colors[i % colors.length]};
        border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
        position: relative;
      "></div>
      <div style="
        width: 2px;
        height: 60px;
        background: #888;
        margin: 0 auto;
      "></div>
      <div style="
        font-family: 'Ma Shan Zheng';
        font-size: 14px;
        color: white;
        text-align: center;
        background: ${colors[i % colors.length]};
        padding: 2px 8px;
        border-radius: 10px;
        margin-top: 5px;
      ">${config.message.substring(0, 6)}</div>
    `;
    balloon.style.cssText = `
      position: absolute;
      bottom: -150px;
      left: ${10 + i * 15}%;
      display: flex;
      flex-direction: column;
      align-items: center;
    `;

    effectsLayer.appendChild(balloon);

    gsap.to(balloon, {
      y: -window.innerHeight - 200,
      x: (Math.random() - 0.5) * 100,
      duration: 3 + Math.random() * 2,
      delay: i * 0.2,
      ease: 'power1.out',
      onComplete: () => balloon.remove()
    });
  }
}

const effectFunctions = {
  meteor: playMeteor,
  giftBox: playGiftBox,
  candleWord: playCandleWord,
  postcard: playPostcard,
  balloon: playBalloon
};

export function playRandomEffect() {
  const effect = getRandomEffect();
  if (effectFunctions[effect]) {
    effectFunctions[effect]();
  }
}

export function initBlessingEffects() {
  // 等待开门事件后触发
  window.addEventListener('doorOpened', () => {
    setTimeout(playRandomEffect, 500);
  });
}