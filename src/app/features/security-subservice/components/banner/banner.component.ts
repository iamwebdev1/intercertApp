import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { environment } from 'src/environment/environment';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BannerComponent implements OnInit {
  @Input() banner: any;
  @Input() about: any;

  baseUrl = environment.baseUrl;
  isVAPTPage: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Check on init
    this.updateBasedOnUrl(this.router.url);

    // Also update when navigation ends
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateBasedOnUrl(event.urlAfterRedirects || event.url);
      });
  }

  private updateBasedOnUrl(url: string): void {
    const lastSegment = url.split('/').filter(Boolean).pop(); // removes any empty parts
    this.isVAPTPage = lastSegment === 'vulnerability-assessment-and-penetration-testing';
  }
}
