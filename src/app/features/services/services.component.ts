import { Component, Input, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';
import { StructuredDataService } from 'src/app/service/structured-data.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {

  serviceUrl = '/ServiceCarousel_api';
  serviceData: any;
  @Input() banner: any;
  hover:boolean = false;
  hoverTimeout:any;
  statValue:any;
  baseUrl = environment.baseUrl;

  constructor(
    private readonly http: HttpService,
    private readonly router: Router,
    private readonly structuredDataService: StructuredDataService // ✅ Injected
  ) { }

  ngOnInit() {
    this.onLoadProcess();
    this.addJSONLDScript(); // ✅ Add structured data
  }

  onLoadProcess() {
    this.http.get(this.serviceUrl).subscribe(response => {
      this.serviceData = response;
    });
  }

  onArrow(event: Event, path: string) {
    event.preventDefault();
    if (path) {
      this.router.navigate([path]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation path is undefined');
    }
  }

  // ✅ Add Structured Data using the shared service
  private addJSONLDScript(): void {
    const overrides = {
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/services"
      },
      headline: "Our Services | INTERCERT",
      description: "Discover INTERCERT’s comprehensive services in GRC, Audit and Assessment, Training, and Security Assessment and Testing.",
      datePublished: "2025-10-13",
      dateModified: "2025-10-13",
      url: "https://www.intercert.com/services"
    };

    const schema = this.structuredDataService.getCommonSchemaData(overrides);
    this.structuredDataService.addStructuredData(schema);
  }
}
