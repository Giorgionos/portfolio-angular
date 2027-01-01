import { Component, computed, input } from '@angular/core';
import { ProjectVisual } from '../models/project.model';

const VISUAL_LABELS: Record<ProjectVisual, string> = {
  'study-api': 'Schema concettuale del flusso di autenticazione e dei dati personali di 4Students',
  'room-booking': 'Schema concettuale del flusso tra utente, API e prenotazione UniRoom',
  'stockflow-inventory': 'Schema concettuale del frontend StockFlow per catalogo, magazzini, movimenti e fornitori'
};

@Component({
  selector: 'app-project-visual',
  standalone: true,
  template: `
    <div class="visual-shell" role="img" [attr.aria-label]="description()">
      <div class="visual-topline"><span>SCHEMA CONCETTUALE</span><span>／ {{ projectName() }}</span></div>
      @switch (visual()) {
        @case ('study-api') {
          <div class="visual-flow">
            <div class="visual-node"><small>IDENTITÀ</small><strong>Utente</strong><span>login</span></div>
            <span class="visual-arrow" aria-hidden="true">→</span>
            <div class="visual-node visual-accent"><small>ACCESSO</small><strong>JWT</strong><span>claim utente</span></div>
            <span class="visual-arrow" aria-hidden="true">→</span>
            <div class="visual-node"><small>RISORSE</small><strong>API</strong><span>dati isolati</span></div>
          </div>
        }
        @case ('room-booking') {
          <div class="visual-flow">
            <div class="visual-node"><small>RICERCA</small><strong>Aule</strong><span>filtri attrezzature</span></div>
            <span class="visual-arrow" aria-hidden="true">→</span>
            <div class="visual-node visual-accent"><small>VERIFICA</small><strong>API</strong><span>disponibilità</span></div>
            <span class="visual-arrow" aria-hidden="true">→</span>
            <div class="visual-node"><small>AZIONE</small><strong>Prenotazione</strong><span>esito esplicito</span></div>
          </div>
        }
        @case ('stockflow-inventory') {
          <div class="visual-inventory">
            <div class="inventory-sidebar">
              <span class="inventory-brand">stockflow<span>.</span></span>
              <span class="inventory-tab active">Catalogo</span>
              <span class="inventory-tab">Magazzini</span>
              <span class="inventory-tab">Movimenti</span>
              <span class="inventory-tab">Fornitori</span>
            </div>
            <div class="inventory-main">
              <span class="inventory-overline">GESTIONE INVENTARIO</span>
              <strong>Una vista, quattro attività.</strong>
              <div class="inventory-track"><i></i><i></i><i></i><i></i></div>
              <div class="inventory-legend"><span>Prodotti</span><b>→</b><span>Movimenti</span><b>→</b><span>Giacenze</span></div>
            </div>
          </div>
        }
      }
      <p>Una mappa del flusso, non una schermata applicativa.</p>
    </div>
  `,
  styleUrl: './project-visual.scss'
})
export class ProjectVisualComponent {
  readonly visual = input.required<ProjectVisual>();
  readonly projectName = input.required<string>();
  readonly description = computed(() => VISUAL_LABELS[this.visual()]);
}
