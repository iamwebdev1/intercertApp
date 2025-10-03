import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { StructuredDataService } from 'src/app/service/structured-data.service';

@Component({
  selector: 'app-suspended-clients',
  templateUrl: './suspended-clients.component.html',
  styleUrls: ['./suspended-clients.component.scss']
})
export class SuspendedClientsComponent implements OnInit {
  suspendClients = '/SuspendedClients_api';
  suspendedMobileClients = '/SuspendedClientsPage_api';
  client: any;
  mobileData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.loadSuspendedClients();
    this.addStructuredData();
  }

  loadSuspendedClients(): void {
    this.loader.show();
    
    this.http.get(this.suspendClients).subscribe((response: any) => {
      this.client = response;
      this.loader.hide();
    });

    this.http.get(this.suspendedMobileClients).subscribe((response: any) => {
      this.mobileData = response;
      this.loader.hide();
    });
  }

  private addStructuredData(): void {
    const jsonLd = this.structuredDataService.getCommonSchemaData({
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      headline: "Suspended Clients and Status Updates – INTERCERT",
      description: "Check INTERCERT suspended clients list to know certification status, suspension reasons, and compliance transparency.",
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
