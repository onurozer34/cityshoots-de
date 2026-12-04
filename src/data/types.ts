import type { CategoryId, Locale } from '../i18n/ui';

export interface CitySpotRow {
  sector: string;
  window: string;
  focalLength: string;
  transit: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface OutboundSource {
  label: string;
  url: string;
}

export interface LocalizedArticle {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  readingMinutes: number;
  publishedDate: string;
  publishAt?: string;
  heroAlt: string;
  intro: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  spotTable?: CitySpotRow[];
  editorialNote?: {
    title: string;
    body: string;
    linkLabel?: string;
    linkUrl?: string;
  };
  faqs: FaqEntry[];
  sources: OutboundSource[];
}

export interface ArticleTopic {
  topicId: string;
  category: CategoryId;
  image: string;
  cityTag: string;
  locales: Record<Locale, LocalizedArticle>;
}

export type IconName =
  | 'camera'
  | 'sun'
  | 'moon'
  | 'compass'
  | 'user'
  | 'scale'
  | 'arrow-right'
  | 'arrow-left'
  | 'menu'
  | 'close'
  | 'globe'
  | 'clock'
  | 'map-pin'
  | 'external'
  | 'check'
  | 'sparkles'
  | 'book'
  | 'calendar';

export interface BlogPlanEntry {
  day: number;
  publishDate: string;
  category: CategoryId;
  city: string;
  targetKeywordDe: string;
  titleDe: string;
  slugDe: string;
  authoritativeSource: OutboundSource;
  internalTarget: string;
  einzelshootingBridge: boolean;
  status: 'published' | 'scheduled';
}
