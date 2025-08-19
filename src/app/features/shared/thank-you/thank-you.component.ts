import { Component, OnInit, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../../service/seo.service';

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
    private readonly renderer: Renderer2
  ) {}

  ngOnInit(): void {
    // Update SEO meta tags
    this.seo.updateMeta('Thank You', '', 'noindex, nofollow');

    // Inject GTM + Meta Pixel
    this.addGoogleTagManager();
    this.addMetaPixel();
  }

  private addGoogleTagManager() {
    const gtmScript = this.renderer.createElement('script');
    gtmScript.text = `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-W3DWHP2Q');
    `;
    this.renderer.appendChild(document.head, gtmScript);

    const gtmNoScript = this.renderer.createElement('noscript');
    gtmNoScript.innerHTML = `
      <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W3DWHP2Q"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>
    `;
    this.renderer.appendChild(document.body, gtmNoScript);
  }

  private addMetaPixel() {
    const fbScript = this.renderer.createElement('script');
    fbScript.text = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '1927681384694458');
      fbq('track', 'PageView');
    `;
    this.renderer.appendChild(document.head, fbScript);

    const fbNoScript = this.renderer.createElement('noscript');
    fbNoScript.innerHTML = `
      <img height="1" width="1" style="display:none"
      src="https://www.facebook.com/tr?id=1927681384694458&ev=PageView&noscript=1"/>
    `;
    this.renderer.appendChild(document.body, fbNoScript);
  }
}
