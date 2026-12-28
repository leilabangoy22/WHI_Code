import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
})
export class Contact {
  private readonly document = inject(DOCUMENT);

  protected readonly serviceOptions = [
    'Kitchens & Bathrooms',
    'Basements & Additions',
    'Flooring & Painting',
    'Drywall & General Contracting',
    'Underpinning, Demolition & Foundations',
    'Residential Renovation',
    'Commercial Renovation',
    'Other',
  ];

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: Validators.required }),
    phone: new FormControl('', { nonNullable: true, validators: Validators.required }),
    email: new FormControl('', { nonNullable: true }),
    service: new FormControl('', { nonNullable: true, validators: Validators.required }),
    message: new FormControl('', { nonNullable: true }),
  });

  protected readonly status = signal('');

  protected submit(): void {
    const raw = this.form.getRawValue();
    const name = raw.name.trim();
    const phone = raw.phone.trim();
    const email = raw.email.trim();
    const service = raw.service;
    const message = raw.message.trim();

    if (!name || !phone || !service) {
      this.status.set('Please enter your name, phone number, and select a service.');
      return;
    }

    const subject = encodeURIComponent(`Renovation quote request - ${service}`);
    const body = encodeURIComponent(
      `Hello Wang Home Renovations Inc.,\n\n` +
        `I would like to request a renovation quote.\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email || 'Not provided'}\n` +
        `Service: ${service}\n` +
        `Project details: ${message || 'Not provided'}\n\n` +
        `Thank you.`,
    );

    this.status.set(
      "Your email application will open. Please enter the company's email address before sending.",
    );

    this.document.location.href = `mailto:?subject=${subject}&body=${body}`;
  }
}
