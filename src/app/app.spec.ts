import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ciao, sono Giorgio.');
  });

  it('should open a case study from a project card and close it with Escape', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.card')).toHaveLength(4);
    expect(compiled.textContent).toContain('Gestionale Ricette');
    expect(compiled.querySelectorAll('.actions a')).toHaveLength(0);
    expect(compiled.querySelectorAll('.actions .ghost')).toHaveLength(4);
    expect(compiled.textContent).toContain('Approfondisci');

    compiled.querySelector<HTMLButtonElement>('.card .ghost')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeTruthy();
    expect(compiled.querySelector('#case-study-title')?.textContent).toContain('4Students');
    expect(compiled.textContent).toContain('Panoramica');
    expect(compiled.textContent).toContain('Funzionalità / Cosa ho realizzato');
    expect(compiled.querySelectorAll('.case-features li')).toHaveLength(6);
    expect(compiled.querySelector('.case-actions a')).toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();

    compiled.querySelector<HTMLButtonElement>('.card .ghost')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.case-close')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();

    compiled.querySelector<HTMLButtonElement>('.card .ghost')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLElement>('.backdrop')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should show a relative-path image gallery in the project case study', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = Array.from(compiled.querySelectorAll<HTMLElement>('.card'));
    const uniRoomCard = cards.find((card) => card.textContent?.includes('UniRoom'));
    const imagePath = uniRoomCard?.querySelector('img')?.getAttribute('src');

    expect(imagePath).toBe('projects/uniroom/uniroom-aule.png');
    expect(imagePath?.startsWith('/')).toBe(false);

    uniRoomCard?.querySelector<HTMLButtonElement>('.ghost')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.case-featured-image img')?.getAttribute('src')).toBe(imagePath);
    const uniRoomThumbnails = compiled.querySelectorAll<HTMLButtonElement>('.case-thumbnail');
    expect(uniRoomThumbnails).toHaveLength(3);
    uniRoomThumbnails[2].click();
    fixture.detectChanges();
    expect(compiled.querySelector('.case-featured-image img')?.getAttribute('src')).toBe(
      'projects/uniroom/uniroom-prenotazione2.png'
    );

    compiled.querySelector<HTMLButtonElement>('.case-close')?.click();
    fixture.detectChanges();
    const cinePulseCard = cards.find((card) => card.textContent?.includes('CinePulse'));
    cinePulseCard?.querySelector<HTMLButtonElement>('.ghost')?.click();
    fixture.detectChanges();
    const cinePulseThumbnails = compiled.querySelectorAll<HTMLButtonElement>('.case-thumbnail');
    expect(cinePulseThumbnails).toHaveLength(4);
    expect(cinePulseThumbnails[0].getAttribute('aria-pressed')).toBe('true');
    expect(
      Array.from(cinePulseThumbnails).every((thumbnail) =>
        thumbnail.querySelector('img')?.getAttribute('src')?.startsWith('projects/cinepulse/')
      )
    ).toBe(true);
  });

  it('should report when the contact email is copied', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    });

    const fixture = TestBed.createComponent(App);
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

  it('should replace a broken project image with a fallback', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const image = (fixture.nativeElement as HTMLElement).querySelector('.media img') as HTMLImageElement;
    image.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Anteprima non disponibile');
    expect(fixture.nativeElement.querySelectorAll('.media img')).toHaveLength(1);
  });

  it('should show academic foundations alongside the current stack', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Fondamenta accademiche');
    expect(compiled.textContent).toContain('Modellazione E/R');
    expect(compiled.textContent).toContain('HTML/CSS/JavaScript/PHP');
    expect(compiled.textContent).toContain('Angular');
  });

  it('should render education, certifications and PCTO experiences without grade or languages', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Corso ITS — corso developer full stack');
    expect(compiled.textContent).toContain('Apuliadigital maker · In corso');
    expect(compiled.textContent).toContain('Percorso orientato allo sviluppo software Full-Stack');
    expect(compiled.textContent).toContain('Diploma in Informatica e Telecomunicazioni');
    expect(compiled.textContent).not.toContain('70/100');
    expect(compiled.textContent).toContain('IISS Colamonico Chiarulli');
    expect(compiled.textContent).toContain('Introduction to Cybersecurity (2022)');
    expect(compiled.textContent).toContain('Cybersecurity Essentials (2023)');
    expect(compiled.textContent).not.toContain('Lingue');
    expect(compiled.textContent).not.toContain('Italiano (madrelingua)');
    expect(compiled.querySelectorAll('.timeline li')).toHaveLength(2);
    const experiences = Array.from(compiled.querySelectorAll('.timeline li'));
    expect(experiences[0].textContent).toContain('2023/2024');
    expect(experiences[0].textContent).toContain('Auriga');
    expect(experiences[0].textContent).toContain('manutenzione di codice Python');
    expect(experiences[1].textContent).toContain('2022/2023');
    expect(experiences[1].textContent).toContain('Happy Network');
    expect(experiences[1].textContent).toContain('Gioia del Colle (BA)');
    expect(compiled.textContent).toContain('Happy Network');
    expect(compiled.textContent).toContain('Cisco Packet Tracer');
    expect(compiled.textContent).toContain('Auriga');
    expect(compiled.textContent).toContain('presentazione finale del percorso');
    expect(compiled.textContent).not.toContain('Percorso in aggiornamento');
  });

  it('should show area, email and LinkedIn without phone or birth date', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(text).toContain('Cassano delle Murge (BA)');
    expect(compiled.querySelector('a[href="mailto:Giorgio.smaldino@gmail.com"]')).toBeTruthy();
    expect(
      compiled.querySelector(
        'a[href="https://www.linkedin.com/in/giorgio-smaldino-66523a298/"]'
      )
    ).toBeTruthy();
    expect(text).not.toMatch(/\+39|\b3\d{2}[\s.-]?\d{6,7}\b/);
    expect(text).not.toMatch(/\bnat[oa]\s+il\b|\bdata\s+di\s+nascita\b/i);
    expect(compiled.querySelector('a[href="cv.pdf"]')).toBeNull();
  });
});
