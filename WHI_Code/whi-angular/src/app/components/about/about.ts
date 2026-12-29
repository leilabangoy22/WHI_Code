import { Component, inject, input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Cta, Heading, ImageAsset, Stat } from '../../shared/models/content.models';
import { SITE_INFO } from '../../shared/site-info';
import { CtaLink } from '../../shared/ui/cta-link/cta-link';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-about',
  imports: [SectionTitle, CtaLink, UpperCasePipe],
  templateUrl: './about.html',
})
export class About {
  readonly sectionId = input('about');
  readonly heading = input.required<Heading>();
  readonly paragraphs = input<string[]>([]);
  readonly image = input.required<ImageAsset>();
  readonly stat = input<Stat>();
  readonly caption = input('');
  readonly cta = input<Cta>();
  /** Show the company signature under the copy. */
  readonly showSignature = input(true);

  protected readonly site = inject(SITE_INFO);
}
