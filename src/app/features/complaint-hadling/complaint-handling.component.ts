import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-complaint-handling',
  templateUrl: './complaint-handling.component.html',
  styleUrls: ['./complaint-handling.component.scss']
})
export class ComplaintHandlingComponent implements OnInit {

  constructor(
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit(): void {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/resources/complaint-handling-process"
      },
      "headline": "Handling Client Complaints and Feedback – INTERCERT",
      "description": "INTERCERT handles client complaints and feedback with transparency and fairness. Effective processes build trust, provide timely resolution, and drive continuous improvement.",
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
