import { CATEGORIES, LOCALES, STATIC_PAGE_SLUGS, type CategoryId, type Locale } from '../i18n/ui';
import { ARTICLES_LICHT_ROUTEN } from './articles-licht-routen';
import { ARTICLES_STREET_PORTRAITS } from './articles-street-portraits';
import { ARTICLES_URBAN_TOOLS } from './articles-urban-tools';
import type { ArticleTopic } from './types';

export const ALL_ARTICLES: ArticleTopic[] = [
  ...ARTICLES_LICHT_ROUTEN,
  ...ARTICLES_STREET_PORTRAITS,
  ...ARTICLES_URBAN_TOOLS,
];

export function getHomeUrl(locale: Locale): string {
  return locale === 'de' ? '/' : `/${locale}/`;
}

export function getCategoryUrl(locale: Locale, categoryId: CategoryId): string {
  const catSlug = CATEGORIES[categoryId].slugs[locale];
  return locale === 'de' ? `/${catSlug}/` : `/${locale}/${catSlug}/`;
}

export function getArticleUrl(locale: Locale, topic: ArticleTopic): string {
  const catSlug = CATEGORIES[topic.category].slugs[locale];
  const artSlug = topic.locales[locale].slug;
  return locale === 'de' ? `/${catSlug}/${artSlug}/` : `/${locale}/${catSlug}/${artSlug}/`;
}

export function getStaticPageUrl(
  locale: Locale,
  pageKey: keyof typeof STATIC_PAGE_SLUGS
): string {
  const slug = STATIC_PAGE_SLUGS[pageKey][locale];
  return locale === 'de' ? `/${slug}/` : `/${locale}/${slug}/`;
}

export function buildAlternatesForStatic(pageKey: keyof typeof STATIC_PAGE_SLUGS): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((loc) => [loc, getStaticPageUrl(loc, pageKey)])
  ) as Record<Locale, string>;
}

export function buildAlternatesForHome(): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((loc) => [loc, getHomeUrl(loc)])
  ) as Record<Locale, string>;
}

export function buildAlternatesForCategory(categoryId: CategoryId): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((loc) => [loc, getCategoryUrl(loc, categoryId)])
  ) as Record<Locale, string>;
}

export function buildAlternatesForArticle(topic: ArticleTopic): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((loc) => [loc, getArticleUrl(loc, topic)])
  ) as Record<Locale, string>;
}

export function getArticlesByCategory(categoryId: CategoryId): ArticleTopic[] {
  return ALL_ARTICLES.filter((a) => a.category === categoryId);
}
