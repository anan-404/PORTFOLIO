export const WRITING_SECTIONS = [
  { id: 'writing-selected', label: 'Writing', description: 'Selected client writing.' },
  { id: 'writing-article', label: 'Article', description: 'Published articles and field narratives.' },
] as const;

export type WritingSection = (typeof WRITING_SECTIONS)[number];

export function getWritingSection(id: string) {
  return WRITING_SECTIONS.find((section) => section.id === id);
}

export function isWritingPage(path: string) {
  return path === '/#writing' || Boolean(getWritingSection(path.slice(2)) && path.startsWith('/#'));
}
