import { Directive, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { Title, Meta } from '@angular/platform-browser';
import { StructuredDataService } from 'src/app/service/structured-data.service';

@Directive() // 👈 Needed so Angular recognizes lifecycle + DI
export abstract class BasePageComponent implements OnInit {
  data: any;

  constructor(
    protected readonly http: HttpService,
    protected readonly loader: LoaderService,
    protected readonly titleService: Title,
    protected readonly meta: Meta,
    protected readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.loadPageData();
  }

  /** Fetch page data and set SEO + structured data */
  private loadPageData(): void {
    this.loader.show();
    this.http.get(this.getApiUrl()).subscribe({
      next: (response: any) => {
        this.data = response;
        this.loader.hide();

        if (this.data) {
          const metaData = this.getMetaData(this.data);
          if (metaData) {
            this.updateMetaTags(metaData);
            this.addJsonLdScript(this.getJsonLdOverrides());
          }
        }
      },
      error: () => this.loader.hide()
    });
  }

  /** Update meta + social tags */
  private updateMetaTags(serviceData: any): void {
    if (serviceData?.title) {
      this.titleService.setTitle(serviceData.title);
    }

    this.meta.addTags([
      { name: 'description', content: serviceData?.description || '' },
      { name: 'keywords', content: serviceData?.keywords || '' },
      { name: 'author', content: serviceData?.author || '' },
      { name: 'robots', content: serviceData?.robots || '' },
      { name: 'googlebot', content: serviceData?.googlebot || '' },
      { name: 'language', content: serviceData?.language || '' },
      { name: 'google-site-verification', content: serviceData?.google_site_verification || '' },
      { property: 'og:url', content: serviceData?.og_url || '' },
      { property: 'og:type', content: serviceData?.og_type || '' },
      { property: 'og:title', content: serviceData?.og_title || '' },
      { property: 'og:description', content: serviceData?.og_desc || '' },
      { property: 'og:image', content: serviceData?.og_image || '' },
      { name: 'twitter:card', content: serviceData?.twitter_card || '' },
      { name: 'twitter:domain', content: serviceData?.twitter_domain || '' },
      { name: 'twitter:url', content: serviceData?.twitter_url || '' },
      { name: 'twitter:title', content: serviceData?.twitter_title || '' },
      { name: 'twitter:description', content: serviceData?.twitter_description || '' },
      { name: 'twitter:image', content: serviceData?.twitter_image || '' }
    ]);
  }

  /** Add JSON-LD structured data */
  private addJsonLdScript(overrides: any): void {
    const schema = this.structuredDataService.getCommonSchemaData(overrides);
    this.structuredDataService.addStructuredData(schema);
  }

  // 🔑 Must be implemented by each child component
  protected abstract getApiUrl(): string;
  protected abstract getMetaData(data: any): any;
  protected abstract getJsonLdOverrides(): any;
}
