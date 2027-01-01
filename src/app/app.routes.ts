import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { ProjectDetail } from './project-detail/project-detail';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'projects/:slug', component: ProjectDetail },
  { path: '**', redirectTo: '' }
];
