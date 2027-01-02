export const sectionBackgrounds = ['cream', 'olive', 'brown', 'blue'] as const;
export type SectionBackground = (typeof sectionBackgrounds)[number];
