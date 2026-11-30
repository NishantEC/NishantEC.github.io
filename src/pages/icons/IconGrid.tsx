import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import { type IconEntry, type IconStyle, iconsFor, svgFor, withSuffix } from './iconSvg';

const WAVE_EVERY = 3400;
const STEP = 55;
const PLAY_FOR = 1150;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const playTimers = new WeakMap<Element, number>();

/** Restarts the icon's hover keyframes from its first frame. */
export const play = (holder: Element | null | undefined) => {
  if (!(holder instanceof HTMLElement)) return;
  holder.classList.remove('is-playing');
  void holder.offsetWidth;
  holder.classList.add('is-playing');
  window.clearTimeout(playTimers.get(holder));
  playTimers.set(
    holder,
    window.setTimeout(() => holder.classList.remove('is-playing'), PLAY_FOR),
  );
};

const Tile = ({
  icon,
  style,
  allOn,
  diagonal,
}: {
  icon: IconEntry;
  style: IconStyle;
  allOn: boolean;
  diagonal: number;
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [on, setOn] = useState(false);
  const active = allOn || on;
  const svg = withSuffix(svgFor(icon, style), 'g');

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new svg string replaces the element, so the state attribute has to be set again
  useLayoutEffect(() => {
    ref.current?.querySelector('svg')?.setAttribute('data-state', active ? 'on' : 'off');
  }, [active, svg]);

  const hasState = style !== 'line' && icon.group === 'object';

  return (
    <button
      ref={ref}
      type="button"
      data-tile
      data-diagonal={diagonal}
      aria-label={hasState ? `${icon.label}, ${active ? 'on' : 'off'}` : icon.label}
      aria-pressed={hasState ? active : undefined}
      title={icon.label}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') play(ref.current?.firstElementChild);
      }}
      onClick={() => hasState && setOn((v) => !v)}
      className={cn(
        'icon-tile group relative grid aspect-square place-items-center rounded-[22%] outline-none',
        'transition-[background-color,transform] duration-200 active:scale-[0.96]',
        'focus-visible:ring-2 focus-visible:ring-accent',
        !hasState && 'cursor-default',
      )}
    >
      <span
        key={`${style}-${icon.name}`}
        className="icon-swap grid size-[52%] place-items-center [&>svg]:size-full [&>svg]:overflow-visible"
        style={{ animationDelay: `${diagonal * 28}ms` }}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: the SVGs are our own build output
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </button>
  );
};

/**
 * The hero grid. Every few seconds a wave runs corner to corner and each icon
 * plays its own hover move, so the motion is visible without a mouse (and on a
 * phone, where there is no hover at all). The wave stops while the pointer is
 * inside the grid, so it never fights the icon you are actually hovering.
 */
const IconGrid = ({
  style,
  allOn,
  columns,
}: {
  style: IconStyle;
  allOn: boolean;
  columns: number;
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const list = iconsFor(style);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion()) return;

    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(grid);

    const timers: number[] = [];
    const wave = () => {
      if (!visible || hovering.current || document.hidden) return;
      for (const tile of grid.querySelectorAll<HTMLElement>('[data-tile]')) {
        const delay = Number(tile.dataset.diagonal) * STEP;
        timers.push(
          window.setTimeout(() => {
            play(tile.firstElementChild);
          }, delay),
        );
      }
    };

    const first = window.setTimeout(wave, 900);
    const interval = window.setInterval(wave, WAVE_EVERY);
    return () => {
      observer.disconnect();
      window.clearTimeout(first);
      window.clearInterval(interval);
      for (const t of timers) window.clearTimeout(t);
    };
  }, []);

  return (
    <div
      ref={gridRef}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      className="grid gap-1.5 sm:gap-2"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {list.map((icon, i) => (
        <Tile
          key={icon.name}
          icon={icon}
          style={style}
          allOn={allOn}
          diagonal={(i % columns) + Math.floor(i / columns)}
        />
      ))}
    </div>
  );
};

export default IconGrid;
