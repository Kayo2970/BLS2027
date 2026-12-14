import React, { useEffect } from 'react';

const SPOTLIGHT_RADIUS = 300;
const TILT = 5;
const MAGNET = 4;

interface CardState {
  hot: number;
  rx: number;
  ry: number;
  tx: number;
  ty: number;
  vrx: number;
  vry: number;
  vtx: number;
  vty: number;
  press: number;
  vpress: number;
  written: Record<string, string>;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const MagicBentoEffect: React.FC = () => {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    if (reduced || coarse) return undefined;

    const pointer = { x: -1e5, y: -1e5, inside: false, downCard: null as HTMLElement | null };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    const wave = { x: 0, y: 0, t: -1, duration: 1.0, reach: 900 };
    const states = new WeakMap<HTMLElement, CardState>();
    const tracked = new Set<HTMLElement>();
    let raf = 0;
    let last = 0;

    const stateFor = (card: HTMLElement): CardState => {
      let s = states.get(card);
      if (!s) {
        s = {
          hot: 0,
          rx: 0,
          ry: 0,
          tx: 0,
          ty: 0,
          vrx: 0,
          vry: 0,
          vtx: 0,
          vty: 0,
          press: 1,
          vpress: 0,
          written: {}
        };
        states.set(card, s);
      }
      return s;
    };

    const write = (card: HTMLElement, state: CardState, name: string, value: string) => {
      if (state.written[name] === value) return;
      state.written[name] = value;
      card.style.setProperty(name, value);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      let busy = false;

      if (!light.ready && pointer.inside) {
        light.x = pointer.x;
        light.y = pointer.y;
        light.ready = true;
      }

      const follow = 1 - Math.exp(-dt / 0.05);
      light.x += (pointer.x - light.x) * follow;
      light.y += (pointer.y - light.y) * follow;

      const nearTarget = pointer.inside ? 1 : 0;
      const fade = 1 - Math.exp(-dt / (nearTarget > light.near ? 0.12 : 0.4));
      light.near += (nearTarget - light.near) * fade;
      if (Math.abs(nearTarget - light.near) < 0.002) light.near = nearTarget;
      else busy = true;

      if (pointer.inside && Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) > 0.3) {
        busy = true;
      }

      let waveRadius = 0;
      let waveAlpha = 0;
      if (wave.t >= 0) {
        wave.t += dt;
        const progress = Math.min(1, wave.t / wave.duration);
        waveRadius = wave.reach * (1 - Math.pow(1 - progress, 2.2));
        waveAlpha = Math.pow(1 - progress, 1.3);
        if (progress >= 1) {
          wave.t = -1;
          waveAlpha = 0;
        } else {
          busy = true;
        }
      }

      const cards = document.querySelectorAll<HTMLElement>('.summit-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const offscreen = rect.bottom < -SPOTLIGHT_RADIUS || rect.top > window.innerHeight + SPOTLIGHT_RADIUS;
        if (offscreen) {
          if (tracked.has(card)) {
            const state = stateFor(card);
            write(card, state, '--bento-glow', '0');
            write(card, state, '--bento-hot', '0');
            write(card, state, '--bento-wa', '0');
            write(card, state, '--bento-rx', '0deg');
            write(card, state, '--bento-ry', '0deg');
            write(card, state, '--bento-tx', '0px');
            write(card, state, '--bento-ty', '0px');
            write(card, state, '--bento-press', '1');
            tracked.delete(card);
          }
          return;
        }

        const state = stateFor(card);
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = pointer.x - rect.left;
        const py = pointer.y - rect.top;
        const inside = pointer.inside && px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;

        const clampedX = Math.max(0, Math.min(rect.width, lx));
        const clampedY = Math.max(0, Math.min(rect.height, ly));
        const dist = Math.hypot(lx - clampedX, ly - clampedY);
        const near = dist <= SPOTLIGHT_RADIUS ? light.near : 0;

        const hotTarget = inside ? 1 : 0;
        state.hot += (hotTarget - state.hot) * (1 - Math.exp(-dt / (hotTarget > state.hot ? 0.14 : 0.32)));
        if (Math.abs(hotTarget - state.hot) < 0.002) state.hot = hotTarget;
        else busy = true;

        const noTilt = card.hasAttribute('data-no-tilt');
        const u = clamp(px / Math.max(1, rect.width), 0, 1) - 0.5;
        const v = clamp(py / Math.max(1, rect.height), 0, 1) - 0.5;
        const tilt = inside && !noTilt;
        const targets = [
          tilt ? -v * 2 * TILT : 0,
          tilt ? u * 2 * TILT : 0,
          tilt ? u * 2 * MAGNET : 0,
          tilt ? v * 2 * MAGNET : 0
        ];
        const keys: Array<[keyof CardState, keyof CardState]> = [
          ['rx', 'vrx'],
          ['ry', 'vry'],
          ['tx', 'vtx'],
          ['ty', 'vty']
        ];
        const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
        const h = dt / steps;
        keys.forEach(([key, velocity], k) => {
          for (let step = 0; step < steps; step++) {
            (state[velocity] as number) += (170 * (targets[k] - (state[key] as number)) - 20 * (state[velocity] as number)) * h;
            (state[key] as number) += (state[velocity] as number) * h;
          }
          if (Math.abs(targets[k] - (state[key] as number)) < 0.002 && Math.abs(state[velocity] as number) < 0.01) {
            (state[key] as number) = targets[k];
            (state[velocity] as number) = 0;
          } else {
            busy = true;
          }
        });

        const pressTarget = pointer.downCard === card ? 0.985 : 1;
        for (let step = 0; step < steps; step++) {
          state.vpress += (420 * (pressTarget - state.press) - 28 * state.vpress) * h;
          state.press += state.vpress * h;
        }
        if (Math.abs(pressTarget - state.press) < 0.0002 && Math.abs(state.vpress) < 0.001) {
          state.press = pressTarget;
          state.vpress = 0;
        } else {
          busy = true;
        }

        write(card, state, '--bento-x', `${lx.toFixed(1)}px`);
        write(card, state, '--bento-y', `${ly.toFixed(1)}px`);
        write(card, state, '--bento-glow', near.toFixed(3));
        write(card, state, '--bento-hot', state.hot.toFixed(3));
        write(card, state, '--bento-rx', `${state.rx.toFixed(3)}deg`);
        write(card, state, '--bento-ry', `${state.ry.toFixed(3)}deg`);
        write(card, state, '--bento-tx', `${state.tx.toFixed(2)}px`);
        write(card, state, '--bento-ty', `${state.ty.toFixed(2)}px`);
        write(card, state, '--bento-press', state.press.toFixed(4));
        write(card, state, '--bento-wx', `${(wave.x - rect.left).toFixed(1)}px`);
        write(card, state, '--bento-wy', `${(wave.y - rect.top).toFixed(1)}px`);
        write(card, state, '--bento-wr', `${waveRadius.toFixed(1)}px`);
        write(card, state, '--bento-wa', waveAlpha.toFixed(3));

        if (near > 0 || state.hot > 0 || waveAlpha > 0 || Math.abs(state.rx) > 0 || Math.abs(state.press - 1) > 0) {
          tracked.add(card);
        }
      });

      if (busy) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      const target = e.target instanceof Element ? e.target : null;
      pointer.downCard = target?.closest<HTMLElement>('.summit-card') ?? null;
      wake();
    };

    const onPointerUp = () => {
      if (!pointer.downCard) return;
      pointer.downCard = null;
      wake();
    };

    const onPointerOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      pointer.inside = false;
      pointer.downCard = null;
      wake();
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const card = target?.closest<HTMLElement>('.summit-card');
      if (!card) return;
      wave.x = e.clientX;
      wave.y = e.clientY;
      wave.t = 0;
      wave.reach = Math.max(window.innerWidth, window.innerHeight) + 200;
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    document.addEventListener('click', onClick, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return null;
};

export default MagicBentoEffect;
