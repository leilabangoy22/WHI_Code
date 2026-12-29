import { Component, inject, input } from '@angular/core';
import { FooterColumn } from '../../shared/models/content.models';
import { TelHrefPipe } from '../../shared/pipes/tel-href.pipe';
import { SITE_INFO } from '../../shared/site-info';

@Component({
  selector: 'app-site-footer',
  imports: [TelHrefPipe],
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  readonly description = input('');
  readonly badge = input('');
  readonly columns = input<FooterColumn[]>([]);
  readonly contactTitle = input('Get in Touch');
  readonly backToTopHref = input('#home');

  protected readonly site = inject(SITE_INFO);
  protected readonly year = new Date().getFullYear();
}
