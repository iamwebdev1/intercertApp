import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { SeoService } from '../../service/seo.service';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-cerification-verification',
  templateUrl: './cerification-verification.component.html',
  styleUrls: ['./cerification-verification.component.scss']
})
export class CerificationVerificationComponent implements OnInit {

  constructor(
    private readonly seo: SeoService,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit() {
    this.seo.loadMeta('resources/certification-verification');
    this.addJsonLdScript();
  }

  private addJsonLdScript() {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/resources/certification-verification"
      },
      "headline": "Certificate Verification - INTERCERT",
      "description": "Verify and validate your INTERCERT certificate easily. Confirm its authenticity, credibility, and compliance with our authentic verification process.",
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

    script.text = JSON.stringify(jsonLd);
    this.renderer.appendChild(this.document.head, script);
  }
}
