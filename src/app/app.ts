import { Component, computed, signal } from '@angular/core';
import { PROJECTS } from './data/projects.data';
import { ApiSample, Project, ProjectCategory } from './models/project.model';
import { ProjectCaseStudy } from './project-case-study/project-case-study';

type FilterValue = 'all' | ProjectCategory;

interface PctoItem {
  period: string;
  organization: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectCaseStudy],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly email = 'Giorgio.smaldino@gmail.com';
  protected readonly linkedinUrl = 'https://www.linkedin.com/in/giorgio-smaldino-66523a298/';
  protected readonly area = 'Cassano delle Murge (BA)';
  protected readonly emailCopyStatus = signal<string | null>(null);
  protected readonly projects = PROJECTS;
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
  protected readonly selectedProject = signal<Project | null>(null);
  protected readonly failedImages = signal<Record<string, boolean>>({});
  protected readonly activeEndpoint = signal<Record<string, ApiSample['id']>>({
    '4students': 'login'
  });

  protected readonly filteredProjects = computed(() => {
    const current = this.filter();
    return current === 'all'
      ? this.projects
      : this.projects.filter((p) => p.category === current);
  });

  protected setFilter(value: FilterValue): void {
    this.filter.set(value);
  }

  protected selectEndpoint(projectId: string, endpoint: ApiSample['id']): void {
    this.activeEndpoint.update((prev) => ({ ...prev, [projectId]: endpoint }));
  }

  protected currentSample(project: Project): ApiSample | undefined {
    const id = this.activeEndpoint()[project.id] ?? 'login';
    return project.apiSamples?.find((s) => s.id === id) ?? project.apiSamples?.[0];
  }

  protected imageFailed(projectId: string): boolean {
    return this.failedImages()[projectId] ?? false;
  }

  protected onImageError(projectId: string): void {
    this.failedImages.update((failed) => ({ ...failed, [projectId]: true }));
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

  protected openModal(project: Project): void {
    this.selectedProject.set(project);
  }

  protected closeModal(): void {
    this.selectedProject.set(null);
  }
}