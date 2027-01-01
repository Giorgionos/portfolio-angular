import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';

describe('ProjectDetail', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('renders a project story and relative-path image gallery for its slug', async () => {
    const harness = await RouterTestingHarness.create('/projects/uniroom');
    const element = harness.routeNativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('UniRoom');
    expect(element.textContent).toContain('La concorrenza non è un dettaglio');
    expect(element.textContent).toContain('restituisce HTTP 503');
    expect(element.querySelectorAll('.chapter-body').length).toBeGreaterThan(0);
    expect(element.querySelector('.chapter-takeaway')).toBeNull();
    expect(element.querySelector('.chapter-index')).toBeNull();
    expect(element.querySelector('.case-section-label')?.textContent).not.toMatch(/\b0[12]\b/);
    expect(element.querySelector('.chapters ul, .chapters ol')).toBeNull();
    expect(element.textContent).toContain('Backend developer · Team Agile/Scrum');
    expect(element.textContent).toContain('Progetto di team');
    expect(element.querySelector('app-project-visual .visual-shell')?.getAttribute('aria-label')).toContain('UniRoom');
    expect(element.querySelectorAll('.thumbnail')).toHaveLength(3);
    expect(element.querySelector('.featured-image img')?.getAttribute('src')).toBe(
      'projects/uniroom/uniroom-aule.png'
    );
    expect(element.querySelector('.featured-image img')?.getAttribute('alt')).toBe(
      'Il catalogo delle aule disponibili'
    );
    expect(element.querySelector('.featured-image img')?.getAttribute('src')?.startsWith('/')).toBe(false);
    element.querySelector<HTMLImageElement>('.featured-image img')?.dispatchEvent(new Event('error'));
    harness.detectChanges();
    expect(element.querySelector('.image-fallback')?.textContent).toContain(
      'Screenshot non ancora acquisiti — anteprima concettuale'
    );
    expect(element.querySelector('.technical-notes')?.hasAttribute('open')).toBe(false);
    expect(element.querySelector('.technical-notes summary')?.textContent).toContain('Stack e nota tecnica');
  });

  it('presents StockFlow as an in-progress frontend and backend project without inventing stack details', async () => {
    const harness = await RouterTestingHarness.create('/projects/stockflow');
    const element = harness.routeNativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('StockFlow');
    expect(element.querySelector('.case-kicker')?.textContent).toContain('Frontend · Backend');
    expect(element.textContent).toContain('Frontend developer');
    expect(element.textContent).toContain('In lavorazione');
    expect(element.textContent).toContain('React');
    expect(element.textContent).toContain('Vite');
    expect(element.textContent).toContain('parte backend');
    expect(element.textContent).toContain('stack e struttura non sono descritti');
    expect(element.textContent).toContain('Codice');
    expect(document.title).toContain('StockFlow');
    expect(element.querySelector('.technical-notes ul')).toBeNull();
  });

  it('shows a useful fallback when the requested project slug is unknown', async () => {
    const harness = await RouterTestingHarness.create('/projects/not-a-project');
    const element = harness.routeNativeElement as HTMLElement;

    expect(element.textContent).toContain('Progetto non trovato');
    expect(element.querySelector('.not-found a')).toBeTruthy();
  });

  it('resets the gallery when Angular reuses the route for another project', async () => {
    const harness = await RouterTestingHarness.create('/projects/cinepulse');
    const element = harness.routeNativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('[aria-label="Mostra: La watchlist personale"]')?.click();
    harness.detectChanges();

    await harness.navigateByUrl('/projects/uniroom');
    harness.detectChanges();

    expect((harness.routeNativeElement as HTMLElement).querySelector('.featured-image img')?.getAttribute('src'))
      .toBe('projects/uniroom/uniroom-aule.png');
  });
});
