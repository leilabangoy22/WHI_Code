import {
  Component,
  DOCUMENT,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Project } from '../projects/project.model';

@Component({
  selector: 'app-lightbox',
  templateUrl: './lightbox.html',
})
export class Lightbox {
  readonly projects = input.required<Project[]>();
  /** Index of the project to show; null means the lightbox is closed. */
  readonly index = input<number | null>(null);

  readonly closed = output<void>();
  readonly navigate = output<number>();

  private readonly document = inject(DOCUMENT);
  private readonly closeButton = viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  protected readonly isOpen = computed(() => this.index() !== null);
  protected readonly project = computed(() => {
    const i = this.index();
    return i === null ? null : this.projects()[i] ?? null;
  });
  protected readonly counter = computed(() => {
    const i = this.index() ?? 0;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `PROJECT ${pad(i + 1)} / ${pad(this.projects().length)}`;
  });

  constructor() {
    let wasOpen = false;
    effect(() => {
      const open = this.isOpen();
      this.document.body.classList.toggle('no-scroll', open);
      if (open && !wasOpen) {
        this.closeButton().nativeElement.focus();
      }
      wasOpen = open;
    });
  }

  protected previous(): void {
    this.navigate.emit((this.index() ?? 0) - 1);
  }

  protected next(): void {
    this.navigate.emit((this.index() ?? 0) + 1);
  }

  protected close(): void {
    this.closed.emit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  @HostListener('document:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    if (!this.isOpen()) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowLeft') this.previous();
    if (event.key === 'ArrowRight') this.next();
  }
}
