import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { StructuredDataService } from 'src/app/service/structured-data.service';  // <-- import service

@Component({
  selector: 'app-professional-training',
  templateUrl: './professional-training.component.html',
  styleUrls: ['./professional-training.component.scss']
})
export class ProfessionalTrainingComponent implements OnInit {  // <-- implement OnInit

  professionalUrl = '/PtrnMainPage_api';
  professionalData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly structuredDataService: StructuredDataService  // <-- inject service
  ) { }

  ngOnInit() {
    this.onLoadProfessional();
  }

  onLoadProfessional() {
    this.loader.show();
    this.http.get(this.professionalUrl).subscribe(response => {
      this.professionalData = response;
      this.loader.hide();
      if (this.professionalData) {
        this.updateMetaTags(this.professionalData[0].ptrnmain_meta);
        this.addJsonLdScript();  // <-- move here to ensure meta data ready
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
    // Prepare the overrides object with relevant data for the schema
    const overrides = {
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/services/training/professional-training"
      },
      headline: "Professional Training and Certification Programs - INTERCERT",
      description: "INTERCERT offers professional training and certification programs. Gain practical skills, enhance your knowledge, and get an internationally recognized certification.",
      datePublished: "2025-09-18",
      dateModified: "2025-09-18"
    };

    // Get the schema object from the service
    const schema = this.structuredDataService.getCommonSchemaData(overrides);

    // Add the JSON-LD script to document head via the service
    this.structuredDataService.addStructuredData(schema);
  }

}
