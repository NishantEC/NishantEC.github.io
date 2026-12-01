import { type ReactNode, useEffect, useRef, useState } from 'react';
import ArrowDownTrayIcon from '~icons/heroicons/arrow-down-tray';
import ArrowUpRightIcon from '~icons/heroicons/arrow-up-right';
import SkillInstall from '../../components/skills/SkillInstall';
import { useResolvedTheme } from '../../design/design';
import { cn } from '../../lib/utils';
import { play } from './iconMotion';
import { brands, counts, type IconEntry, objects, svgFor, withSuffix } from './iconSvg';

export const SKILL_URL = 'https://github.com/NishantEC/skills/tree/main/skills/creating-icons';
export const INSTALL = 'npx skills add NishantEC/skills --skill creating-icons';
export const SAMPLE_PROMPT =
  'Draw icons for our billing page: invoice, credit card, receipt and a refund arrow. Brand colour #5B63E6, layered, with hover motion.';

const Svg = ({
  svg,
  className,
  suffix,
  state,
}: {
  svg: string;
  className?: string;
  suffix: string;
  state?: 'on';
}) => (
  <span
    className={cn('grid place-items-center [&>svg]:size-full [&>svg]:overflow-visible', className)}
    onPointerEnter={(e) => {
      if (e.pointerType === 'mouse') play(e.currentTarget);
    }}
    // biome-ignore lint/security/noDangerouslySetInnerHtml: our own build output
    dangerouslySetInnerHTML={{
      __html: withSuffix(state ? svg.replace('<svg ', '<svg data-state="on" ') : svg, suffix),
    }}
  />
);

export const Section = ({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) => (
  <section className="flex flex-col gap-5">
    <div data-reveal className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] text-muted uppercase tracking-[0.14em]">{label}</span>
      <h2 className="font-display text-3xl italic leading-tight tracking-[-0.5px]">{title}</h2>
    </div>
    {children}
  </section>
);

