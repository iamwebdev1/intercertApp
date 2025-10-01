import { Component, OnInit, Renderer2, Inject } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-appeal-handling',
  templateUrl: './appeal-handling.component.html',
  styleUrls: ['./appeal-handling.component.scss']
})
export class AppealHandlingComponent implements OnInit {

  appealHandle = '/AHList_api';
  appealHeading = '/AppealHandling_api';
  appeal: any;
  heading: any;


  constructor(
    private readonly http: HttpService,
    private readonly renderer: Renderer2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}


  ngOnInit(): void {
    this.onLoadSuspendedClients();
    this.addJsonLdSchema();
  }

  onLoadSuspendedClients(): void {
    this.http.get(this.appealHandle).subscribe(response => {
      this.appeal = response;
    });

    this.http.get(this.appealHeading).subscribe(response => {
      this.heading = response;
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
        "@id": "https://www.intercert.com/resources/appeal-handling-and-grievances"
      },
      "headline": "Appeal Handling Process and Grievances – INTERCERT",
      "description": "Explore how INTERCERT handles client appeals and grievances with impartiality. Our clear process ensures transparency, fairness, and client trust.",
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
