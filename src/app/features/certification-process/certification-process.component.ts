import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { SeoService } from '../../service/seo.service';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-certification-process',
  templateUrl: './certification-process.component.html',
  styleUrls: ['./certification-process.component.scss']
})
export class CertificationProcessComponent implements OnInit {

  constructor(
    private readonly seo: SeoService,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit(): void {
    this.seo.loadMeta('resources/certification-process');
    this.addJsonLdSchema();
  }

  private addJsonLdSchema(): void {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';

    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/resources/certification-process"
      },
      "headline": "Professional Certification and Assessment Process - INTERCERT",
      "description": "Know about INTERCERT’s certification process. Ensure compliance with global standards through impartial audits and an efficient certification process.",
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
    });

    this.renderer.appendChild(this.document.head, script);
  }
}
