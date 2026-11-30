import data from './iconData.json';

export type IconStyle = 'layered' | 'flat' | 'line';

export type IconEntry = {
  name: string;
  label: string;
  group: 'object' | 'control';
  prompt?: string;
  layered?: string;
  layered16?: string;
  flat?: string;
  flat16?: string;
  line?: string | null;
  css?: string;
};

export type BrandEntry = { name: string; accent: string; layered: string; css: string };

export const icons = data.icons as IconEntry[];
export const brands = data.brands as BrandEntry[];
export const objects = icons.filter((icon) => icon.group === 'object');
export const controls = icons.filter((icon) => icon.group === 'control');

export const iconsFor = (style: IconStyle) =>
  style === 'line' ? icons.filter((icon) => icon.line) : objects;

export const svgFor = (icon: IconEntry, style: IconStyle, small = false) => {
  if (style === 'line') return icon.line ?? '';
  if (style === 'flat') return (small ? icon.flat16 : icon.flat) ?? '';
  return (small ? icon.layered16 : icon.layered) ?? '';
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

export const motionCss = [
  ...objects.map((icon) => icon.css ?? ''),
  ...brands.map((b) => b.css),
].join('\n');

export const counts = {
  layered: objects.length,
  flat: objects.length,
  line: icons.filter((icon) => icon.line).length,
};
