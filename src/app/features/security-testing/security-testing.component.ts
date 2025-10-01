import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-security-testing',
  templateUrl: './security-testing.component.html',
  styleUrls: ['./security-testing.component.scss']
})
export class SecurityTestingComponent implements OnInit {
  securityUrl = '/StcMainPage_api';
  securityData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit() {
    this.onLoadSecurity();
  }

  onLoadSecurity() {
    this.loader.show();
    this.http.get(this.securityUrl).subscribe(response => {
      this.securityData = response;
      this.loader.hide();
      if (this.securityData) {
        this.updateMetaTags(this.securityData[0].stcmain_meta);
        this.addJsonLdSchema(); // ✅ Inject JSON-LD Schema here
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
  }

  // ✅ Inject Article Schema (JSON-LD) dynamically
  addJsonLdSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      "headline": "Security Assessment & Testing Services in India | INTERCERT",
      "description": "Protect your organization with INTERCERT’s expert security assessment and testing services in India. Identify vulnerabilities, ensure compliance, and strengthen cyber defense.",
      "author": {
        "@type": "Organization",
        "name": "Intercert"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Intercert",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.intercert.com/assets/images/logo.png"
        }
      },
      "datePublished": "2025-09-18",
      "dateModified": "2025-09-18"
    };

    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    this.renderer.appendChild(this.document.head, script);
  }
}
