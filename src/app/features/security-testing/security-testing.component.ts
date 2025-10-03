import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { StructuredDataService } from 'src/app/service/structured-data.service';  // <-- import service

@Component({
  selector: 'app-security-testing',
  templateUrl: './security-testing.component.html',
  styleUrls: ['./security-testing.component.scss']
})
export class SecurityTestingComponent implements OnInit {

  securityUrl = '/StcMainPage_api';
  securityData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly structuredDataService: StructuredDataService  // <-- inject service
  ) { }

  ngOnInit() {
    this.onLoadSecurity();
  }

  onLoadSecurity() {
    this.loader.show();
    this.http.get(this.securityUrl).subscribe(response => {
      this.securityData = response;
      this.loader.hide();
      if (this.securityData) {
        this.updateMetaTags(this.securityData[0].stcmain_meta);
        this.addJsonLdScript();  // <-- add JSON-LD script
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

  addJsonLdScript() {
    const overrides = {
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/services/security-testing-compliance"
      },
      headline: "Security Assessment & Testing Services in India | INTERCERT",
      description: "Protect your organization with INTERCERT’s expert security assessment and testing services in India. Identify vulnerabilities, ensure compliance, and strengthen cyber defense.",
      datePublished: "2025-09-18",
      dateModified: "2025-09-18"
    };

    const schema = this.structuredDataService.getCommonSchemaData(overrides);
    this.structuredDataService.addStructuredData(schema);
  }

}
