import React, { useEffect } from 'react';

const SPOTLIGHT_RADIUS = 280;
const MAX_TILT = 4;

const MagicBentoEffect: React.FC = () => {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    if (reduced || coarse) return undefined;

    let raf = 0;
    let lastEvent: PointerEvent | null = null;
    let activeCard: HTMLElement | null = null;
    const litCards = new Set<HTMLElement>();

    const clearCard = (card: HTMLElement) => {
      card.style.setProperty('--bento-glow', '0');
      card.style.removeProperty('--bento-rx');
      card.style.removeProperty('--bento-ry');
      litCards.delete(card);
    };

    const update = () => {
      raf = 0;
      const e = lastEvent;
      if (!e) return;

      const target = e.target instanceof Element ? e.target : null;
      const hovered = target?.closest<HTMLElement>('.summit-card') ?? null;

      if (activeCard && activeCard !== hovered) {
        activeCard.style.removeProperty('--bento-rx');
        activeCard.style.removeProperty('--bento-ry');
      }
      activeCard = hovered;

      const cards = document.querySelectorAll<HTMLElement>('.summit-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        // Skip off-screen cards
        if (rect.bottom < -SPOTLIGHT_RADIUS || rect.top > window.innerHeight + SPOTLIGHT_RADIUS) {
          if (litCards.has(card)) clearCard(card);
          return;
        }

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const clampedX = Math.max(0, Math.min(rect.width, x));
        const clampedY = Math.max(0, Math.min(rect.height, y));
        const dist = Math.hypot(x - clampedX, y - clampedY);

        if (dist <= SPOTLIGHT_RADIUS) {
          const intensity = card === hovered ? 1 : Math.max(0, 1 - dist / SPOTLIGHT_RADIUS) * 0.75;
          card.style.setProperty('--bento-x', `${x.toFixed(1)}px`);
          card.style.setProperty('--bento-y', `${y.toFixed(1)}px`);
          card.style.setProperty('--bento-glow', intensity.toFixed(3));
          litCards.add(card);
        } else if (litCards.has(card)) {
          clearCard(card);
        }

        if (card === hovered && rect.width > 0 && rect.height > 0 && !card.hasAttribute('data-no-tilt')) {
          const nx = (x / rect.width - 0.5) * 2;
          const ny = (y / rect.height - 0.5) * 2;
          card.style.setProperty('--bento-rx', `${(-ny * MAX_TILT).toFixed(2)}deg`);
          card.style.setProperty('--bento-ry', `${(nx * MAX_TILT).toFixed(2)}deg`);
        }
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onPointerLeave = () => {
      lastEvent = null;
      activeCard = null;
      Array.from(litCards).forEach(clearCard);
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const card = target?.closest<HTMLElement>('.summit-card');
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxDist = Math.max(
        Math.hypot(x, y),
        Math.hypot(rect.width - x, y),
        Math.hypot(x, rect.height - y),
        Math.hypot(rect.width - x, rect.height - y)
      );

      const ripple = document.createElement('span');
      const isGreen = card.classList.contains('summit-card-green');
      const rgb = isGreen ? '19, 136, 8' : '255, 153, 51';
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDist * 2}px;
        height: ${maxDist * 2}px;
        left: ${x - maxDist}px;
        top: ${y - maxDist}px;
        border-radius: 9999px;
        pointer-events: none;
        z-index: 20;
        background: radial-gradient(circle, rgba(${rgb}, 0.24) 0%, rgba(${rgb}, 0.08) 40%, transparent 70%);
        transform: scale(0);
        opacity: 1;
        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease;
      `;
      card.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = 'scale(1)';
        ripple.style.opacity = '0';
      });
      window.setTimeout(() => ripple.remove(), 700);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('click', onClick, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('click', onClick);
      Array.from(litCards).forEach(clearCard);
    };
  }, []);

  return null;
};

export default MagicBentoEffect;
