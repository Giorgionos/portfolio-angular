import { Component, ElementRef, HostListener, ViewChild, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import {
  type SimpleIcon,
  siAngular,
  siDotnet,
  siGithub,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest
} from 'simple-icons';
import { AppReveal } from '../shared/app-reveal.directive';
import { ProjectVisualComponent } from '../shared/project-visual';
import { PROJECTS } from '../data/projects.data';
import { ApiSample, Project, ProjectCategory } from '../models/project.model';

type FilterValue = 'all' | ProjectCategory;

interface PctoItem {
  period: string;
  organization: string;
  description: string;
}

interface TechnologyLogo {
  icon: SimpleIcon;
  label: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, AppReveal, ProjectVisualComponent],
  templateUrl: './home-page.html'
})
export class HomePage {
  private readonly title = inject(Title);
  @ViewChild('projectGrid') private projectGrid?: ElementRef<HTMLElement>;

  protected readonly email = 'Giorgio.smaldino@gmail.com';
  protected readonly linkedinUrl = 'https://www.linkedin.com/in/giorgio-smaldino-66523a298/';
  protected readonly area = 'Cassano delle Murge (BA)';
  protected readonly emailCopyStatus = signal<string | null>(null);
  protected readonly projects = PROJECTS;
  protected readonly projectCount = PROJECTS.length;
  protected readonly backendProjectCount = PROJECTS.filter((project) =>
    project.categories.includes('backend') && project.tech.includes('.NET 10')
  ).length;
  protected readonly socialIcons = { github: siGithub };
  protected readonly technologyIcons: Record<string, SimpleIcon> = {
    'C#': siDotnet,
    '.NET 10': siDotnet,
    'ASP.NET Core': siDotnet,
    'EF Core': siDotnet,
    'Entity Framework Core': siDotnet,
    Angular: siAngular,
    'Angular 22': siAngular,
    TypeScript: siTypescript,
    React: siReact,
    Vite: siVite,
    SQLite: siSqlite,
    'Tailwind CSS': siTailwindcss,
    Vitest: siVitest
  };
  protected readonly pctoExperiences: PctoItem[] = [
    {
      period: '2023/2024',
      organization: 'Auriga',
      description: 'PCTO — gestione e manutenzione di codice Python, con presentazione finale del percorso svolto.'
    },
    {
      period: '2022/2023',
      organization: 'Happy Network',
      description: 'PCTO — Gioia del Colle (BA): progettazione e simulazione di una rete tramite Cisco Packet Tracer.'
    }
  ];
  protected readonly filter = signal<FilterValue>('all');
  protected readonly failedImages = signal<Record<string, boolean>>({});
  protected readonly activeEndpoint = signal<Record<string, ApiSample['id']>>({
    '4students': 'login'
  });
  protected readonly activeImages = signal<Record<string, number>>({});
  protected readonly menuOpen = signal(false);
  protected readonly detailsOpen = signal(false);
  protected readonly pointerX = signal(0);
  protected readonly pointerY = signal(0);
  protected readonly scrollOffset = signal(0);

  constructor() {
    this.title.setTitle('Giorgio Smaldino | Junior Full-Stack / .NET Developer');
  }

  protected readonly filteredProjects = computed(() => {
    const current = this.filter();
    return current === 'all'
      ? this.projects
      : this.projects.filter((project) => project.categories.includes(current));
  });

  protected projectTechLogos(project: Project): TechnologyLogo[] {
    const logos = new Map<string, TechnologyLogo>();
    for (const technology of project.tech) {
      const icon = this.technologyIcons[technology];
      if (!icon) continue;
      const existing = logos.get(icon.slug);
      logos.set(icon.slug, {
        icon,
        label: existing ? `${existing.label} · ${technology}` : technology
      });
    }
    return [...logos.values()].slice(0, 4);
  }

  protected setFilter(value: FilterValue): void {
    if (this.filter() === value) return;
    this.filter.set(value);
    const scrollToProjects = (): void => {
      const prefersReducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      this.projectGrid?.nativeElement.scrollIntoView?.({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    };

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(scrollToProjects);
    } else {
      scrollToProjects();
    }
  }

  protected selectEndpoint(projectId: string, endpoint: ApiSample['id']): void {
    this.activeEndpoint.update((previous) => ({ ...previous, [projectId]: endpoint }));
  }

  protected currentSample(project: Project): ApiSample | undefined {
    const id = this.activeEndpoint()[project.id] ?? 'login';
    return project.apiSamples?.find((sample) => sample.id === id) ?? project.apiSamples?.[0];
  }

  protected imageFailed(projectId: string): boolean {
    return this.failedImages()[projectId] ?? false;
  }

  protected onImageError(projectId: string): void {
    this.failedImages.update((failed) => ({ ...failed, [projectId]: true }));
  }

  protected currentImage(project: Project): string {
    const index = this.activeImages()[project.id] ?? 0;
    return project.images[index] ?? project.images[0];
  }

  protected changeImage(project: Project, direction: number): void {
    if (project.images.length < 2) return;
    this.activeImages.update((images) => {
      const current = images[project.id] ?? 0;
      return { ...images, [project.id]: (current + direction + project.images.length) % project.images.length };
    });
    this.failedImages.update((failed) => ({ ...failed, [project.id]: false }));
  }

  protected async copyEmail(): Promise<void> {
    const clipboard = globalThis.navigator?.clipboard;
    if (!clipboard?.writeText) {
      this.emailCopyStatus.set('Copia non disponibile');
      return;
    }

    try {
      await clipboard.writeText(this.email);
      this.emailCopyStatus.set('Copiato');
    } catch (error) {
      console.error('Impossibile copiare l’indirizzo email.', error);
      this.emailCopyStatus.set('Copia non riuscita');
    }
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected toggleDetails(): void {
    this.detailsOpen.update((open) => !open);
  }

  @HostListener('window:pointermove', ['$event'])
  protected onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.pointerX.set(Math.max(-18, Math.min(18, (event.clientX / window.innerWidth - 0.5) * 36)));
    this.pointerY.set(Math.max(-12, Math.min(12, (event.clientY / window.innerHeight - 0.5) * 24)));
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrollOffset.set(Math.min(window.scrollY, 520));
  }

  @HostListener('document:keydown.escape')
  protected closeMenuOnEscape(): void {
    this.closeMenu();
  }
}
