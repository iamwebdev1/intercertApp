import { Component, OnInit } from '@angular/core';
import { SeoService } from '../../service/seo.service';
import { StructuredDataService } from '../../service/structured-data.service';

@Component({
  selector: 'app-certification-process',
  templateUrl: './certification-process.component.html',
  styleUrls: ['./certification-process.component.scss']
})
export class CertificationProcessComponent implements OnInit {

  constructor(
    private readonly seo: SeoService,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.seo.loadMeta('resources/certification-process');

    this.structuredDataService.addStructuredData(
      this.structuredDataService.getCommonSchemaData({
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.intercert.com/resources/certification-process"
        },
        headline: "Professional Certification and Assessment Process - INTERCERT",
        description: "Know about INTERCERT’s certification process. Ensure compliance with global standards through impartial audits and an efficient certification process."
      })
    );
  }
}
