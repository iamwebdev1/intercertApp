import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-audit-assessment',
  templateUrl: './audit-assessment.component.html',
  styleUrls: ['./audit-assessment.component.scss']
})
export class AuditAssessmentComponent implements OnInit {
  auditUrl = '/AuditMainPage_api';
  auditData: any;

  constructor(
    private readonly titleService: Title,
    private meta: Meta,
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit() {
    this.onLoadAuditData();
  }

  onLoadAuditData() {
    this.loader.show();
    this.http.get(this.auditUrl).subscribe(response => {
      this.auditData = response;
      this.loader.hide();
      if (this.auditData) {
        this.updateMetaTags(this.auditData[0].auditmain_meta);
        this.addJsonLdSchema(); // ✅ Add JSON-LD script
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

  // ✅ Add Article Schema JSON-LD to <head>
  addJsonLdSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/services/audit-and-assessment"
      },
      "headline": "Expert Audit & Assessment Services in India - INTERCERT",
      "description": "Discover expert audit and assessment services in India with INTERCERT. Ensure compliance, improve quality, and meet global standards with our accredited solutions.",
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
