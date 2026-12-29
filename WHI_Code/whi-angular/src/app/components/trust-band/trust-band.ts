import { Component, input } from '@angular/core';
import { TrustItem } from '../../shared/models/content.models';

@Component({
  selector: 'app-trust-band',
  templateUrl: './trust-band.html',
})
export class TrustBand {
  readonly items = input.required<TrustItem[]>();
}
