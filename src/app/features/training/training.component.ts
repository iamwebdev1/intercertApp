import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { StructuredDataService } from 'src/app/service/structured-data.service';

@Component({
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.scss']
})
export class TrainingComponent implements OnInit {
  mainTrainingData: any;
  mainTrainingUrl = '/TrnMainPage_api';

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.loadTrainingData();
  }

  loadTrainingData(): void {
    this.loader.show();
    this.http.get(this.mainTrainingUrl).subscribe((response: any) => {
      this.mainTrainingData = response;
      this.loader.hide();

      if (this.mainTrainingData && this.mainTrainingData.length > 0) {
        const metaData = this.mainTrainingData[0].trnmain_meta;
        this.updateMetaTags(metaData);
        this.addStructuredData(metaData);
      }
    });
  }

  updateMetaTags(serviceData: any): void {
    this.titleService.setTitle(serviceData.title);

    const tags = [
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
    ];

    tags.forEach(tag => {
      if (tag.name) this.meta.updateTag({ name: tag.name, content: tag.content });
      if (tag.property) this.meta.updateTag({ property: tag.property, content: tag.content });
    });
  }

  addStructuredData(serviceData: any): void {
    const jsonLd = this.structuredDataService.getCommonSchemaData({
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      headline: serviceData.title || "Management System Certification & Professional Training in India",
      description: serviceData.description || "INTERCERT offers accredited management system certification and professional training services across India. Enhance compliance, improve performance, and build global credibility.",
      author: {
        "@type": "Organization",
        "name": serviceData.author || "Intercert"
      },
      datePublished: "2025-09-18",
      dateModified: "2025-09-18"
    });

    this.structuredDataService.addStructuredData(jsonLd);
  }
}
