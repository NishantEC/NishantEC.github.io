import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

type Option<T extends string> = { value: T; label: string };

const PILL_EASE = [0.22, 1, 0.36, 1] as const;

export const Segmented = <T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T, target: HTMLElement) => void;
}) => {
  const pillId = useId();
  const reducedMotion = useReducedMotion();
  // Motion corrects a corner radius for the scale it slides with only when it
  // owns the value, so the token's computed radius is handed to it in px.
  const shellRef = useRef<HTMLFieldSetElement>(null);
  const [pillRadius, setPillRadius] = useState<number>();
  useLayoutEffect(() => {
    const button = shellRef.current?.querySelector('button');
    if (button) setPillRadius(Number.parseFloat(getComputedStyle(button).borderTopLeftRadius));
  }, []);

  return (
    // A glass shell with a thin rim; the selected pill inside is the shell's
    // radius minus that rim, so the two stay concentric (round-stack: too
    // short for nested squircles, see index.css). The pill is one
    // shared-layout element, so it slides to the new option instead of
    // blinking between two.
    <fieldset
      ref={shellRef}
      className="shell squircle-outer round-stack m-0 flex min-w-0 [--shell-pad:4px]"
    >
      <legend className="sr-only">{label}</legend>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={(e) => onChange(option.value, e.currentTarget)}
            className={cn(
              'squircle-inner relative px-2.5 py-1.5 text-sm outline-none transition-[color,scale] duration-200 ease-out motion-safe:active:scale-[0.97] sm:px-3',
              'focus-visible:ring-2 focus-visible:ring-accent',
              selected ? 'text-fg' : 'text-muted hover:text-fg',
            )}
          >
            {selected && (
              <motion.span
                layoutId={pillId}
                aria-hidden="true"
                className="squircle-inner absolute inset-0 bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.08),0_2px_8px_-2px_rgb(0_0_0/0.12)] dark:bg-white/12"
                style={pillRadius === undefined ? undefined : { borderRadius: pillRadius }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.25, ease: PILL_EASE }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </fieldset>
  );
};

/** Follows the `.dark` class the site's theme provider writes on <html>. */
export const useIsDark = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDark(root.classList.contains('dark'));
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return dark;
};

/**
 * The icons carry an OS-dark media rule that steps aside for `.light`. The
 * site marks only dark, so on a dark OS with the site switched to light the
 * icons would still paint dark. This page adds `.light` while it is mounted.
 */
export const useLightClass = (dark: boolean) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', !dark);
    return () => root.classList.remove('light');
  }, [dark]);
};

export const useColumns = (wide: number, narrow: number) => {
  const query = '(min-width: 640px)';
  const [isWide, setIsWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setIsWide(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return isWide ? wide : narrow;
};
