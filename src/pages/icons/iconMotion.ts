const PLAY_FOR = 1150;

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

/**
 * Gradient and mask ids resolve to the first element with that id in the
 * document, so a second copy of the same icon would borrow the first copy's
 * paint (and lose it entirely when that copy is hidden). Each placement gets
 * its own suffix.
 */
export const withSuffix = (svg: string, suffix: string) =>
  svg
    .replace(/\sid="([^"]+)"/g, ` id="$1-${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${suffix})`)
    .replace(/href="#([^"]+)"/g, `href="#$1-${suffix}"`);
