import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class CanonicalService {
  constructor(@Inject(DOCUMENT) private dom: Document) {}

  setCanonicalURL(url?: string) {
    const existingLink = this.dom.querySelector("link[rel='canonical']");
    if (existingLink) {
      existingLink.setAttribute('href', url || this.dom.URL);
    } else {
      const link: HTMLLinkElement = this.dom.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', url || this.dom.URL);
      this.dom.head.appendChild(link);
    }
  }
}
