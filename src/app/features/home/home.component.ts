import { Component, OnInit, Inject, Renderer2 } from '@angular/core';
import * as AOS from 'aos';
import gsap from 'gsap';
import { Meta, Title } from '@angular/platform-browser';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  url = '/HomeMeta_api';

  constructor(
    private meta: Meta,
    private titleService: Title,
    private http: HttpService,
    private loader: LoaderService,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit() {
    AOS.init();
    this.loader.show();

    this.http.get(this.url).subscribe((response: any) => {
      const metaData = response[0];
      this.loader.hide();

      // Set SEO meta tags
      this.titleService.setTitle(metaData.title);
      this.meta.addTags([
        { name: 'description', content: metaData.description },
        { name: 'keywords', content: metaData.keywords },
        { name: 'author', content: metaData.author },
        { name: 'robots', content: metaData.robots },
        { name: 'googlebot', content: metaData.googlebot },
        { name: 'language', content: metaData.language },
        { name: 'google-site-verification', content: metaData.google_site_verification },
        { property: 'og:url', content: metaData.og_url },
        { property: 'og:type', content: metaData.og_type },
        { property: 'og:title', content: metaData.og_title },
        { property: 'og:description', content: metaData.og_desc },
        { property: 'og:image', content: metaData.og_image },
        { name: 'twitter:card', content: metaData.twitter_card },
        { name: 'twitter:domain', content: metaData.twitter_domain },
        { name: 'twitter:url', content: metaData.twitter_url },
        { name: 'twitter:title', content: metaData.twitter_title },
        { name: 'twitter:description', content: metaData.twitter_desc },
        { name: 'twitter:image', content: metaData.twitter_image }
      ]);

      // Add JSON-LD Structured Data
      this.addJSONLDScript();
    });
  }

  private addJSONLDScript(): void {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = `
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com"
      },
      "headline": "Trusted GRC, Security Testing, Training & Audit Services - INTERCERT",
      "description": "INTERCERT offers GRC, audit and assessment, security testing and training services to help organizations manage risk, achieve compliance, and strengthen cybersecurity posture.",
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
    }`;
    this.renderer.appendChild(this.document.head, script);
  }
}
