import { Component, HostListener } from '@angular/core';
import { LoaderService } from './service/loader.service';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { SidenavService } from './service/sidenav.service';
import { filter } from 'rxjs/operators';
import { CanonicalService } from './service/canonical.service';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component'; // adjust path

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

constructor(
  private loaderService: LoaderService,
  private router: Router,
  public sidenavService: SidenavService,
  private canonicalService: CanonicalService
) {
this.router.events
  .pipe(filter(event => event instanceof NavigationEnd))
  .subscribe(() => {
    const currentRoute = this.getCurrentRoute(this.router.routerState.root);
    const component = currentRoute.component;
    const fullUrl = 'https://www.intercert.com' + this.router.url;
    this.canonicalService.setCanonicalURL(fullUrl);
      if (
      component === PageNotFoundComponent ||
      this.router.url.includes('contactus') ||
      this.router.url.includes('lp/iso-cert')
    ) {
      this.isHideCallToAction = true;
      this.isHideFooter = false;
    } else if (this.router.url.includes('thank-you') || this.router.url.includes('lp/iso14064')) {
      this.isHideCallToAction = true;
      this.isHideFooter = true;

      // --- Inject GTM-W3DWHP2Q only on thank-you page ---
      const existing = document.getElementById('gtm-thankyou');
      if (!existing) {
        // Script
        const gtmScript = document.createElement('script');
        gtmScript.id = 'gtm-thankyou';
        gtmScript.innerHTML = `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-W3DWHP2Q');
        `;
        document.head.appendChild(gtmScript);

        // Noscript iframe
        const noscript = document.createElement('noscript');
        noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W3DWHP2Q"
          height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
        document.body.appendChild(noscript);
      }
    } else {
      this.isHideCallToAction = false;
      this.isHideFooter = false;
    }
  });
}

getCurrentRoute(route: ActivatedRoute): any {
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route.snapshot.routeConfig;
}

  ngOnInit() {
    this.loaderService.show();
    setTimeout(() => {
      this.loaderService.hide();
    }, this.minDisplayTime);
  }

  @HostListener('window:scroll')
  checkScroll() {
    const scrollPosition =
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    this.isShowScrollButton = scrollPosition >= this.topPosToStartShowing;
  }

ngAfterViewInit() {
  if (!document.getElementById('pagesense-popup')) {
    const script = document.createElement('script');
    script.id = 'pagesense-popup';
    script.src = 'https://cdn-in.pagesense.io/js/portal7654/d27bc3a6a8e548c39b0db727b6d0cd22.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }
}


  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
