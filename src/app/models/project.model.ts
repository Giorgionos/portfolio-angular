export type ProjectCategory = 'backend' | 'frontend';

export interface ApiSample {
  id: 'login' | 'todos' | 'pomodoro';
  label: string;
  method: 'POST' | 'GET';
  path: string;
  status: string;
  body: string;
}

export interface Project {
  id: '4students' | 'uniroom' | 'cinepulse' | 'gestionale-ricette';
  slug: string;
  title: string;
  role?: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  tech: string[];
  features: string[];
  images: string[];
  repoUrl?: string;
  liveUrl?: string;
  apiSamples?: ApiSample[];
}