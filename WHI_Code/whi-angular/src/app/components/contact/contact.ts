import { Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Heading, Highlight } from '../../shared/models/content.models';
import { TelHrefPipe } from '../../shared/pipes/tel-href.pipe';
import { SITE_INFO } from '../../shared/site-info';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, SectionTitle, TelHrefPipe],
  templateUrl: './contact.html',
})
export class Contact {
  readonly sectionId = input('contact');
  readonly heading = input.required<Heading>();
  readonly intro = input('');
  readonly locationLabel = input('OUR LOCATION');
  readonly phoneLabel = input('CALL US');
  readonly assurance = input<Highlight>();

  readonly formHeading = input<Heading>({ eyebrow: 'START A CONVERSATION', title: 'Request a Quote' });
  readonly formIntro = input('');
  readonly serviceOptions = input.required<string[]>();
  readonly messagePlaceholder = input('Tell us about your project...');
  readonly submitLabel = input('Prepare Quote Request ↗');
  /** Subject prefix of the generated email; the chosen service is appended. */
  readonly emailSubject = input('Quote request');
  readonly emailIntro = input('I would like to request a quote.');

  protected readonly site = inject(SITE_INFO);
  private readonly document = inject(DOCUMENT);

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

    const subject = encodeURIComponent(`${this.emailSubject()} - ${service}`);
    const body = encodeURIComponent(
      `Hello ${this.site.name},\n\n` +
        `${this.emailIntro()}\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email || 'Not provided'}\n` +
        `Service: ${service}\n` +
        `Project details: ${message || 'Not provided'}\n\n` +
        `Thank you.`,
    );

    const recipient = this.site.email ?? '';
    this.status.set(
      recipient
        ? 'Your email application will open with your quote request.'
        : "Your email application will open. Please enter the company's email address before sending.",
    );

    this.document.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  }
}
