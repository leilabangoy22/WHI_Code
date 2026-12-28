import { Component } from '@angular/core';

interface Service {
  number: string;
  symbol: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
})
export class Services {
  protected readonly services: Service[] = [
    {
      number: '01',
      symbol: '⌂',
      title: 'Kitchens & Bathrooms',
      description: 'Make everyday spaces more practical, welcoming, and beautifully finished.',
    },
    {
      number: '02',
      symbol: '▧',
      title: 'Basements & Additions',
      description: 'Make more room for living with thoughtful layouts and functional spaces.',
    },
    {
      number: '03',
      symbol: '◇',
      title: 'Flooring & Painting',
      description: 'Refresh your interiors with carefully finished surfaces and details.',
    },
    {
      number: '04',
      symbol: '⌘',
      title: 'Foundations & Contracting',
      description:
        'Demolition, underpinning, drywall, footing, foundation, and general contracting.',
    },
  ];
}
