import { ProjectItem } from '../models/project.model';

const GITHUB_USER = 'Giorgionos';

export const PROJECTS: ProjectItem[] = [
  {
    id: '4students',
    name: '4Students',
    role: 'Backend REST API',
    category: 'backend',
    summary:
      'API per l’organizzazione dello studio (To-Do, calendario, orario lezioni, Pomodoro e materiali) con architettura a 3 livelli, JWT e BCrypt.',
    stack: ['.NET 10', 'EF Core', 'SQL Server', 'JWT', 'Scalar'],
    repoUrl: `https://github.com/${GITHUB_USER}/4Students`,
    details: {
      problem: 'Organizzare le attività di studio mantenendo separati i dati di ogni utente.',
      decision: 'Architettura a tre livelli, Repository e Unit of Work; autenticazione JWT con BCrypt.',
      verification: 'Endpoint esplorabili con Scalar (/scalar/v1); una suite automatica non è indicata per questo progetto.'
    },
    apiSamples: [
      {
        id: 'login',
        label: 'login',
        method: 'POST',
        path: '/api/Auth/login',
        status: 'HTTP/1.1 200 OK',
        body: '{\n  "displayName": "Giorgio",\n  "token": "eyJhbGciOiJIUzI1NiIs..."\n}'
      },
      {
        id: 'todos',
        label: 'todos',
        method: 'GET',
        path: '/api/TodoItems',
        status: 'HTTP/1.1 200 OK',
        body: '[\n  { "id": 12, "title": "Studiare EF Core", "isDone": false }\n]'
      },
      {
        id: 'pomodoro',
        label: 'pomodoro',
        method: 'POST',
        path: '/api/PomodoroSessions',
        status: 'HTTP/1.1 201 Created',
        body: '{\n  "label": "Ripasso .NET 10",\n  "workMinutes": 25,\n  "completedCycles": 4\n}'
      }
    ]
  },
  {
    id: 'uniroom',
    name: 'UniRoom',
    role: 'Backend & Concorrenza',
    category: 'backend',
    summary:
      'Prenotazione aule e gruppi studio con transazioni atomiche, gestione concorrenza, logica fail-closed (HTTP 503) e test xUnit su SQLite.',
    stack: ['.NET 10', 'EF Core', 'SQLite', 'xUnit', 'Concorrenza'],
    repoUrl: `https://github.com/${GITHUB_USER}/Gestione-Aule-Campus`,
    imageUrl: 'screenshots/uniroom-aule.png',
    imageAlt: 'Disponibilità aule e fasce orarie su UniRoom',
    details: {
      problem: 'Evitare prenotazioni sovrapposte quando più utenti richiedono la stessa aula.',
      decision: 'Transazioni atomiche e comportamento fail-closed quando la disponibilità non è garantita.',
      verification: 'Test automatici xUnit con SQLite per i flussi di prenotazione e concorrenza.'
    }
  },
  {
    id: 'cinepulse',
    name: 'CinePulse',
    role: 'Frontend SPA',
    category: 'frontend',
    summary:
      'SPA Angular con componenti standalone, Signals, Reactive Forms, Lazy Loading e Route Guard per contenuti solo in streaming.',
    stack: ['Angular', 'Standalone', 'Signals', 'Reactive Forms', 'Lazy Loading'],
    repoUrl: `https://github.com/${GITHUB_USER}/cinepulse`,
    imageUrl: 'screenshots/cinepulse-catalogo.png',
    imageAlt: 'Catalogo film e serie TV su CinePulse',
    details: {
      problem: 'Rendere semplice esplorare un catalogo e distinguere i contenuti disponibili in streaming.',
      decision: 'SPA Angular con Signals, filtri, lazy loading e route guard.',
      verification: 'I flussi includono route guard e conferma della prenotazione; una suite automatica non è indicata per questo progetto.'
    }
  },
  {
    id: 'gestionale-ricette',
    name: 'GestionaleRicette',
    role: 'Frontend Angular · Testing',
    category: 'frontend',
    summary: 'Applicazione web Angular per la gestione di ricette, con test automatizzati tramite Vitest.',
    stack: ['Angular', 'TypeScript', 'Vitest'],
    details: {
      problem: 'Raccogliere e consultare le ricette in un’applicazione web dedicata.',
      decision: 'Frontend realizzato con Angular e verifiche automatizzate con Vitest.',
      verification: 'Test eseguiti con Vitest; i dettagli di copertura dipendono dalla suite del repository.'
    }
  }
];