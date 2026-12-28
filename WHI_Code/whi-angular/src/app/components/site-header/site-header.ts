import { Component, ElementRef, HostListener, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
})
export class SiteHeader {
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
