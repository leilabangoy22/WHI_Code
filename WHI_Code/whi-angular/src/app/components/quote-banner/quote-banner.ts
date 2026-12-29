import { Component, input } from '@angular/core';
import { Cta, Heading } from '../../shared/models/content.models';
import { CtaLink } from '../../shared/ui/cta-link/cta-link';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-quote-banner',
  imports: [SectionTitle, CtaLink],
  templateUrl: './quote-banner.html',
})
export class QuoteBanner {
  readonly heading = input.required<Heading>();
  readonly cta = input<Cta>();
}
