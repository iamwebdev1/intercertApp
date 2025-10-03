import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../service/seo.service';
import { StructuredDataService } from '../../service/structured-data.service';

@Component({
  selector: 'app-cerification-verification',
  templateUrl: './cerification-verification.component.html',
  styleUrls: ['./cerification-verification.component.scss']
})
export class CerificationVerificationComponent implements OnInit {

  constructor(
    private readonly seo: SeoService,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.seo.loadMeta('resources/certification-verification');

    this.structuredDataService.addStructuredData(
      this.structuredDataService.getCommonSchemaData({
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.intercert.com/resources/certification-verification"
        },
        headline: "Certificate Verification - INTERCERT",
        description: "Verify and validate your INTERCERT certificate easily. Confirm its authenticity, credibility, and compliance with our authentic verification process."
      })
    );
  }
}