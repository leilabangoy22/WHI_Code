import {
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NavLink } from '../../shared/models/content.models';
import { SITE_INFO } from '../../shared/site-info';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
})
export class SiteHeader {
  readonly links = input<NavLink[]>([]);
  readonly cta = input<NavLink>();
  readonly homeHref = input('#home');

  protected readonly site = inject(SITE_INFO);
  protected readonly menuOpen = signal(false);

  private readonly toggleButton = viewChild.required<ElementRef<HTMLElement>>('toggle');
  private readonly nav = viewChild.required<ElementRef<HTMLElement>>('nav');

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node;
    if (
      !this.nav().nativeElement.contains(target) &&
      !this.toggleButton().nativeElement.contains(target)
    ) {
      this.closeMenu();
    }
  }
}
