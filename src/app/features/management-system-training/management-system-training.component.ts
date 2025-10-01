import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-management-system-training',
  templateUrl: './management-system-training.component.html',
  styleUrls: ['./management-system-training.component.scss']
})
export class ManagementSystemTrainingComponent {
  managementUrl = '/MstMainPage_api';
  managementData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly titleService: Title,
    private readonly meta: Meta,
    private readonly router: Router,
    private readonly location: Location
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
        this.addJsonLdScript(metaData);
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

  addJsonLdScript(serviceData: any) {
    const currentUrl = typeof globalThis !== 'undefined'
        ? globalThis.location.origin + this.router.url
        : '';

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": currentUrl
      },
      "headline": serviceData.title,
      "description": serviceData.description,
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

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    script.id = 'article-json-ld';

    // Remove existing script if it exists
    const existing = document.getElementById('article-json-ld');
    if (existing) {
      existing.remove();
    }

    document.head.appendChild(script);
  }
}
