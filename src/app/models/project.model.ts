export type ProjectCategory = 'backend' | 'frontend';

export interface ApiSample {
  id: 'login' | 'todos' | 'pomodoro';
  label: string;
  method: 'POST' | 'GET';
  path: string;
  status: string;
  body: string;
}

export interface ProjectItem {
  id: '4students' | 'uniroom' | 'cinepulse' | 'gestionale-ricette';
  name: string;
  role: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  repoUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  details: {
    problem: string;
    decision: string;
    verification: string;
  };
  apiSamples?: ApiSample[];
}