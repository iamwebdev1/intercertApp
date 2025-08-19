import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-company-stats',
  templateUrl: './company-stats.component.html',
  styleUrls: ['./company-stats.component.scss']
})
export class CompanyStatsComponent implements OnInit {

  clientsCount = 0;
  assessorsCount = 0;
  countriesCount = 0;
  yearsCount = 0;

  ngOnInit(): void {
    this.animateCounter('clientsCount', 7000, 1000);   // animate to 500 in 2s
    this.animateCounter('assessorsCount', 150, 1000); // animate to 120 in 2s
    this.animateCounter('countriesCount', 28, 1000);  // animate to 30 in 2s
    this.animateCounter('yearsCount', 15, 1000);      // animate to 15 in 2s
  }

  private animateCounter(property: 'clientsCount' | 'assessorsCount' | 'countriesCount' | 'yearsCount', target: number, duration: number) {
    let start = 0;
    const step = target / (duration / 20);

    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        (this as any)[property] = target;
        clearInterval(interval);
      } else {
        (this as any)[property] = Math.floor(start);
      }
    }, 20);
  }
}
