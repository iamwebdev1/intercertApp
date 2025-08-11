import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class CanonicalService {
  constructor(@Inject(DOCUMENT) private dom: Document) {}

  setCanonicalURL(url?: string) {
    let canonicalUrl = url || this.dom.URL;

    // Force trailing slash for homepage
    if (canonicalUrl === 'https://www.intercert.com' || canonicalUrl === 'https://www.intercert.com#' || canonicalUrl === 'https://www.intercert.com/') {
      canonicalUrl = 'https://www.intercert.com';
    }

    const existingLink = this.dom.querySelector("link[rel='canonical']");
    if (existingLink) {
      existingLink.setAttribute('href', canonicalUrl);
    } else {
      const link: HTMLLinkElement = this.dom.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', canonicalUrl);
      this.dom.head.appendChild(link);
    }
  }
}
