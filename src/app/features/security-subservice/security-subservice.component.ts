import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser'; 


@Component({
  selector: 'app-security-subservice',
  templateUrl: './security-subservice.component.html',
  styleUrls: ['./security-subservice.component.scss']
})
export class SecuritySubserviceComponent {
  securitySubServiceUrl = '/StcSubPage_api';
  securityData: any;
  filterSubservice: any;
  securityId: any;

  constructor(
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly http: HttpService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly loader: LoaderService
  ) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      this.securityId = params.get('id');
      this.onLoadSecurityService(this.securityId);
    });
  }

  onLoadSecurityService(id: any) {
    this.loader.show();
    this.http.get(this.securitySubServiceUrl).subscribe(response => {
      this.securityData = response;
      this.filterSubservice = this.securityData.find((p: any) => p.url_string === id);
      this.loader.hide();
      if (this.filterSubservice) {
        this.updateMetaTags(this.filterSubservice.stc_meta);  
      }
    });
  }

  updateMetaTags(serviceData: any) {
    this.titleService.setTitle(serviceData.title);
    this.meta.addTags([
      { name: 'description', content: serviceData.description },
      { name: 'keywords', content: serviceData.keywords },
      { name: 'author', content: serviceData.author },
      { name: 'robots', content: serviceData.robots },
      { name: 'googlebot', content: serviceData.googlebot },
      { name: 'language', content: serviceData.language },
      { name: 'google-site-verification', content: serviceData.google_site_verification },
      { property: 'og:url', content: serviceData.og_url },
      { property: 'og:type', content: serviceData.og_type },
      { property: 'og:title', content: serviceData.og_title },
      { property: 'og:description', content: serviceData.og_desc },
      { property: 'og:image', content: serviceData.og_image },
      { name: 'twitter:card', content: serviceData.twitter_card },
      { name: 'twitter:domain', content: serviceData.twitter_domain },
      { name: 'twitter:url', content: serviceData.twitter_url },
      { name: 'twitter:title', content: serviceData.twitter_title },
      { name: 'twitter:description', content: serviceData.twitter_description },
      { name: 'twitter:image', content: serviceData.twitter_image }
    ]);

    this.addJsonLdSchema(serviceData);
  }

  addJsonLdSchema(serviceData: any) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';

    const jsonLD = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      "headline": serviceData.title,
      "description": serviceData.description,
      "author": {
        "@type": "Organization",
        "name": serviceData.author || "Intercert"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Intercert",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.intercert.com/assets/images/logo.png"
        }
      },
      "datePublished": serviceData.datePublished || "2025-09-18",
      "dateModified": serviceData.dateModified || "2025-09-18"
    };

    script.text = JSON.stringify(jsonLD);

    // Remove existing ld+json script if present
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);
  }
}
