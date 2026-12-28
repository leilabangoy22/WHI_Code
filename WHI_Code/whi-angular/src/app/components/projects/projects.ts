import { Component, computed, signal } from '@angular/core';
import { Lightbox } from '../lightbox/lightbox';
import { PROJECTS, ProjectFilter } from './project.model';

@Component({
  selector: 'app-projects',
  imports: [Lightbox],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly filters: { value: ProjectFilter; label: string }[] = [
    { value: 'all', label: 'All Projects' },
    { value: 'living', label: 'Living Spaces' },
    { value: 'details', label: 'Renovation Details' },
  ];

  protected readonly activeFilter = signal<ProjectFilter>('all');

  protected readonly visibleProjects = computed(() => {
    const filter = this.activeFilter();
    return PROJECTS.filter((p) => filter === 'all' || p.category === filter);
  });

  /** Index into visibleProjects of the project shown in the lightbox, or null when closed. */
  protected readonly lightboxIndex = signal<number | null>(null);

  protected setFilter(filter: ProjectFilter): void {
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
