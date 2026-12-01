import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import ArrowLeftIcon from '~icons/heroicons/arrow-left';
import CommandPalette from '../../components/palette/CommandPalette';
import { originOf } from '../../components/theme/ThemeProvider';
import { useTheme } from '../../components/theme/useTheme';
import { useDocumentMeta } from '../../utils/useDocumentMeta';
import IconGrid from './IconGrid';
import { Segmented, useColumns, useIsDark, useLightClass } from './IconsControls';
import {
  Download,
  Examples,
  HowItWorks,
  Pitch,
  Section,
  Showcase,
  SKILL_URL,
} from './IconsSections';
import { counts, type IconStyle, motionCss } from './iconSvg';
import './icons.css';

const TITLE = 'Icons drawn for your app • Nishant Gupta';
const DESCRIPTION =
  'A free, open source agent skill that draws new icons from a prompt, in your brand colour, with hover motion, light and dark.';
const OG_IMAGE = 'https://www.nishantg.com/icon-set/og.png?v=3';

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const useShareImage = () => {
  useEffect(() => {
    setMeta('property', 'og:image', OG_IMAGE);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:image', OG_IMAGE);
  }, []);
};

const STYLES: { value: IconStyle; label: string }[] = [
  { value: 'layered', label: 'Layered' },
  { value: 'flat', label: 'Flat' },
  { value: 'line', label: 'Line' },
];

const IconsPage = () => {
  const [style, setStyle] = useState<IconStyle>('layered');
  const [allOn, setAllOn] = useState(false);
  const { setTheme } = useTheme();
  const dark = useIsDark();
  const columns = useColumns(12, 6);

  useLightClass(dark);
  useShareImage();
  useDocumentMeta({ title: TITLE, description: DESCRIPTION, path: '/icons' });

  return (
    <div className="page-scroller h-dvh overflow-y-auto scrollbar-thin scrollbar-thumb-fg/20 scrollbar-track-transparent">
      <style>{motionCss}</style>
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-20 px-5 pt-14 pb-24 sm:px-10 sm:pt-20">
        <header className="flex flex-col gap-8">
          <Link
            to="/"
            data-reveal
            className="group inline-flex items-center gap-2 self-start rounded-full py-1 pr-3 pl-1 text-muted text-sm outline-none transition-colors hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="grid size-7 place-items-center rounded-full bg-fg/6 transition-colors group-hover:bg-fg/10">
              <ArrowLeftIcon className="size-3.5" />
            </span>
            Back
          </Link>

          <div
            data-reveal
            style={{ '--i': 1 } as React.CSSProperties}
            className="flex max-w-2xl flex-col gap-4"
          >
            <span className="font-mono text-[11px] text-muted uppercase tracking-[0.14em]">
              Agent skill · free and open source
            </span>
            <h1 className="font-display text-[2.75rem] italic leading-[1.02] tracking-[-1px] sm:text-6xl">
              Icons drawn for your app
            </h1>
            <p className="text-lg text-muted leading-relaxed">
              Ask your coding agent for an icon and it draws a new one, in your brand colour and in
              the same hand as the rest of your set. Each comes with hover motion, an on state,
              light and dark paints and a 16px version.
            </p>
          </div>
        </header>

        <section aria-label="Icon preview" className="-mt-6 flex flex-col gap-4">
          <div
            data-reveal
            style={{ '--i': 2 } as React.CSSProperties}
            className="flex flex-wrap items-center gap-2"
          >
            <Segmented label="Style" value={style} options={STYLES} onChange={(v) => setStyle(v)} />
            {style !== 'line' && (
              <Segmented
                label="State"
                value={allOn ? 'on' : 'off'}
                options={[
                  { value: 'off', label: 'Off' },
                  { value: 'on', label: 'On' },
                ]}
                onChange={(v) => setAllOn(v === 'on')}
              />
            )}
            <Segmented
              label="Theme"
              value={dark ? 'dark' : 'light'}
              options={[
                { value: 'light', label: 'Light' },
                { value: 'dark', label: 'Dark' },
              ]}
              onChange={(v, target) => setTheme(v, originOf(target))}
            />
          </div>

          {/* Tiles sit straight in the shell, its padding equal to the gap
              between them. Their corners are the shell's minus that padding
              (r-tile), so the corner tiles run parallel to the shell. A panel
              between the two left no room at radius 16: shell 7 + panel 16
              of inset would have needed a negative tile radius. */}
          <div
            data-reveal
            style={{ '--i': 3 } as React.CSSProperties}
            className="shell squircle-outer [--shell-pad:0.375rem] sm:[--shell-pad:0.5rem]"
          >
            <IconGrid style={style} allOn={allOn} columns={columns} />
          </div>

          <p className="text-muted text-sm">
            {style === 'line'
              ? `${counts.line} line icons. They take the text colour, so they fit any theme.`
              : `${counts.layered} icons, every one drawn by the skill. Hover to play, tap to switch one on.`}
          </p>
        </section>

        <Section label="Why" title="Not another icon pack">
          <Pitch />
        </Section>

        <Section label="How it works" title="Three steps, about a minute">
          <HowItWorks />
        </Section>

        <Section label="Examples" title="Prompt in, icon out">
          <Examples />
        </Section>

        <Section label="In motion" title="Twelve seconds of icons">
          <div className="mx-auto w-full max-w-md">
            <Showcase />
          </div>
        </Section>

        <Section label="Download" title="Take the whole set">
          <Download />
        </Section>

        <footer className="border-border border-t pt-6 text-muted text-sm">
          Made with the{' '}
          <a
            href={SKILL_URL}
            target="_blank"
            rel="noreferrer"
            className="text-fg underline-offset-4 hover:underline"
          >
            creating-icons
          </a>{' '}
          skill by{' '}
          <Link to="/" className="text-fg underline-offset-4 hover:underline">
            Nishant Gupta
          </Link>
          .
        </footer>
      </main>
      <CommandPalette />
    </div>
  );
};

export default IconsPage;
