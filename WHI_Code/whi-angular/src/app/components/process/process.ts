import { Component, input } from '@angular/core';
import { Cta, Heading, ProcessStep } from '../../shared/models/content.models';
import { CtaLink } from '../../shared/ui/cta-link/cta-link';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-process',
  imports: [SectionTitle, CtaLink],
  templateUrl: './process.html',
})
export class Process {
  readonly heading = input.required<Heading>();
  readonly intro = input('');
  readonly cta = input<Cta>();
  readonly steps = input.required<ProcessStep[]>();
}
