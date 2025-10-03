import { Injectable, Renderer2, Inject, RendererFactory2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class StructuredDataService {
  private readonly renderer: Renderer2;

  constructor(
    private readonly rendererFactory: RendererFactory2,
    @Inject(DOCUMENT) private readonly document: Document
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  /**
   * Adds structured data JSON-LD to the document head
   */
  public addStructuredData(data: Record<string, any>): void {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.renderer.appendChild(this.document.head, script);
  }

  /**
   * Returns a complete JSON-LD object by merging common fields with overrides
   */
  public getCommonSchemaData(overrides: Partial<Record<string, any>>): any {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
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
      "dateModified": "2025-09-18",
      ...overrides
    };
  }
}
