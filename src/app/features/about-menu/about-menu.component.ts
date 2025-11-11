import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-menu.component.html',
  styleUrls: ['./about-menu.component.scss']
})
export class AboutMenuComponent {

  constructor(private router: Router){}

  aboutItems = [
    { id: 'who-we-are', icon: 'assets/images/icons/arming_countdown.png', title: 'Who We Are' },
    { id: 'our-values', icon: 'assets/images/icons/arming_countdown.png', title: 'Our Values' },
    { id: 'accreditation-list', icon: 'assets/images/icons/arming_countdown.png', title: 'Accreditation List' },
    { id: 'mission', icon: 'assets/images/icons/arming_countdown.png', title: 'Mission' },
    { id: 'why-us', icon: 'assets/images/icons/arming_countdown.png', title: 'Why Us' },
    { id: 'we-are-gloabl', icon: 'assets/images/icons/arming_countdown.png', title: 'We Are Global' },
    { id: 'accrediations', icon: 'assets/images/icons/arming_countdown.png', title: 'Accrediations' },
    { id: 'impartiality-policy', icon: 'assets/images/icons/arming_countdown.png', title: 'Quality Policy' },
  ];

  navigateToSection(sectionId: string) {
    this.router.navigate(['/about'], { fragment: sectionId });
  }

}
