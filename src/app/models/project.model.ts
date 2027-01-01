export type ProjectCategory = 'backend' | 'frontend';
export type ProjectVisual = 'study-api' | 'room-booking' | 'stockflow-inventory';

export interface ApiSample {
  id: 'login' | 'todos' | 'pomodoro';
  label: string;
  method: 'POST' | 'GET';
  path: string;
  status: string;
  body: string;
}

export interface ProjectChapter {
  eyebrow: string;
  title: string;
  body: string;
}

export interface Project {
  id: '4students' | 'uniroom' | 'cinepulse' | 'gestionale-ricette' | 'stockflow';
  slug: string;
  title: string;
  role: string;
  status: string;
  categories: ProjectCategory[];
  summary: string;
  overview: string;
  chapters: ProjectChapter[];
  tech: string[];
  technicalNote?: string;
  images: string[];
  imageCaptions?: string[];
  visual?: ProjectVisual;
  repoUrl?: string;
  liveUrl?: string;
  apiSamples?: ApiSample[];
}