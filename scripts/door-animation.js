import { gsap } from 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';

export function initDoorAnimation() {
  const doorLeft = document.getElementById('door-left');
  const doorRight = document.getElementById('door-right');
  const doorLight = document.getElementById('door-light');
  const outsideDoor = document.getElementById('outside-door');
  const insideRoom = document.getElementById('inside-room');

  let isOpen = false;

  function openDoor() {
    if (isOpen) return;
    isOpen = true;

    const tl = gsap.timeline();

    // 1. 门缝光线变强
    tl.to(doorLight, {
      width: '20px',
      opacity: 1,
      duration: 0.5
    });

    // 2. 门向两侧打开
    tl.to(doorLeft, {
      x: -150,
      duration: 1.2,
      ease: 'power2.inOut'
    }, '-=0.3');

    tl.to(doorRight, {
      x: 150,
      duration: 1.2,
      ease: 'power2.inOut'
    }, '<');

    // 3. 门外场景淡出
    tl.to(outsideDoor, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        outsideDoor.classList.add('hidden');
      }
    }, '-=0.5');

    // 4. 门内场景淡入
    tl.fromTo(insideRoom,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    );

    // 5. 镜头推进效果（门内场景缩放）
    tl.fromTo(insideRoom,
      { scale: 1.1 },
      { scale: 1, duration: 0.8 }
    );

    // 触发祝福动画
    tl.call(() => {
      window.dispatchEvent(new CustomEvent('doorOpened'));
    });
  }

  // 点击开门
  outsideDoor.addEventListener('click', openDoor);

  // 触摸滑动开门
  let touchStartX = 0;
  outsideDoor.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  });

  outsideDoor.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    if (Math.abs(touchEndX - touchStartX) > 50) {
      openDoor();
    }
  });

  // 3秒后自动开门
  setTimeout(openDoor, 3000);
}
