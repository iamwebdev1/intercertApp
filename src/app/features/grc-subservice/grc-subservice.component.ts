import { Component, Inject , Renderer2} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-grc-subservice',
  templateUrl: './grc-subservice.component.html',
  styleUrls: ['./grc-subservice.component.scss']
})
export class GrcSubserviceComponent {
  grcSubServiceUrl = '/GrcSubPage_api';
  grcSubServiceData: any;
  filterSubservice: any;
  grcId: any;

  constructor(
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly http: HttpService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly loader: LoaderService,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      this.grcId = params.get('id');
      this.onLoadGrcSubService(this.grcId);
    });
  }

  onLoadGrcSubService(id: any) {
    this.loader.show();
    this.http.get(this.grcSubServiceUrl).subscribe(response => {
      this.grcSubServiceData = response;
      this.filterSubservice = this.grcSubServiceData.find((p: any) => p.url_string === id);
      if (this.filterSubservice) {
        this.updateMetaTags(this.filterSubservice.grc_meta);
      }
      this.loader.hide();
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

    this.insertJsonLdSchema(serviceData);
  }

  insertJsonLdSchema(serviceData: any) {
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": serviceData.og_url || this.document.URL
      },
      "headline": serviceData.title,
      "description": serviceData.description,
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

    // Remove existing script if present
    const existingScript = this.document.head.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      this.renderer.removeChild(this.document.head, existingScript);
    }

    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    this.renderer.appendChild(this.document.head, script);
  }
}
