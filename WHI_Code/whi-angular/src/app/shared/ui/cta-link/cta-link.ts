import { Component, computed, input } from '@angular/core';
import { Cta, CtaVariant } from '../../models/content.models';

const VARIANT_CLASSES: Record<CtaVariant, string> = {
  gold: 'button button-gold',
  navy: 'button button-navy',
  light: 'text-link light-link',
  dark: 'text-link dark-link',
};

/** Call-to-action link rendered as a button or a text link. */
@Component({
  selector: 'app-cta-link',
  host: { style: 'display: contents' },
  template: `
    <a [class]="classes()" [href]="cta().href">
      @if (isTextLink()) {
        {{ cta().label }} <span>→</span>
      } @else {
        {{ cta().label }} ↗
      }
    </a>
  `,
})
export class CtaLink {
  readonly cta = input.required<Cta>();
  /** Variant used when the CTA itself does not specify one. */
  readonly defaultVariant = input<CtaVariant>('gold');

  private readonly variant = computed(() => this.cta().variant ?? this.defaultVariant());
  protected readonly classes = computed(() => VARIANT_CLASSES[this.variant()]);
  protected readonly isTextLink = computed(
    () => this.variant() === 'light' || this.variant() === 'dark',
  );
}
