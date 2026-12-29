import { Pipe, PipeTransform } from '@angular/core';

/** Converts a display phone number ("647-409-7366") into a `tel:` link. */
@Pipe({ name: 'telHref' })
export class TelHrefPipe implements PipeTransform {
  transform(phone: string): string {
    return `tel:${phone.replace(/[^\d+]/g, '')}`;
  }
}
