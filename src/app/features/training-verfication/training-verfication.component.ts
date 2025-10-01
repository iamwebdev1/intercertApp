import { Component, OnInit, Renderer2 } from '@angular/core';
import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-training-verfication',
  templateUrl: './training-verfication.component.html',
  styleUrls: ['./training-verfication.component.scss']
})
export class TrainingVerficationComponent implements OnInit {
  constructor(private seo: SeoService, private renderer: Renderer2) {}

  ngOnInit() {
    this.seo.loadMeta('resources/training-verification');
    this.addJsonLdScript();
  }

  addJsonLdScript() {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = `
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/resources/training-verification"
      },
      "headline": "Training Certificate Verification - INTERCERT",
      "description": "Verify and validate your INTERCERT training certificate online. Confirm authenticity and credibility with our authentic verification process.",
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
    }
    `;
    this.renderer.appendChild(document.head, script);
  }
}
