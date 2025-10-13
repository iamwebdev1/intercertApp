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
  isVAPTPage = false;

  constructor(private readonly router: Router) {}

  ngOnInit(): void {
    // Initial check
    this.updateBasedOnUrl(this.router.url);

    // Subscribe to route changes
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateBasedOnUrl(event.urlAfterRedirects || event.url);
      });
  }

  private updateBasedOnUrl(url: string): void {
    const segments = url.split('/');
    const lastSegment = this.getLastNonEmptySegment(segments);
    this.isVAPTPage = lastSegment === 'vulnerability-assessment-and-penetration-testing';
  }

  private getLastNonEmptySegment(segments: string[]): string | undefined {
    for (let i = segments.length - 1; i >= 0; i--) {
      const segment = segments[i].trim();
      if (segment) {
        return segment;
      }
    }
    return undefined;
  }
}
