import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = () => window.matchMedia('(hover: none)').matches;

export function killAll() {
  // Only kill ScrollTriggers — they hold references to removed DOM elements.
  // Don't kill all tweens: gsap.quickTo instances on persisted elements
  // (cursor glow, scroll-top button) would break.
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

export function initReveals() {
  if (reduced()) {
    document.querySelectorAll<HTMLElement>('[data-reveal], [data-hero]').forEach((el) => {
      el.style.opacity = '1';
    });
    return;
  }

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

export function initHeroIntro() {
  if (reduced()) return;
  if (!document.querySelector('[data-hero]')) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
  tl.fromTo('[data-hero="eyebrow"]', { y: 20, opacity: 0 }, { y: 0, opacity: 1 })
    .fromTo('[data-hero="title"]',   { y: 40, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
    .fromTo('[data-hero="sub"]',     { y: 25, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
    .fromTo('[data-hero="actions"]', { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
    .fromTo('[data-hero="stats"]',   { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.5');
}

export function initParallaxOrbs() {
  if (reduced()) return;
  const orbs = gsap.utils.toArray<HTMLElement>('.orb');
  if (!orbs.length) return;

  orbs.forEach((orb) => {
    const speed = parseFloat(orb.dataset.parallax || '0.2');
    gsap.to(orb, {
      y: () => window.innerHeight * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });
  });

  if (!isTouch()) {
    const onMove = (e: MouseEvent) => {
      const mx = (e.clientX / window.innerWidth - 0.5) * 2;
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          x: mx * (30 + i * 10),
          duration: 1.4,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });
    };
    window.addEventListener('mousemove', onMove);
  }
}

export function initGameCards() {
  if (reduced()) return;
  const cards = document.querySelectorAll<HTMLElement>('[data-game-card]');
  if (!cards.length) return;

  if (!isTouch()) {
    cards.forEach((card) => {
      const enter = () => {
        gsap.to(card, {
          y: -8,
          scale: 1.015,
          boxShadow: '0 20px 60px rgba(124, 58, 237, 0.35)',
          duration: 0.4,
          ease: 'power2.out',
        });
      };
      const leave = () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          duration: 0.5,
          ease: 'power2.out',
        });
      };
      const move = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: px * 8,
          rotateX: -py * 8,
          transformPerspective: 800,
          transformOrigin: 'center',
          duration: 0.4,
          ease: 'power2.out',
        });
      };
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
      card.addEventListener('mousemove', move);
    });
  } else {
    initGyroTilt(cards);
  }
}

function initGyroTilt(cards: NodeListOf<HTMLElement>) {
  let gyroActive = false;
  const tilt = (beta: number | null, gamma: number | null) => {
    if (beta == null || gamma == null) return;
    const ry = Math.max(-10, Math.min(10, gamma * 0.4));
    const rx = Math.max(-10, Math.min(10, (beta - 45) * 0.25));
    cards.forEach((card) => {
      gsap.to(card, {
        rotateY: ry,
        rotateX: -rx,
        transformPerspective: 900,
        transformOrigin: 'center',
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  const onOrient = (e: DeviceOrientationEvent) => {
    gyroActive = true;
    tilt(e.beta, e.gamma);
  };

  const enable = () => {
    const w = window as Window & { DeviceOrientationEvent?: { requestPermission?: () => Promise<string> } };
    const DOE = w.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') {
      DOE.requestPermission()
        .then((state) => {
          if (state === 'granted') {
            window.addEventListener('deviceorientation', onOrient);
          }
        })
        .catch(() => {});
    } else {
      window.addEventListener('deviceorientation', onOrient);
    }
  };

  enable();
  // iOS fallback: try again on first user gesture if no events fired
  setTimeout(() => {
    if (!gyroActive) {
      const onceTap = () => {
        enable();
        window.removeEventListener('touchstart', onceTap);
      };
      window.addEventListener('touchstart', onceTap, { once: true, passive: true });
    }
  }, 1500);
}

export function initCounters() {
  if (reduced()) {
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const target = el.dataset.count || '';
      el.textContent = target;
    });
    return;
  }

  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count || '0');
    const suffix = el.dataset.countSuffix || '';
    const obj = { val: 0 };
    el.textContent = `0${suffix}`;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      },
    });
  });
}

export function initAll() {
  initHeroIntro();
  initReveals();
  initParallaxOrbs();
  initGameCards();
  initCounters();
}
