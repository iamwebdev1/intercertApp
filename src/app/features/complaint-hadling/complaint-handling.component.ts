import { Component, OnInit } from '@angular/core';
import { StructuredDataService } from '../../service/structured-data.service';
import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-complaint-handling',
  templateUrl: './complaint-handling.component.html',
  styleUrls: ['./complaint-handling.component.scss']
})
export class ComplaintHandlingComponent implements OnInit {

  constructor(
    private readonly structuredDataService: StructuredDataService,
    private readonly seo: SeoService // ✅ Inject SeoService here
  ) {}

  ngOnInit(): void {
    // ✅ Load structured data
    this.structuredDataService.addStructuredData(
      this.structuredDataService.getCommonSchemaData({
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.intercert.com/resources/complaint-handling-process"
        },
        headline: "Handling Client Complaints and Feedback – INTERCERT",
        description: "INTERCERT handles client complaints and feedback with transparency and fairness. Effective processes build trust, provide timely resolution, and drive continuous improvement."
      })
    );

    // ✅ Load meta tags
    this.seo.loadMeta('resources/complaint-handling-process');
  }
}
