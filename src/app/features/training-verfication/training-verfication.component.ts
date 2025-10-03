import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../service/seo.service';
import { StructuredDataService } from '../../service/structured-data.service';

@Component({
  selector: 'app-training-verfication',
  templateUrl: './training-verfication.component.html',
  styleUrls: ['./training-verfication.component.scss']
})
export class TrainingVerficationComponent implements OnInit {
  constructor(
    private readonly seo: SeoService,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    // Load SEO meta data
    this.seo.loadMeta('resources/training-verification');

    // Add JSON-LD structured data
    this.addStructuredData();
  }

  private addStructuredData(): void {
    const jsonLd = this.structuredDataService.getCommonSchemaData({
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      headline: "Training Certificate Verification - INTERCERT",
      description: "Verify and validate your INTERCERT training certificate online. Confirm authenticity and credibility with our authentic verification process.",
      author: {
        "@type": "Organization",
        "name": "Intercert"
      },
      datePublished: "2025-09-18",
      dateModified: "2025-09-18"
    });

    this.structuredDataService.addStructuredData(jsonLd);
  }
}
