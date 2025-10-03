import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { SeoService } from '../../service/seo.service';
import { StructuredDataService } from '../../service/structured-data.service';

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
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.seo.loadMeta('resources/certification-guideline');
    this.loader.show();

    this.http.get(this.certificationGuidelineUrl).subscribe(response => {
      this.data = response;
      this.certificationData = this.data[0];
      this.loader.hide();
    });

    this.structuredDataService.addStructuredData(
      this.structuredDataService.getCommonSchemaData({
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.intercert.com/resources/certification-guideline"
        },
        headline: "Certification Marks Compliance and Guidelines – INTERCERT",
        description: "Understand INTERCERT’s certification marks compliance and guidelines. Ensure correct usage, maintain credibility, and strengthen global recognition."
      })
    );
  }
}
