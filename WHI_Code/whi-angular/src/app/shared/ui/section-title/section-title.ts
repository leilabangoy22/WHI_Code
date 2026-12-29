import { Component, booleanAttribute, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Heading } from '../../models/content.models';

/** Eyebrow + heading with an optional emphasized second line. */
@Component({
  selector: 'app-section-title',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (heading().eyebrow; as eyebrow) {
      <p class="eyebrow" [class.light-eyebrow]="light()">{{ eyebrow }}</p>
    }
    @switch (level()) {
      @case (1) {
        <h1><ng-container [ngTemplateOutlet]="text" /></h1>
      }
      @case (3) {
        <h3><ng-container [ngTemplateOutlet]="text" /></h3>
      }
      @default {
        <h2><ng-container [ngTemplateOutlet]="text" /></h2>
      }
    }
    <ng-template #text>
      {{ heading().title }}
      @if (heading().highlight; as highlight) {
        <br />
        {{ heading().highlightLead }}<em>{{ highlight }}</em>
      }
    </ng-template>
  `,
})
export class SectionTitle {
  readonly heading = input.required<Heading>();
  readonly level = input<1 | 2 | 3>(2);
  /** Use the light eyebrow style (for dark backgrounds). */
  readonly light = input(false, { transform: booleanAttribute });
}
