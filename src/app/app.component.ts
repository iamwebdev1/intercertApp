import { Component, HostListener } from '@angular/core';
import { LoaderService } from './service/loader.service';
import { Router,NavigationEnd } from '@angular/router';
import { SidenavService } from './service/sidenav.service';
import { filter } from 'rxjs/operators';
import { CanonicalService } from './service/canonical.service';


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
  isHideCallToAction = false;
  isHideFooter = false;


  constructor(private loaderService: LoaderService, private router: Router, public sidenavService: SidenavService,private canonicalService: CanonicalService) {
   this.router.events
  .pipe(filter(event => event instanceof NavigationEnd))
  .subscribe((event: any) => {
    const url = event.urlAfterRedirects;
    
    const fullUrl = 'https://www.intercert.com' + url;
    this.canonicalService.setCanonicalURL(fullUrl);

    if (url.includes('thank-you')) {
      this.isHideCallToAction = true;
      this.isHideFooter = true;
    } else if (url.includes('contactus')) {
      this.isHideCallToAction = true;
      this.isHideFooter = false;
    } else {
      this.isHideCallToAction = false;
      this.isHideFooter = false;
    }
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
