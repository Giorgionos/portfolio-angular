import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
  {
    id: '4students',
    slug: '4students',
    title: '4Students',
    role: 'Backend developer · REST API',
    status: 'Chiuso · lavoro di team',
    categories: ['backend'],
    visual: 'study-api',
    summary: 'API REST per organizzare attività, calendario, lezioni, sessioni di studio e materiali con dati isolati per utente.',
    overview:
      'Backend ASP.NET Core per una piattaforma di organizzazione dello studio. La soluzione separa presentazione, logica applicativa e accesso ai dati, e offre endpoint autenticati per gestire le risorse personali di ogni studente. È progettata per essere consumata da un client Angular; la documentazione OpenAPI e Scalar è disponibile in ambiente Development.',
    chapters: [
      {
        eyebrow: 'Il bisogno',
        title: 'Un posto per organizzare lo studio',
        body: '4Students riunisce attività, calendario, orario delle lezioni, sessioni Pomodoro e materiali in un’unica API, pensata per un client Angular. Ogni studente può gestire così le proprie risorse attraverso un solo servizio.'
      },
      {
        eyebrow: 'La scelta tecnica',
        title: 'Dati personali, accesso protetto',
        body: 'Registrazione e login verificano l’identità dell’utente. BCrypt protegge le password e il token JWT accompagna le richieste successive; claim e autorizzazione associano ogni operazione ai dati del proprietario.'
      },
      {
        eyebrow: 'Struttura e stato',
        title: 'Livelli separati, API documentate',
        body: 'L’API separa presentazione, logica applicativa e accesso ai dati; repository generico e Unit of Work coordinano la persistenza. In Development, OpenAPI e Scalar permettono di esplorare gli endpoint.'
      }
    ],
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'SQL Server', 'JWT', 'BCrypt', 'AutoMapper', 'Scalar'],
    technicalNote: 'L’upload fisico dei materiali su Azure Blob Storage non è ancora implementato; l’API ne gestisce i metadati.',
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
    status: 'Progetto di team',
    categories: ['backend'],
    visual: 'room-booking',
    summary: 'Gestione e prenotazione di spazi universitari con transazioni atomiche, test di concorrenza e disponibilità fail-closed.',
    overview:
      'Applicazione web per il catalogo degli spazi universitari, le prenotazioni individuali e i gruppi di studio. Sviluppato in team Agile/Scrum, il progetto mette in evidenza il lavoro backend su prenotazioni, concorrenza e disponibilità: se il servizio che verifica gli spazi non è raggiungibile, l’applicazione evita di mostrare disponibilità non confermate.',
    chapters: [
      {
        eyebrow: 'Il contesto',
        title: 'Spazi condivisi, prenotazioni affidabili',
        body: 'UniRoom raccoglie in un’unica applicazione il catalogo delle aule, le prenotazioni individuali e i gruppi di studio. Sviluppato in team Agile/Scrum, concentra il lavoro backend sulla gestione affidabile di spazi condivisi.'
      },
      {
        eyebrow: 'La sfida',
        title: 'La concorrenza non è un dettaglio',
        body: 'Se due richieste arrivano insieme, non devono confermare lo stesso spazio. Creazione e modifica sono atomiche; se il servizio di disponibilità non risponde, UniRoom restituisce HTTP 503 invece di mostrare uno stato non verificato.'
      },
      {
        eyebrow: 'La verifica',
        title: 'Verificare i flussi reali',
        body: 'I test xUnit e WebApplicationFactory verificano i flussi dell’applicazione; SQLite fornisce una persistenza concreta durante le prove, incluse le condizioni di errore.'
      }
    ],
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'Entity Framework Core', 'SQLite', 'xUnit', 'WebApplicationFactory'],
    technicalNote: 'I gruppi di studio supportano inviti tramite codice e approvazioni da parte dell’host.',
    images: [
      'projects/uniroom/uniroom-aule.png',
      'projects/uniroom/uniroom-prenotazione.png',
      'projects/uniroom/uniroom-prenotazione2.png'
    ],
    imageCaptions: [
      'Il catalogo delle aule disponibili',
      'La schermata di prenotazione di uno spazio',
      'Una vista aggiuntiva del flusso di prenotazione'
    ]
  },
  {
    id: 'cinepulse',
    slug: 'cinepulse',
    title: 'CinePulse',
    role: 'Frontend developer · SPA',
    status: 'SPA Angular',
    categories: ['frontend'],
    summary: 'SPA Angular per scoprire film e serie, gestire una watchlist e prenotare posti per le proiezioni al cinema.',
    overview:
      'Applicazione Single Page per esplorare un catalogo di film e serie TV, consultare le schede dei contenuti e gestire le attività legate alla visione. L’interfaccia usa componenti riutilizzabili e ricerca reattiva. Le prenotazioni sono riservate ai contenuti disponibili al cinema, mentre i titoli solo in streaming restano consultabili.',
    chapters: [
      {
        eyebrow: 'Esplorazione',
        title: 'Un catalogo da esplorare',
        body: 'Nel catalogo si cercano film e serie per titolo, genere, anno o disponibilità. Da ogni risultato si passa alla scheda con cast, trailer e valutazioni.'
      },
      {
        eyebrow: 'Un flusso coerente',
        title: 'Dal titolo alla serata al cinema',
        body: 'Per i titoli al cinema si può scegliere data, orario, biglietto e posti. Se un contenuto è disponibile solo in streaming, resta consultabile ma non propone una prenotazione: una route guard mantiene coerenti le azioni disponibili.'
      },
      {
        eyebrow: 'Esperienza e struttura',
        title: 'Un’interfaccia reattiva',
        body: 'Componenti riutilizzabili e ricerca reattiva tengono insieme catalogo e schede. La watchlist raccoglie i titoli da ritrovare; un form permette di segnalare problemi relativi ai contenuti.'
      }
    ],
    tech: ['Angular', 'TypeScript', 'Standalone Components', 'Signals', 'Reactive Forms', 'Angular Router', 'Route Guards'],
    technicalNote: 'Il routing lazy-loaded separa le schermate e carica i percorsi dedicati quando servono.',
    images: [
      'projects/cinepulse/cinepulse-catalogo.png',
      'projects/cinepulse/cinepulse-home.png',
      'projects/cinepulse/cinepulse-ricerca.png',
      'projects/cinepulse/cinepulse-watchlist.png'
    ],
    imageCaptions: [
      'Il catalogo dei film e delle serie',
      'La schermata iniziale di CinePulse',
      'La ricerca e i filtri del catalogo',
      'La watchlist personale'
    ]
  },
  {
    id: 'gestionale-ricette',
    slug: 'gestionale-ricette',
    title: 'Gestionale Ricette',
    role: 'Frontend developer · Angular',
    status: 'Prototipo · senza persistenza',
    categories: ['frontend'],
    summary: 'Ricettario Angular con ricerca, preferiti e pianificazione dei pasti settimanali con lista della spesa.',
    overview:
      'Applicazione web per organizzare le ricette di casa e pianificare i pasti. Le ricette e i dati iniziali sono caricati da file JSON statici; preferiti e menù sono mantenuti in memoria e si azzerano al ricaricamento. Il form per aggiungere ricette è validato, ma al momento non salva i dati in modo persistente.',
    chapters: [
      {
        eyebrow: 'Raccolta',
        title: 'Ricette, ricerca e preferiti',
        body: 'Il catalogo parte da dati JSON e si può filtrare per nome, categoria o difficoltà. Le schede mostrano tempi, porzioni, ingredienti e procedimento; i preferiti aiutano a ritrovare le ricette più usate.'
      },
      {
        eyebrow: 'Pianificazione',
        title: 'Pianificare la settimana',
        body: 'Si possono distribuire le ricette nei giorni della settimana; il menu riepiloga i tempi e raccoglie gli ingredienti in una lista della spesa.'
      },
      {
        eyebrow: 'Stato attuale',
        title: 'Un prototipo trasparente',
        body: 'Questo prototipo non salva ancora le modifiche: preferiti e menu esistono solo in memoria e si azzerano al ricaricamento. Anche il form per nuove ricette è validato, ma non persiste i dati.'
      }
    ],
    tech: ['Angular 22', 'TypeScript', 'Signals', 'Angular Router', 'Tailwind CSS', 'HttpClient', 'Vitest'],
    images: []
  },
  {
    id: 'stockflow',
    slug: 'stockflow',
    title: 'StockFlow',
    role: 'Frontend developer',
    status: 'In lavorazione',
    categories: ['frontend', 'backend'],
    visual: 'stockflow-inventory',
    summary: 'MVP leggero per gestire prodotti, fornitori, magazzini e movimenti, con controlli pensati per prevenire errori manuali e giacenze incoerenti.',
    overview:
      'StockFlow affronta un problema concreto: tenere allineati prodotti, fornitori, magazzini e movimenti di merce. Il progetto è in lavorazione e punta a rendere i flussi di inventario più leggibili, lasciando le regole di integrità al server.',
    chapters: [
      {
        eyebrow: 'Il problema',
        title: 'Una vista chiara della merce',
        body: 'Il brief mette insieme prodotti, fornitori, magazzini e movimenti per rendere più chiara la gestione dell’inventario e ridurre gli errori manuali e le giacenze incoerenti.'
      },
      {
        eyebrow: 'Il mio contributo',
        title: 'Un frontend organizzato per attività',
        body: 'Mi occupo del frontend, realizzato con React, TypeScript e Vite. Le schermate di catalogo, magazzini, movimenti e fornitori sono separate; format.ts raccoglie la formattazione condivisa e src/api/client.ts centralizza l’accesso alle API.'
      },
      {
        eyebrow: 'In lavorazione',
        title: 'Proteggere la coerenza dello stock',
        body: 'Il brief richiede movimenti in tempo reale e controlli di integrità lato server per mantenere coerenti le giacenze. Il progetto comprende anche una parte backend; i relativi dettagli tecnici non sono specificati in questa scheda.'
      }
    ],
    tech: ['React', 'TypeScript', 'Vite'],
    technicalNote: 'È presente una parte backend; stack e struttura non sono descritti in questa scheda.',
    images: []
  }
];