import { Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { StructuredDataService } from 'src/app/service/structured-data.service'; // <-- Import service

@Component({
  selector: 'app-audit-subservice',
  templateUrl: './audit-subservice.component.html',
  styleUrls: ['./audit-subservice.component.scss']
})
export class AuditSubserviceComponent implements OnInit {
  AuditSubServiceUrl = '/AuditSubPage_api';
  AuditSubServiceData: any;
  filterAuditSubservice: any;
  subId: any;

  constructor(
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly http: HttpService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly loader: LoaderService,
    private readonly structuredDataService: StructuredDataService // <-- Inject service
  ) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      this.subId = params.get('id');
      this.onLoadGrcSubService(this.subId);
    });
  }

  onLoadGrcSubService(id: any) {
    this.loader.show();
    this.http.get(this.AuditSubServiceUrl).subscribe(response => {
      this.AuditSubServiceData = response;
      this.filterAuditSubservice = this.AuditSubServiceData.find((p: any) => p.url_string === id);
      this.loader.hide();

      if (this.filterAuditSubservice) {
        const metaData = this.filterAuditSubservice.audit_meta;
        this.updateMetaTags(metaData);
        this.addJsonLdSchema(metaData); // ✅ Now using centralized StructuredDataService
      }
    });
  }

  updateMetaTags(serviceData: any) {
    this.titleService.setTitle(serviceData.title);
    this.meta.addTags([
      { name: 'description', content: serviceData.description },
      { name: 'keywords', content: serviceData.keywords },
      { name: 'author', content: serviceData.author },
      { name: 'robots', content: serviceData.robots },
      { name: 'googlebot', content: serviceData.googlebot },
      { name: 'language', content: serviceData.language },
      { name: 'google-site-verification', content: serviceData.google_site_verification },
      { property: 'og:url', content: serviceData.og_url },
      { property: 'og:type', content: serviceData.og_type },
      { property: 'og:title', content: serviceData.og_title },
      { property: 'og:description', content: serviceData.og_desc },
      { property: 'og:image', content: serviceData.og_image },
      { name: 'twitter:card', content: serviceData.twitter_card },
      { name: 'twitter:domain', content: serviceData.twitter_domain },
      { name: 'twitter:url', content: serviceData.twitter_url },
      { name: 'twitter:title', content: serviceData.twitter_title },
      { name: 'twitter:description', content: serviceData.twitter_description },
      { name: 'twitter:image', content: serviceData.twitter_image }
    ]);
  }

  addJsonLdSchema(metaData: any) {
    const overrides = {
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      headline: metaData.title,
      description: metaData.description,
      datePublished: "2025-09-18",
      dateModified: "2025-09-18"
    };

    const schema = this.structuredDataService.getCommonSchemaData(overrides);
    this.structuredDataService.addStructuredData(schema);
  }
}
