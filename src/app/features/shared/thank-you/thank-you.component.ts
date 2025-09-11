import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../../service/seo.service';
import { TrackingService } from '../../../service/tracking.service';

@Component({
  selector: 'app-thank-you',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './thank-you.component.html',
  styleUrls: ['./thank-you.component.scss']
})
export class ThankYouComponent implements OnInit {

  currentYear: number = new Date().getFullYear();

  constructor(
    private readonly seo: SeoService,
    private readonly trackingService: TrackingService
  ) {}

  ngOnInit(): void {
  
        this.seo.loadMeta('thank-you');
      

  }
}
