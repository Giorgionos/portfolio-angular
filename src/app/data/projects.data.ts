import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
  {
    id: '4students',
    slug: '4students',
    title: '4Students',
    role: 'Backend REST API · .NET 10',
    category: 'backend',
    summary: 'API REST per organizzare attività, calendario, lezioni, sessioni di studio e materiali con dati isolati per utente.',
    overview:
      'Backend ASP.NET Core per una piattaforma di organizzazione dello studio. La soluzione separa presentazione, logica applicativa e accesso ai dati, e offre endpoint autenticati per gestire le risorse personali di ogni studente. È progettata per essere consumata da un client Angular; la documentazione OpenAPI e Scalar è disponibile in ambiente Development.',
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'SQL Server', 'JWT', 'BCrypt', 'AutoMapper', 'Scalar'],
    features: [
      'Registrazione e login con password protette tramite BCrypt e token JWT.',
      'Operazioni CRUD per To-Do, calendario, orario delle lezioni e sessioni Pomodoro.',
      'Isolamento delle risorse per utente autenticato tramite claim e autorizzazione.',
      'Architettura a tre livelli con repository generico e Unit of Work.',
      'Gestione dei metadati dei materiali; il caricamento fisico su Azure Blob Storage non è ancora implementato.',
      'Documentazione interattiva OpenAPI e Scalar in ambiente Development.'
    ],
    images: [],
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
    slug: 'uniroom',
    title: 'UniRoom',
    role: 'Backend developer · Team Agile/Scrum',
    category: 'backend',
    summary: 'Gestione e prenotazione di spazi universitari con transazioni atomiche, test di concorrenza e disponibilità fail-closed.',
    overview:
      'Applicazione web per il catalogo degli spazi universitari, le prenotazioni individuali e i gruppi di studio. Sviluppato in team Agile/Scrum, il progetto mette in evidenza il lavoro backend su prenotazioni, concorrenza e disponibilità: se il servizio che verifica gli spazi non è raggiungibile, l’applicazione evita di mostrare disponibilità non confermate.',
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'Entity Framework Core', 'SQLite', 'xUnit', 'WebApplicationFactory'],
    features: [
      'Autenticazione con cookie e gestione di ruoli e permessi.',
      'Catalogo delle aule con filtri combinati per le attrezzature disponibili.',
      'Creazione, modifica atomica e cancellazione delle prenotazioni individuali.',
      'Gruppi di studio con posti riservati, inviti tramite codice e approvazioni dell’host.',
      'Gestione fail-closed: quando la disponibilità non è verificabile, l’API restituisce HTTP 503 invece di dati fittizi.',
      'Test xUnit e Microsoft.AspNetCore.Mvc.Testing per verificare i flussi backend.'
    ],
    images: [
      'projects/uniroom/uniroom-aule.png',
      'projects/uniroom/uniroom-prenotazione.png',
      'projects/uniroom/uniroom-prenotazione2.png'
    ]
  },
  {
    id: 'cinepulse',
    slug: 'cinepulse',
    title: 'CinePulse',
    role: 'Frontend Angular · SPA',
    category: 'frontend',
    summary: 'SPA Angular per scoprire film e serie, gestire una watchlist e prenotare posti per le proiezioni al cinema.',
    overview:
      'Applicazione Single Page per esplorare un catalogo di film e serie TV, consultare le schede dei contenuti e gestire le attività legate alla visione. L’interfaccia usa componenti riutilizzabili, ricerca reattiva e routing lazy-loaded. Le prenotazioni sono riservate ai contenuti disponibili al cinema, mentre i titoli solo in streaming restano consultabili.',
    tech: ['Angular', 'TypeScript', 'Standalone Components', 'Signals', 'Reactive Forms', 'Angular Router', 'Route Guards'],
    features: [
      'Catalogo con ricerca per titolo, genere, anno e disponibilità in cinema o streaming.',
      'Schede di dettaglio con cast, trailer e valutazioni.',
      'Prenotazione al cinema con scelta di data, orario, tipo di biglietto e numero di posti.',
      'Route guard per impedire la prenotazione di contenuti disponibili solo in streaming.',
      'Watchlist personale e form per segnalare problemi relativi a contenuti o prenotazioni.'
    ],
    images: [
      'projects/cinepulse/cinepulse-catalogo.png',
      'projects/cinepulse/cinepulse-home.png',
      'projects/cinepulse/cinepulse-ricerca.png',
      'projects/cinepulse/cinepulse-watchlist.png'
    ]
  },
  {
    id: 'gestionale-ricette',
    slug: 'gestionale-ricette',
    title: 'Gestionale Ricette',
    role: 'Frontend Angular · Testing',
    category: 'frontend',
    summary: 'Ricettario Angular con ricerca, preferiti e pianificazione dei pasti settimanali con lista della spesa.',
    overview:
      'Applicazione web per organizzare le ricette di casa e pianificare i pasti. Le ricette e i dati iniziali sono caricati da file JSON statici; preferiti e menù sono mantenuti in memoria e si azzerano al ricaricamento. Il form per aggiungere ricette è validato, ma al momento non salva i dati in modo persistente.',
    tech: ['Angular 22', 'TypeScript', 'Signals', 'Angular Router', 'Tailwind CSS', 'HttpClient', 'Vitest'],
    features: [
      'Catalogo con ricerca per nome e filtri per categoria e difficoltà.',
      'Schede ricetta con tempi, porzioni, ingredienti e procedimento.',
      'Preferiti e menù settimanale organizzato per giorno.',
      'Riepilogo dei tempi e generazione della lista della spesa dagli ingredienti pianificati.',
      'Sezioni dedicate agli chef e form validato per l’inserimento di una ricetta.',
      'Test automatici eseguiti con Vitest.'
    ],
    images: []
  }
];