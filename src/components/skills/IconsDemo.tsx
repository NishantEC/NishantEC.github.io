import { Link } from 'react-router';
import ArrowRightIcon from '~icons/heroicons/arrow-right';
import IconMarks, { iconCounts } from './IconMarks';

const IconsDemo = () => (
  <figure className="my-6 flex flex-col gap-3">
    <div className="rounded-2xl border border-border bg-surface p-[3px]">
      <div className="grid place-items-center rounded-[13px] border border-border bg-bg px-6 py-8 sm:py-10">
        <IconMarks suffix="page" className="w-full max-w-xs sm:max-w-sm" />
      </div>
    </div>
    <figcaption className="text-muted text-sm">
      A bell, rocket, heart, chat bubble, camera, magic wand, gift and bulb: eight of the{' '}
      {iconCounts.layered} icons it drew for the free set. Each one plays its own hover move.
    </figcaption>
  </figure>
);

export const IconsGallery = () => (
  <div className="my-6 flex flex-col items-start gap-3">
    <Link
      to="/icons"
      className="squircle-xs inline-flex h-10 items-center gap-2 bg-fg px-4 font-medium text-on-fg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98] sm:h-9 sm:text-sm"
    >
      See all {iconCounts.layered} icons
      <ArrowRightIcon className="size-4" />
    </Link>
    <p className="text-muted text-sm">
      Every style side by side, the motion, and a zip of the whole set.
    </p>
  </div>
);

export default IconsDemo;
