export const selectBySlug = <T extends { slug: string }>(entries: T[], slugs: string[]) =>
  slugs.flatMap((slug) => entries.find((entry) => entry.slug === slug) ?? []);

export const FEATURED_SKILL_SLUGS = ['creating-icons', 'video2ascii', 'creating-logos'];
export const LATEST_WORK_SLUGS = ['enform', 'the-resume-thing', 'neko', 'herm', 'cterm', 'hale'];
