import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { SeoService } from '../../service/seo.service';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-certification-guideline',
  templateUrl: './certification-guideline.component.html',
  styleUrls: ['./certification-guideline.component.scss']
})
export class CertificationGuidelineComponent implements OnInit {
  certificationGuidelineUrl = '/CmgSubPage_api';
  certificationData: any;
  data: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly seo: SeoService,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit() {
    this.seo.loadMeta('resources/certification-guideline');
    this.loader.show();

    this.http.get(this.certificationGuidelineUrl).subscribe(response => {
      this.data = response;
      this.certificationData = this.data[0];
      this.loader.hide();
    });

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
        "@id": "https://www.intercert.com/resources/certification-guideline"
      },
      "headline": "Certification Marks Compliance and Guidelines – INTERCERT",
      "description": "Understand INTERCERT’s certification marks compliance and guidelines. Ensure correct usage, maintain credibility, and strengthen global recognition.",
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
