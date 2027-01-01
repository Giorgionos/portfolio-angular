import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { AppReveal } from '../shared/app-reveal.directive';
import { ProjectVisualComponent } from '../shared/project-visual';
import { PROJECTS } from '../data/projects.data';
import { Project } from '../models/project.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, AppReveal, ProjectVisualComponent],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss'
})
export class ProjectDetail {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly route = toSignal(this.activatedRoute.paramMap, {
    initialValue: this.activatedRoute.snapshot.paramMap
  });
  private readonly imageSelection = signal({ slug: '', index: 0 });
  private readonly imageErrorSlug = signal<string | null>(null);
  protected readonly project = computed(() =>
    PROJECTS.find((item) => item.slug === this.route().get('slug')) ?? null
  );
  protected readonly activeImageIndex = computed(() =>
    this.imageSelection().slug === this.route().get('slug') ? this.imageSelection().index : 0
  );
  protected readonly imageUnavailable = computed(() =>
    this.imageErrorSlug() === this.route().get('slug')
  );

  protected categoryLabel(project: Project): string {
    return project.categories
      .map((category) => category === 'backend' ? 'Backend' : 'Frontend')
      .join(' · ');
  }

  constructor() {
    effect(() => {
      const project = this.project();
      this.title.setTitle(project
        ? `${project.title} | Giorgio Smaldino — Portfolio`
        : 'Progetto non trovato | Giorgio Smaldino — Portfolio');
    });
  }

  protected setActiveImage(index: number): void {
    const images = this.project()?.images ?? [];
    if (Number.isInteger(index) && index >= 0 && index < images.length) {
      this.imageSelection.set({ slug: this.route().get('slug') ?? '', index });
      this.imageErrorSlug.set(null);
    }
  }

  protected onImageError(): void {
    this.imageErrorSlug.set(this.route().get('slug'));
  }
}
