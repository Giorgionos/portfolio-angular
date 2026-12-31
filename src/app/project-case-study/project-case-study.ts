import { Component, HostListener, input, output, signal } from '@angular/core';
import { Project } from '../models/project.model';

@Component({
  selector: 'app-project-case-study',
  standalone: true,
  templateUrl: './project-case-study.html',
  styleUrl: './project-case-study.scss'
})
export class ProjectCaseStudy {
  readonly project = input.required<Project>();
  readonly close = output<void>();
  protected readonly activeImageIndex = signal(0);
  protected readonly imageUnavailable = signal(false);

  protected setActiveImage(index: number): void {
    if (Number.isInteger(index) && index >= 0 && index < this.project().images.length) {
      this.activeImageIndex.set(index);
    }
  }

  protected onImageError(): void {
    this.imageUnavailable.set(true);
  }

  @HostListener('document:keydown.escape')
  protected closeOnEscape(): void {
    this.close.emit();
  }
}
