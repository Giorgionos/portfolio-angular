import { Injectable, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RevealNavigationState {
  private readonly router = inject(Router);
  private previousCompletedUrl = '';
  private lastCompletedUrl = '';

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.previousCompletedUrl = this.lastCompletedUrl;
        this.lastCompletedUrl = event.urlAfterRedirects;
      });
  }

  shouldRevealImmediately(): boolean {
    const navigation = this.router.getCurrentNavigation();
    const targetUrl = navigation?.finalUrl?.toString() ?? this.router.url;
    const returnedFromProject =
      this.lastCompletedUrl.includes('/projects/') ||
      this.previousCompletedUrl.includes('/projects/') ||
      navigation?.previousNavigation?.finalUrl?.toString().includes('/projects/');
    return !targetUrl.includes('/projects/') && !!returnedFromProject;
  }
}
