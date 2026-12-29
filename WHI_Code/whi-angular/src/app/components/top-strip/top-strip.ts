import { Component, inject } from '@angular/core';
import { SITE_INFO } from '../../shared/site-info';
import { TelHrefPipe } from '../../shared/pipes/tel-href.pipe';

@Component({
  selector: 'app-top-strip',
  imports: [TelHrefPipe],
  templateUrl: './top-strip.html',
})
export class TopStrip {
  protected readonly site = inject(SITE_INFO);
}
