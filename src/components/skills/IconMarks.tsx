import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef } from 'react';
import preview from '../../assets/skills/icons-preview.json';
import { cn } from '../../lib/utils';
import { play, withSuffix } from '../../pages/icons/iconMotion';

// Eight icons cut from the /icons page data, with the OS-dark media rule
// removed: the site marks dark with a class on <html>, and on a dark OS with
// the site set to light the icons would otherwise paint dark.
const COLUMNS = 4;
const WAVE_EVERY = 2600;
const STEP = 70;

const motionCss = preview.icons.map((icon) => icon.css).join('\n');

export const iconCounts = preview.counts;

/**
 * A diagonal wave plays each icon's hover move every few seconds, so the
 * motion shows on a phone too. It holds while the pointer is inside the grid,
 * off screen, inactive, or when motion is reduced.
 */
const IconMarks = ({
  suffix,
  active = true,
  className,
}: {
  suffix: string;
  active?: boolean;
  className?: string;
}) => {
  const root = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const visible = useInView(root);
  const reducedMotion = useReducedMotion();
  const svgs = useMemo(() => preview.icons.map((icon) => withSuffix(icon.svg, suffix)), [suffix]);

  useEffect(() => {
    const grid = root.current;
    if (!grid || !active || !visible || reducedMotion) return;

    const timers: number[] = [];
    const wave = () => {
      if (hovering.current || document.hidden) return;
      for (const holder of grid.querySelectorAll<HTMLElement>('[data-diagonal]')) {
        const delay = Number(holder.dataset.diagonal) * STEP;
        timers.push(window.setTimeout(() => play(holder), delay));
      }
    };

    const first = window.setTimeout(wave, 600);
    const interval = window.setInterval(wave, WAVE_EVERY);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [active, visible, reducedMotion]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      className={cn('grid gap-2', className)}
      style={{ gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))` }}
    >
      <style>{motionCss}</style>
      {preview.icons.map((icon, i) => (
        <span
          key={icon.name}
          className="grid aspect-square place-items-center rounded-[22%] bg-white/70 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_1px_2px_rgb(20_44_96/0.06)] dark:bg-white/5 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]"
        >
          <span
            data-diagonal={(i % COLUMNS) + Math.floor(i / COLUMNS)}
            className="grid size-[52%] place-items-center [&>svg]:size-full [&>svg]:overflow-visible"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: the SVGs are our own build output
            dangerouslySetInnerHTML={{ __html: svgs[i] }}
          />
        </span>
      ))}
    </div>
  );
};

export default IconMarks;
