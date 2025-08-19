import { Component, OnInit } from '@angular/core';
import { TrackingService } from '../../service/tracking.service';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit {
  constructor(private trackingService: TrackingService) {}

  ngOnInit(): void {
    this.trackingService.loadAdTrackingScripts();
  }
}
