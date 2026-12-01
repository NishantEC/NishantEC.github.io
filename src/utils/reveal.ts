/**
 * Scroll reveal for anything marked `data-reveal`.
 *
 * One IntersectionObserver for the whole app, fed by a MutationObserver, so a
 * component only has to add the attribute (and `--i` for its place in a
 * stagger). Each element reveals once: it gets `data-revealed` and is dropped
 * from the observer. The motion itself is CSS (`[data-reveal]` in index.css),
 * which is also where reduced motion turns it into a plain fade.
 */
export const startReveal = () => {
  if (typeof IntersectionObserver === 'undefined') {
    document.documentElement.dataset.noReveal = '';
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );

  const scan = (root: ParentNode) => {
    for (const el of root.querySelectorAll('[data-reveal]:not([data-revealed])')) io.observe(el);
  };

  scan(document);

  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches('[data-reveal]:not([data-revealed])')) io.observe(node);
        scan(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
};
