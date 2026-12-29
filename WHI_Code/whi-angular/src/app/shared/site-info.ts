import { InjectionToken } from '@angular/core';
import { ImageAsset } from './models/content.models';

/** Business-wide details shared by the header, footer, contact and other components. */
export interface SiteInfo {
  /** Full legal name, e.g. "Wang Home Renovations Inc." */
  name: string;
  /** Short brand name shown in the header. */
  shortName: string;
  tagline: string;
  /** Single letter used in the signature mark. */
  monogram: string;
  logo: ImageAsset;
  footerLogo: ImageAsset;
  /** Short location line, e.g. "Stoney Creek, Ontario, Canada". */
  location: string;
  /** Mailing address, one entry per line. */
  address: string[];
  phones: string[];
  /** Optional recipient for quote requests. When empty, the user fills it in. */
  email?: string;
  yearsExperience: number;
}

export const SITE_INFO = new InjectionToken<SiteInfo>('SITE_INFO');
