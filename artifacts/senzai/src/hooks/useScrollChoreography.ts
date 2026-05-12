import { useEffect } from "react";

type StageConfig = {
  node: string | null;
  scale: number;
  rot: number;
};

const stageMap: Record<string, StageConfig> = {
  hero:         { node: null,         scale: 1.0,  rot: 0    },
  problem:      { node: null,         scale: 0.85, rot: -10  },
  loop:         { node: null,         scale: 1.15, rot: 0    },
  decide:       { node: 'decide',     scale: 1.4,  rot: -72  },
  design:       { node: 'design',     scale: 1.4,  rot: -144 },
  accelerate:   { node: 'accelerate', scale: 1.4,  rot: -216 },
  govern:       { node: 'govern',     scale: 1.4,  rot: -288 },
  reuse:        { node: 'reuse',      scale: 1.4,  rot: -360 },
  testimonials: { node: null,         scale: 0.9,  rot: -360 },
  cta:          { node: null,         scale: 1.6,  rot: -432 },
};

export function useScrollChoreography() {
  useEffect(() => {
    const root = document.documentElement;
    const nav = document.querySelector('.nav');
    const stages = Array.from(document.querySelectorAll<HTMLElement>('[data-stage-id]'));
    const nodes = document.querySelectorAll<HTMLElement>('.loop-node');

    // Apply reveal class to elements that should animate in
    stages.forEach((s) => {
      const head = s.querySelector('.section-head');
      if (head) head.classList.add('reveal');

      const selectors = [
        '.problem-card','.agent-card','.testi','.screen',
        '.split-copy','.bullets li','.hero-eyebrow',
        '.hero-title','.hero-sub','.hero-ctas','.hero-tags','.cta-inner',
      ];
      selectors.forEach((sel) => {
        s.querySelectorAll<HTMLElement>(sel).forEach((el, i) => {
          el.classList.add('reveal');
          if (i % 3 === 1) el.classList.add('reveal-d1');
          if (i % 3 === 2) el.classList.add('reveal-d2');
        });
      });
    });

    // Intersection observer for reveal animations
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealIO.observe(el));

    let activeStage = 'hero';

    function setStage(id: string) {
      if (id === activeStage) return;
      activeStage = id;
      const cfg = stageMap[id];
      if (!cfg) return;

      root.style.setProperty('--ring-scale', String(cfg.scale));
      root.style.setProperty('--ring-rot', cfg.rot + 'deg');
      const coreScale = Math.max(0.5, 1.2 - cfg.scale * 0.4);
      root.style.setProperty('--core-scale', String(coreScale));

      nodes.forEach((n) => n.classList.remove('lit'));
      if (cfg.node) {
        const target = document.querySelector<HTMLElement>(`.loop-node[data-node="${cfg.node}"]`);
        if (target) target.classList.add('lit');
      }
    }

    // Stage intersection observer
    const stageIO = new IntersectionObserver(
      () => {
        let bestStage: string | null = null;
        let bestRatio = 0;
        stages.forEach((s) => {
          const rect = s.getBoundingClientRect();
          const vh = window.innerHeight;
          const visTop = Math.max(0, rect.top);
          const visBot = Math.min(vh, rect.bottom);
          const visible = Math.max(0, visBot - visTop);
          const ratio = visible / vh;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestStage = s.dataset.stageId ?? null;
          }
        });
        if (bestStage) setStage(bestStage);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    stages.forEach((s) => stageIO.observe(s));

    // Scroll handler for nav + parallax
    function onScroll() {
      const y = window.scrollY;
      if (nav) {
        if (y > 40) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      }

      const far = document.querySelector<HTMLElement>('.depth-far');
      const mid = document.querySelector<HTMLElement>('.depth-mid');
      if (far) far.style.transform = `translateY(${y * -0.04}px)`;
      if (mid) mid.style.transform = `translateY(${y * -0.08}px)`;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      revealIO.disconnect();
      stageIO.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}
