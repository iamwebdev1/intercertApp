import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { StructuredDataService } from 'src/app/service/structured-data.service'; // ✅ Import service

@Component({
  selector: 'app-management-system-training',
  templateUrl: './management-system-training.component.html',
  styleUrls: ['./management-system-training.component.scss']
})
export class ManagementSystemTrainingComponent implements OnInit {
  managementUrl = '/MstMainPage_api';
  managementData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly router: Router,
    private readonly location: Location,
    private readonly structuredDataService: StructuredDataService // ✅ Inject service
  ) {}

  ngOnInit() {
    this.onLoadManagement();
  }

  onLoadManagement() {
    this.loader.show();
    this.http.get(this.managementUrl).subscribe(response => {
      this.managementData = response;
      this.loader.hide();

      if (this.managementData) {
        const metaData = this.managementData[0].mstmain_meta;
        this.updateMetaTags(metaData);
        this.addJsonLdSchema(metaData); // ✅ Generate and inject structured data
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

  addJsonLdSchema(serviceData: any) {
    const overrides = {
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": serviceData.og_url || globalThis.location.href
      },
      headline: serviceData.title,
      description: serviceData.description,
      datePublished: "2025-09-18",
      dateModified: "2025-09-18"
    };

    const schema = this.structuredDataService.getCommonSchemaData(overrides);
    this.structuredDataService.addStructuredData(schema);
  }
}
