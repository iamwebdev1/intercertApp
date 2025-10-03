import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';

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
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit() {
    this.onLoadTrainigData();
  }

  onLoadTrainigData() {
    this.loader.show();
    this.http.get(this.mainTrainingUrl).subscribe(response => {
      this.mainTrainingData = response;
      this.loader.hide();
      if (this.mainTrainingData) {
        this.updateMetaTags(this.mainTrainingData[0].trnmain_meta);
        this.addJsonLdSchema(); // ✅ Add JSON-LD Schema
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

  // ✅ Add JSON-LD Article Schema to <head>
  addJsonLdSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      "headline": "Management System Certification & Professional Training in India",
      "description": "INTERCERT offers accredited management system certification and professional training services across India. Enhance compliance, improve performance, and build global credibility.",
      "author": {
        "@type": "Organization",
        "name": "Intercert"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Intercert",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.intercert.com/assets/images/logo.png"
        }
      },
      "datePublished": "2025-09-18",
      "dateModified": "2025-09-18"
    };

    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    this.renderer.appendChild(this.document.head, script);
  }
}
