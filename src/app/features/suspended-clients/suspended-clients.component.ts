import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { DOCUMENT } from '@angular/common';
import { SeoService } from '../../service/seo.service'; // ✅ Import SeoService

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
    private readonly renderer: Renderer2,
    private readonly seo: SeoService, // ✅ Inject SeoService
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit(): void {
    this.seo.loadMeta('resources/suspended-clients'); // ✅ Apply SEO metadata
    this.onLoadSuspendedClients();
    this.addJsonLdSchema();
  }

  onLoadSuspendedClients(): void {
    this.loader.show();

    this.http.get(this.suspendClients).subscribe(response => {
      this.client = response;
      this.loader.hide();
    });

    this.http.get(this.suspendedMobileClients).subscribe(response => {
      this.mobileData = response;
      this.loader.hide();
    });
  }

  private addJsonLdSchema(): void {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';

    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": globalThis.location.href
      },
      "headline": "Suspended Clients and Status Updates – INTERCERT",
      "description": "Check INTERCERT suspended clients list to know certification status, suspension reasons, and compliance transparency.",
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
    });

    this.renderer.appendChild(this.document.head, script);
  }
}
