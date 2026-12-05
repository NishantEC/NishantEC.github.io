import { useState } from 'react';

/**
 * The rune-ui gallery, as pictures.
 *
 * Every image is a headless render of rune-ui's own gallery app
 * (`apps/gallery/scripts/snap.sh`), placeholder content only, cropped to the top
 * of each group. Nothing here is a mockup.
 *
 * Light and dark follow the site's theme with plain CSS — both images are in the
 * markup and `dark:` picks one — so the prerendered HTML needs no script to be
 * right. The toggle is an override for looking at the other one without
 * changing the whole site; "Site" hands control back.
 */
const IMAGES = import.meta.glob('../../assets/projects/rune-ui/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const src = (name: string, mode: 'light' | 'dark') =>
  IMAGES[`../../assets/projects/rune-ui/${name}-${mode}.webp`];

const GROUPS = [
  {
    id: 'actions',
    name: 'Actions',
    line: 'Buttons and toggles in ink, raised, outline and ghost, with ActionBar and Toolbar.',
  },
  {
    id: 'form',
    name: 'Form',
    line: 'Input, OTP, radio, select, slider, switch and the rest: wells hold values, tracks hold a raised thumb.',
  },
  {
    id: 'overlays',
    name: 'Menus and overlays',
    line: 'Dialog, command palette, menus, popover and sheet, on one floating material.',
  },
  {
    id: 'structure',
    name: 'Structure',
    line: 'Accordion, tabs, table, tree, sidebar and split: one surface divided into rows.',
  },
  {
    id: 'display',
    name: 'Display',
    line: 'Alert, avatar, badge, chart, progress and toast: colour is state, never alone.',
  },
  {
    id: 'agent',
    name: 'Agent',
    line: 'Conversation, tool calls, permissions, diffs and a prompt box for apps built around an agent.',
  },
  {
    id: 'materials',
    name: 'Materials',
    line: 'The surfaces everything is drawn from, with every state of each.',
  },
  {
    id: 'typography',
    name: 'Typography',
    line: 'A type scale, tabular figures and nine font items you can copy in.',
  },
] as const;

type Mode = 'site' | 'light' | 'dark';

const MODES: { id: Mode; label: string }[] = [
  { id: 'site', label: 'Site' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

const IMG = 'block w-full';

const Shot = ({ id, name, mode }: { id: string; name: string; mode: Mode }) => {
  const alt = `${name}, rune-ui gallery render`;
  if (mode !== 'site') {
    return <img src={src(id, mode)} alt={alt} loading="lazy" className={IMG} />;
  }
  return (
    <>
      <img src={src(id, 'light')} alt={alt} loading="lazy" className={`${IMG} dark:hidden`} />
      <img
        src={src(id, 'dark')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`${IMG} hidden dark:block`}
      />
    </>
  );
};

const RuneGallery = () => {
  const [mode, setMode] = useState<Mode>('site');

  return (
    <div className="my-6 flex flex-col gap-6">
      <fieldset className="shell squircle-outer m-0 flex w-fit min-w-0 gap-0.5 text-xs [--shell-pad:0.25rem]">
        <legend className="sr-only">Gallery appearance</legend>
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`squircle-inner px-3 py-1.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent ${
              mode === m.id ? 'bg-fg/6 text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {m.label}
          </button>
        ))}
      </fieldset>

      {GROUPS.map((group) => (
        <figure key={group.id} data-reveal className="m-0 flex flex-col gap-2.5">
          <div className="shell squircle-outer [--shell-pad:5px]">
            <div className="squircle-inner overflow-hidden">
              <Shot id={group.id} name={group.name} mode={mode} />
            </div>
          </div>
          <figcaption>
            <span className="font-medium text-fg">{group.name}</span>
            <span className="text-muted"> — {group.line}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
};

export default RuneGallery;
