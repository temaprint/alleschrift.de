import fontsData from './fonts.json';
import tagsData from './tags.json';
import articlesData from './articles.json';

export interface Font {
  slug: string;
  url: string;
  title: string;
  metaDescription: string;
  h1: string;
  description: string;
  image: string;
  imageAlt: string;
  downloadUrl: string;
  formats: string;
  content: string;
  tags: string[];
}

export interface Tag {
  slug: string;
  url: string;
  title: string;
  metaDescription: string;
  h1: string;
  description: string;
  fonts: string[];
}

export interface Article {
  slug: string;
  url: string;
  title: string;
  metaDescription: string;
  h1: string;
  description: string;
  content: string;
}

export const fonts: Font[] = fontsData as Font[];
export const tags: Tag[] = tagsData as Tag[];
export const articles: Article[] = articlesData as Article[];

// Pre-build a lookup map for fast slug→font resolution
const fontMap = new Map<string, Font>(fonts.map(f => [f.slug, f]));

export function getFontBySlug(slug: string): Font | undefined {
  return fontMap.get(slug);
}

export function getTagBySlug(slug: string): Tag | undefined {
  return tags.find(t => t.slug === slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

export function getFontsWithTag(tagSlug: string): Font[] {
  return fonts.filter(f => f.tags.includes(tagSlug));
}

/** Get first N fonts for a tag (with image data) */
export function getTagPreviewFonts(tagSlug: string, count: number): Font[] {
  const tag = tags.find(t => t.slug === tagSlug);
  if (!tag) return [];
  return tag.fonts.map(s => fontMap.get(s)).filter((f): f is Font => !!f).slice(0, count);
}

export const PER_PAGE = 24;
export const TOTAL_PAGES = Math.ceil(fonts.length / PER_PAGE);
