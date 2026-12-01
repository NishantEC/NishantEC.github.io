import { useEffect } from 'react';

const SITE = 'https://www.nishantg.com';

const setMeta = (selector: string, attr: string, value: string) => {
  let tag = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);

  if (!tag) {
    tag = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const [, name] = selector.match(/\[(?:name|property|rel)="([^"]+)"\]/) ?? [];
    if (name) {
      if (selector.startsWith('link')) tag.setAttribute('rel', name);
      else tag.setAttribute(selector.includes('property') ? 'property' : 'name', name);
    }
    document.head.appendChild(tag);
  }

  tag.setAttribute(attr, value);
};

const IMAGE_TAGS = [
  'meta[property="og:image"]',
  'meta[property="og:image:width"]',
  'meta[property="og:image:height"]',
  'meta[name="twitter:image"]',
];

/**
 * A route with a share image gets a large card; every other route drops the
 * image tags, so one left behind by an earlier route never unfurls on this one.
 */
const setImage = (image: string | undefined) => {
  if (!image) {
    for (const selector of IMAGE_TAGS) document.head.querySelector(selector)?.remove();
    setMeta('meta[name="twitter:card"]', 'content', 'summary');
    return;
  }

  const url = `${SITE}${image}`;
  setMeta('meta[property="og:image"]', 'content', url);
  setMeta('meta[property="og:image:width"]', 'content', '1200');
  setMeta('meta[property="og:image:height"]', 'content', '630');
  setMeta('meta[name="twitter:image"]', 'content', url);
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
};

/**
 * Keeps title, description, canonical and OG tags in step with the current
 * route.
 *
 * It runs in an effect, which used to mean a crawler without JS only ever saw
 * the index.html defaults. The build now snapshots each route with a real
 * browser (see `scripts/prerender.ts`), so whatever this writes ends up baked
 * into that route's static HTML — this hook is what gives every URL its own
 * title and canonical, not just the ones running JS.
 */
export const useDocumentMeta = ({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  /** A 1200x630 image under `public`, such as `/icon-set/og.png`. */
  image?: string;
}) => {
  useEffect(() => {
    const url = `${SITE}${path}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setImage(image);
  }, [title, description, path, image]);
};