const Point = ({
  title,
  children,
  aside,
}: {
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) => (
  <div
    data-reveal
    className="grid gap-4 border-border border-t py-6 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10"
  >
    <div className="flex max-w-md flex-col gap-1.5">
      <h3 className="font-medium text-fg">{title}</h3>
      <p className="text-muted leading-relaxed">{children}</p>
    </div>
    {aside}
  </div>
);

export const Pitch = () => (
  <div className="flex flex-col">
    <Point
      title="In your colour"
      aside={
        <div className="flex items-end gap-3">
          {brands.map((brand) => (
            <div key={brand.name} className="flex flex-col items-center gap-1.5">
              <Svg svg={brand.layered} suffix="brand" className="size-11" />
              <span className="font-mono text-[10px] text-muted">{brand.accent.toLowerCase()}</span>
            </div>
          ))}
        </div>
      }
    >
      Give it one hex. It works out the light and dark paints around it and checks the contrast, so
      a set in your blue looks like it was always yours.
    </Point>
    <Point title="Ask for anything">
      Need a parking meter, a cheese grater or a very particular rocket? Ask and it gets drawn now,
      in the same hand as the rest. There is no catalogue to run out of.
    </Point>
    <Point title="Free, for real">
      MIT licensed. No account, no seats, no pro tier. Install it once and use it in every project
      you have.
    </Point>
  </div>
);

const Step = ({ n, title, children }: { n: number; title: string; children: ReactNode }) => (
  <li
    data-reveal
    className="grid grid-cols-[1.25rem_1fr] gap-2 sm:grid-cols-[1.75rem_1fr] sm:gap-3"
  >
    <span className="font-display text-2xl text-muted italic leading-none">{n}</span>
    <div className="flex min-w-0 flex-col gap-1.5">
      <h3 className="font-medium text-fg">{title}</h3>
      {children}
    </div>
  </li>
);

export const HowItWorks = () => (
  <ol className="flex flex-col gap-8">
    <Step n={1} title="Install the skill">
      <p className="text-muted leading-relaxed">
        One command. It works with Claude Code and the other agents that load skills.
      </p>
      <SkillInstall command={INSTALL} />
    </Step>
    <Step n={2} title="Ask for the icons you need">
      <p className="text-muted leading-relaxed">
        In plain words, the way you would ask a designer.
      </p>
      <blockquote className="shell squircle-outer mt-2">
        <span className="squircle-inner block bg-surface/50 px-4 py-3 text-fg leading-relaxed dark:bg-white/[0.03]">
          {SAMPLE_PROMPT}
        </span>
      </blockquote>
    </Step>
    <Step n={3} title="Drop the files in">
      <p className="text-muted leading-relaxed">
        Each icon is an SVG and a small CSS file, plus a flat version and a 16px version. No runtime
        and no package to keep updated.
      </p>
    </Step>
  </ol>
);

const ExampleRow = ({ icon }: { icon: IconEntry }) => (
  <div
    data-reveal
    className="grid gap-4 border-border border-t py-6 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
  >
    <p className="max-w-sm text-fg leading-relaxed">
      <span className="text-muted">“</span>
      {icon.prompt}
      <span className="text-muted">”</span>
    </p>
    <div className="flex items-end gap-4">
      <figure className="flex flex-col items-center gap-1.5">
        <Svg svg={svgFor(icon, 'layered')} suffix="ex-l" className="size-16" />
        <figcaption className="font-mono text-[10px] text-muted">layered</figcaption>
      </figure>
      <figure className="flex flex-col items-center gap-1.5">
        <Svg svg={svgFor(icon, 'layered')} suffix="ex-on" state="on" className="size-16" />
        <figcaption className="font-mono text-[10px] text-muted">on</figcaption>
      </figure>
      <figure className="flex flex-col items-center gap-1.5">
        <Svg svg={svgFor(icon, 'flat')} suffix="ex-f" className="size-16" />
        <figcaption className="font-mono text-[10px] text-muted">flat</figcaption>
      </figure>
      {icon.line && (
        <figure className="flex flex-col items-center gap-1.5">
          <Svg svg={icon.line} suffix="ex-g" className="size-16" />
          <figcaption className="font-mono text-[10px] text-muted">line</figcaption>
        </figure>
      )}
      <figure className="flex flex-col items-center gap-1.5">
        <span className="grid h-16 place-items-center">
          <Svg svg={svgFor(icon, 'layered', true)} suffix="ex-s" className="size-4" />
        </span>
        <figcaption className="font-mono text-[10px] text-muted">16px</figcaption>
      </figure>
    </div>
  </div>
);

export const Examples = () => (
  <div className="flex flex-col">
    {objects
      .filter((icon) => icon.prompt)
      .map((icon) => (
        <ExampleRow key={icon.name} icon={icon} />
      ))}
  </div>
);

/** The 1.6 MB loop only loads once it is close to the viewport. */
type Theme = 'light' | 'dark';

/* One loop per theme, each filmed on that theme's shell fill. The video is the
 * shell's whole surface (no padding band), so its corners are the shell's. */
const SHOWCASE: Record<Theme, { src: string; poster: string; fill: string }> = {
  light: {
    src: '/icon-set/showcase-light.mp4',
    poster: '/icon-set/showcase-light-poster.jpg',
    fill: 'bg-[#f8f8f8]',
  },
  dark: {
    src: '/icon-set/showcase-dark.mp4',
    poster: '/icon-set/showcase-dark-poster.jpg',
    fill: 'bg-[#141415]',
  },
};
const THEMES: Theme[] = ['light', 'dark'];

/** The loops only load once the shell is close to the viewport, and only for
 * the themes that have been shown. */
export const Showcase = () => {
  const theme = useResolvedTheme();
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<Record<Theme, HTMLVideoElement | null>>({ light: null, dark: null });
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState<Theme[]>([]);

  useEffect(() => {
    const shell = root.current;
    if (!shell) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (near) setLoaded((list) => (list.includes(theme) ? list : [...list, theme]));
  }, [near, theme]);

  useEffect(() => {
    const active = videos.current[theme];
    const other = videos.current[theme === 'dark' ? 'light' : 'dark'];
    if (!active) return;
    if (other && other.currentTime > 0) active.currentTime = other.currentTime;
    other?.pause();
    if (loaded.includes(theme)) active.play().catch(() => {});
  }, [theme, loaded]);

  return (
    <div
      ref={root}
      data-reveal
      className="shell squircle-outer grid overflow-hidden [--shell-pad:0px]"
    >
      {THEMES.map((t) => (
        <video
          key={t}
          ref={(el) => {
            videos.current[t] = el;
          }}
          className={cn(
            'squircle-outer col-start-1 row-start-1 block aspect-square w-full object-cover transition-opacity duration-200',
            SHOWCASE[t].fill,
            t === theme ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
          src={loaded.includes(t) ? SHOWCASE[t].src : undefined}
          poster={SHOWCASE[t].poster}
          muted
          loop
          autoPlay={t === theme}
          playsInline
          preload="none"
          aria-hidden={t !== theme}
          aria-label={t === theme ? 'A grid of icons swapping sets in a diagonal wave' : undefined}
        />
      ))}
    </div>
  );
};

export const Download = () => (
  <div data-reveal className="flex flex-col gap-5">
    <p className="max-w-lg text-muted leading-relaxed">
      {counts.layered} colour icons in layered and flat, {counts.line} line icons, the motion CSS
      and the spec each one was drawn from. Use them anywhere, no credit needed.
    </p>
    <div className="flex flex-wrap gap-3">
      <a
        href="/icon-set/creating-icons-set.zip"
        download
        className="squircle-xs inline-flex h-10 items-center gap-2 bg-fg px-4 font-medium text-on-fg outline-none transition-[opacity,translate,scale] duration-200 ease-out motion-safe:hover:-translate-y-px hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent motion-safe:active:scale-[0.97] sm:h-9 sm:text-sm"
      >
        <ArrowDownTrayIcon className="size-4" />
        Download the set
      </a>
      <a
        href={SKILL_URL}
        target="_blank"
        rel="noreferrer"
        className="squircle-xs inline-flex h-10 items-center gap-2 bg-fg/[0.06] px-4 font-medium text-fg outline-none transition-[background-color,translate,scale] duration-200 ease-out motion-safe:hover:-translate-y-px hover:bg-fg/10 focus-visible:ring-2 focus-visible:ring-accent motion-safe:active:scale-[0.97] sm:h-9 sm:text-sm"
      >
        The skill on GitHub
        <ArrowUpRightIcon className="size-4" />
      </a>
    </div>
  </div>
);
