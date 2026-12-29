/** Shared content types used by the reusable UI components. */

export interface NavLink {
  label: string;
  href: string;
}

export type CtaVariant = 'gold' | 'navy' | 'light' | 'dark';

export interface Cta extends NavLink {
  /** Visual style. When omitted, the component's default variant is used. */
  variant?: CtaVariant;
}

/**
 * Section heading rendered as:
 *   eyebrow
 *   title<br>highlightLead<em>highlight</em>
 */
export interface Heading {
  eyebrow?: string;
  title: string;
  highlightLead?: string;
  highlight?: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Stat {
  value: string;
  /** Label lines, rendered with line breaks between them. */
  lines: string[];
}

export interface Highlight {
  title: string;
  text: string;
}

export interface TrustItem {
  label: string;
  /** Show a large number (e.g. "17") instead of an icon. */
  value?: string;
  /** Suffix rendered after the value (e.g. "+"). */
  suffix?: string;
  icon?: string;
}

export interface ServiceItem {
  number: string;
  symbol: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  text: string;
}

export interface GalleryItem {
  image: string;
  title: string;
}

export interface Project extends GalleryItem {
  category: string;
  label: string;
}

/** Filter value that matches every project. */
export const ALL_FILTER = 'all';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}
