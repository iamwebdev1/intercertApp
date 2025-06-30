import { Component, HostListener } from '@angular/core';
import { LoaderService } from './service/loader.service';
import { Router,NavigationEnd } from '@angular/router';
import { SidenavService } from './service/sidenav.service';
import { filter } from 'rxjs/operators';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  private minDisplayTime = 3000;
  private hideTimeout: any;
  isShowScrollButton = false;
  topPosToStartShowing = 100;
  isThankYouPage = false;

  constructor(private loaderService: LoaderService, private router: Router, public sidenavService: SidenavService) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.isThankYouPage = event.urlAfterRedirects.includes('thank-you');
      });
  }

  ngOnInit() {
    this.loaderService.show();
    setTimeout(() => {
      this.loaderService.hide();
    }, this.minDisplayTime);
  
  }


  @HostListener('window:scroll')
  checkScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isShowScrollButton = scrollPosition >= this.topPosToStartShowing;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
