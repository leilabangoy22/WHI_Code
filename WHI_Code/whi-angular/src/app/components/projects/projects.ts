import { Component, computed, input, signal } from '@angular/core';
import {
  ALL_FILTER,
  Cta,
  FilterOption,
  Heading,
  Project,
} from '../../shared/models/content.models';
import { CtaLink } from '../../shared/ui/cta-link/cta-link';
import { Lightbox } from '../../shared/ui/lightbox/lightbox';
import { SectionTitle } from '../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-projects',
  imports: [SectionTitle, CtaLink, Lightbox],
  templateUrl: './projects.html',
})
export class Projects {
  readonly sectionId = input('projects');
  readonly heading = input.required<Heading>();
  readonly intro = input('');
  readonly cta = input<Cta>();
  readonly projects = input.required<Project[]>();
  /** Filter buttons; the filter bar is hidden when empty. Use `ALL_FILTER` to match every project. */
  readonly filters = input<FilterOption[]>([]);
  /** Noun used by the lightbox counter and aria labels. */
  readonly itemLabel = input('project');

  protected readonly activeFilter = signal<string>(ALL_FILTER);

  protected readonly visibleProjects = computed(() => {
    const filter = this.activeFilter();
    return this.projects().filter((p) => filter === ALL_FILTER || p.category === filter);
  });

  /** Index into visibleProjects of the project shown in the lightbox, or null when closed. */
  protected readonly lightboxIndex = signal<number | null>(null);

  protected setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  protected open(index: number): void {
    this.lightboxIndex.set(index);
  }

  protected close(): void {
    this.lightboxIndex.set(null);
  }

  protected show(index: number): void {
    const count = this.visibleProjects().length;
    this.lightboxIndex.set((index + count) % count);
  }
}
