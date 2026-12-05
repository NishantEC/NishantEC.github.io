import { useState } from 'react';
import CheckIcon from '~icons/heroicons/check';
import CopyIcon from '~icons/heroicons/square-2-stack';
import { writeClipboard } from '../../utils/clipboard';

/**
 * Commands you can take, one row each, for the rune-ui page.
 *
 * The same two-layer card as `SkillInstall`, but with several rows: rune-ui is
 * installed by running a short sequence, and a reader should be able to copy
 * the step they need rather than select one out of a paragraph. A row's label
 * says what the step does so the page works without the prose around it.
 */
const STEPS = [
  {
    label: 'Set up an app',
    command: 'cargo run -p rune-ui-cli -- init --app ../my-app',
  },
  {
    label: 'Copy components in',
    command: 'cargo run -p rune-ui-cli -- add button select dialog --app ../my-app',
  },
  {
    label: 'Check nothing drifted',
    command: 'cargo run -p rune-ui-cli -- diff --check --app ../my-app',
  },
] as const;

const Row = ({ label, command }: { label: string; command: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!(await writeClipboard(command))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="squircle-inner flex items-center gap-3 bg-surface/60 py-3 pr-3 pl-5 dark:bg-white/[0.04]">
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-xs text-muted">{label}</p>
        <code className="block select-all whitespace-normal break-words font-mono text-[13px] sm:overflow-x-auto sm:whitespace-nowrap">
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? `Copied: ${label}` : `Copy: ${label}`}
        className="grid size-7 shrink-0 place-items-center rounded-full text-muted outline-none transition-[color,background-color,transform] hover:bg-fg/6 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.96]"
      >
        {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      </button>
    </div>
  );
};

const RuneCommands = () => (
  <div data-reveal className="shell squircle-outer my-6 flex flex-col gap-1 [--shell-pad:5px]">
    {STEPS.map((step) => (
      <Row key={step.command} {...step} />
    ))}
  </div>
);

export default RuneCommands;
