import { Component, input } from '@angular/core';
import { Heading, NavLink, ServiceItem } from '../../shared/models/content.models';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-services',
  imports: [SectionTitle],
  templateUrl: './services.html',
})
export class Services {
  readonly sectionId = input('services');
  readonly heading = input.required<Heading>();
  readonly intro = input('');
  readonly services = input.required<ServiceItem[]>();
  /** Link shown on every service card; pass null to hide it. */
  readonly link = input<NavLink | null>({ label: 'Discuss your project ↗', href: '#contact' });
}
