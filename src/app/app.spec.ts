import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { HomePage } from './home-page/home-page';
import { routes } from './app.routes';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('renders the portfolio introduction and dedicated project links', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Idee chiare');
    expect(compiled.querySelector('.profile-copy')?.textContent).toContain('Sono Giorgio');
    expect(compiled.querySelector('.hero-quote blockquote')?.textContent).toContain(
      'Imparo soprattutto facendo'
    );
    expect(compiled.querySelector('.hero-quote')).toBeTruthy();
    expect(compiled.textContent).toContain('Junior Full-Stack / .NET Developer');
    expect(compiled.querySelectorAll('.project-card')).toHaveLength(5);
    expect(compiled.querySelectorAll('.project-link')).toHaveLength(5);
    expect(compiled.querySelector('.project-link')?.getAttribute('href')).toBe('/projects/4students');
    const projectCards = compiled.querySelectorAll<HTMLElement>('.project-card');
    expect(projectCards[4].querySelector('h3')?.textContent).toBe('StockFlow');
    expect(projectCards[4].querySelector('.media-index')?.textContent).toBe('05 / 05');
    expect(projectCards[4].textContent).toContain('In lavorazione');
    expect(projectCards[4].querySelector('.project-link')?.textContent).toContain('Approfondisci');
    expect(projectCards[4].querySelector('.project-link')?.getAttribute('href')).toBe('/projects/stockflow');
    expect(projectCards[4].querySelector('.project-tech-logos')?.getAttribute('aria-label')).toContain('React');
    expect(projectCards[4].querySelector('.project-tech-logos svg')?.getAttribute('title')).toBe('React');
    expect(compiled.querySelectorAll('.project-card a[href*="github.com"]')).toHaveLength(0);
    expect(compiled.querySelector('#profilo')?.compareDocumentPosition(compiled.querySelector('#percorso')!))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(compiled.querySelector('#percorso .journey-layout')).toBeTruthy();
    expect(compiled.querySelectorAll('#percorso .journey-entry').length).toBeGreaterThan(3);
    expect(compiled.querySelector('#profilo .skills-group .skills')?.textContent).not.toContain('EF Core');
    expect(compiled.querySelectorAll('.expertise-row')).toHaveLength(4);
    expect(compiled.querySelector('.expertise-row h3')?.textContent).toBe('API e servizi');
    expect(compiled.querySelector('.expertise-row p')?.textContent).toContain('Endpoint REST con ASP.NET Core');
  });

  it('filters projects and advances a project preview carousel', async () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const frontendFilter = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.filters button'))
      .find((button) => button.textContent?.includes('Frontend'));
    frontendFilter?.click();
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.project-card')).toHaveLength(3);
    const cinePulseCard = Array.from(compiled.querySelectorAll<HTMLElement>('.project-card'))
      .find((card) => card.textContent?.includes('CinePulse'));
    const preview = cinePulseCard?.querySelector<HTMLImageElement>('.project-media img');
    expect(preview?.getAttribute('src')).toBe('projects/cinepulse/cinepulse-catalogo.png');
    cinePulseCard?.querySelector<HTMLButtonElement>('[aria-label="Immagine successiva di CinePulse"]')?.click();
    fixture.detectChanges();

    expect(preview?.getAttribute('src')).toBe('projects/cinepulse/cinepulse-home.png');

    const backendFilter = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.filters button'))
      .find((button) => button.textContent?.includes('Backend'));
    backendFilter?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.project-card')).toHaveLength(3);
    expect(compiled.querySelector('.project-card:last-child h3')?.textContent).toBe('StockFlow');
  });

  it('keeps the 4Students endpoint preview interactive', async () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const endpoint = compiled.querySelector<HTMLButtonElement>('.api-tabs button:nth-child(2)');
    endpoint?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.api-box pre')?.textContent).toContain('GET /api/TodoItems');
  });

  it('supports the full-screen menu and compact stack details panel', async () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.menu-toggle')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('#site-menu')?.textContent).toContain('Chi sono');
    expect(compiled.querySelector<HTMLButtonElement>('.menu-toggle')?.getAttribute('aria-expanded')).toBe('true');

    compiled.querySelector<HTMLButtonElement>('.details-toggle')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('#stack-details')?.textContent).toContain('Un approccio end-to-end');
  });

  it('reports when the contact email is copied', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    });

    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const contactButton = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '[data-copy-email]'
    );
    contactButton?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith('Giorgio.smaldino@gmail.com');
    expect(fixture.nativeElement.textContent).toContain('Copiato');
  });

  it('replaces a broken project preview with a fallback', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector('.project-card:nth-child(3) .project-media img') as HTMLImageElement;
    image.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Anteprima non disponibile');
  });

  it('keeps education, experience, academic foundations and contact details', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(text).toContain('Fondamenta accademiche');
    expect(text).toContain('Modellazione E/R');
    expect(text).toContain('HTML/CSS/JavaScript/PHP');
    expect(text).toContain('Developer Full-Stack');
    expect(text).toContain('Apuliadigital maker');
    expect(text).toContain('Informatica e Telecomunicazioni');
    expect(text).toContain('Introduction to Cybersecurity (2022)');
    expect(text).toContain('Cybersecurity Essentials (2023)');
    expect(text).toContain('Happy Network');
    expect(text).toContain('Cassano delle Murge (BA)');
    expect(compiled.querySelector('a[href="mailto:Giorgio.smaldino@gmail.com"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="https://www.linkedin.com/in/giorgio-smaldino-66523a298/"]')).toBeTruthy();
    expect(compiled.querySelector('[aria-label="LinkedIn"] svg')).toBeTruthy();
    expect(compiled.querySelector('[aria-label="GitHub"] svg')).toBeTruthy();
    expect(text).not.toMatch(/\+39|\b3\d{2}[\s.-]?\d{6,7}\b/);
    expect(text).not.toMatch(/\bnat[oa]\s+il\b|\bdata\s+di\s+nascita\b/i);
  });
});
