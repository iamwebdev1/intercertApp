import { Component, Inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-audit-subservice',
  templateUrl: './audit-subservice.component.html',
  styleUrls: ['./audit-subservice.component.scss']
})
export class AuditSubserviceComponent {
  AuditSubServiceUrl = '/AuditSubPage_api';
  AuditSubServiceData: any;
  filterAuditSubservice: any;
  subId: any;

  constructor(
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly http: HttpService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly loader: LoaderService,
    @Inject(DOCUMENT) private readonly document: Document
  ) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      this.subId = params.get('id');
      this.onLoadGrcSubService(this.subId);
    });
  }

  onLoadGrcSubService(id: any) {
    this.loader.show();
    this.http.get(this.AuditSubServiceUrl).subscribe(response => {
      this.AuditSubServiceData = response;
      this.filterAuditSubservice = this.AuditSubServiceData.find((p: any) => p.url_string === id);
      this.loader.hide();

      if (this.filterAuditSubservice) {
        this.updateMetaTags(this.filterAuditSubservice.audit_meta);
        this.insertJsonLdSchema(this.filterAuditSubservice.audit_meta);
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

  insertJsonLdSchema(metaData: any) {
    // Remove existing JSON-LD schema if it exists
    const existing = this.document.querySelector('script[type="application/ld+json"]#article-schema');
    if (existing) {
      existing.remove();
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": metaData.og_url || "https://www.intercert.com" // fallback
      },
      "headline": metaData.title,
      "description": metaData.description,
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

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'article-schema';
    script.text = JSON.stringify(schema);
    this.document.head.appendChild(script);
  }
}
