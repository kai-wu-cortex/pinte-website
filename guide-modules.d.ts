declare module 'virtual:pinte-guides' {
  type Summary = import('./data/guideContent').GuideSummary;
  type RecordData = import('./data/guideContent').GeneratedGuideRecord;
  export const summaries: readonly Summary[];
  export const loaders: Record<string, () => Promise<{ default: RecordData }>>;
}
