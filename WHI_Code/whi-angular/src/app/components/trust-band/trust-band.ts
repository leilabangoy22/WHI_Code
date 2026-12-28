import { Component } from '@angular/core';

@Component({
  selector: 'app-trust-band',
  templateUrl: './trust-band.html',
})
export class TrustBand {
  protected readonly items = [
    { icon: '◇', label: 'Quality Workmanship' },
    { icon: '⌂', label: 'Residential & Commercial' },
    { icon: '✓', label: 'Licensed & Fully Insured' },
  ];
}
