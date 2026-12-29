import { Component, input } from '@angular/core';
import { Cta, Heading, ImageAsset } from '../../shared/models/content.models';
import { CtaLink } from '../../shared/ui/cta-link/cta-link';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-hero',
  imports: [SectionTitle, CtaLink],
  templateUrl: './hero.html',
})
export class Hero {
  readonly heading = input.required<Heading>();
  readonly image = input.required<ImageAsset>();
  readonly text = input('');
  readonly primaryCta = input<Cta>();
  readonly secondaryCta = input<Cta>();
  readonly note = input('');
  readonly sideLabel = input('');
}
