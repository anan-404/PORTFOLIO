import type { Article } from './articles.ts';

export const WRITING_SECTIONS = [
  { id: 'writing-article', label: 'Article', description: 'Published articles and field narratives.' },
  { id: 'writing-selected', label: 'Writing', description: 'Selected client writing and website copy.' },
  { id: 'writing-journal', label: 'Journal', description: 'Reflections on branding and strategy.' },
] as const;

export type WritingSection = (typeof WRITING_SECTIONS)[number];
const journalIds = new Set(['what-is-branding-in-2026', 'fallacy-of-frictionless-brand-strategy']);

export function getWritingSection(id: string) {
  return WRITING_SECTIONS.find((section) => section.id === id);
}

export function getArticleSection(article: Article): WritingSection {
  return journalIds.has(article.id) ? WRITING_SECTIONS[2] : WRITING_SECTIONS[0];
}

export function isWritingPage(path: string) {
  return path === '/#writing' || Boolean(getWritingSection(path.slice(2)) && path.startsWith('/#'));
}
