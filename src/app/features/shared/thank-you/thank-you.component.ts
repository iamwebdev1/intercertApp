import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../../service/seo.service';

@Component({
  selector: 'app-thank-you',
  standalone: true,  // ✅ This makes it a standalone component
  imports: [CommonModule, RouterModule],
  templateUrl: './thank-you.component.html',
  styleUrls: ['./thank-you.component.scss']
})
export class ThankYouComponent {

  currentYear: number = new Date().getFullYear();
    constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.updateMeta('Thank You', '', 'noindex, nofollow');
  }

}
