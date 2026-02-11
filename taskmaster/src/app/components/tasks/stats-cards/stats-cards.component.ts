import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-cards',
  templateUrl: './stats-cards.component.html',
  styleUrls: ['./stats-cards.component.scss']
})
export class StatsCardsComponent {
  @Input() total = 0;
  @Input() enCours = 0;
  @Input() termines = 0;

  get completionRate(): number {
    return this.total > 0 ? Math.round((this.termines / this.total) * 100) : 0;
  }

  get cards() {
    return [
      {
        title: 'Total des tâches',
        value: this.total,
        icon: 'fa-list-check',
        color: 'indigo'
      },
      {
        title: 'En cours',
        value: this.enCours,
        icon: 'fa-clock',
        color: 'amber'
      },
      {
        title: 'Terminées',
        value: this.termines,
        icon: 'fa-check-circle',
        color: 'emerald'
      },
      {
        title: 'Taux de complétion',
        value: `${this.completionRate}%`,
        icon: 'fa-chart-line',
        color: 'violet',
        showProgress: true,
        progress: this.completionRate
      }
    ];
  }
}
