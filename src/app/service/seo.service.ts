// seo.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../environment/environment';  

@Injectable({ providedIn: 'root' })
export class SeoService {
  private baseUrl = environment.baseUrl+'/meta'; // Base URL for your API

  constructor(
    private http: HttpClient,
    private meta: Meta,
    private title: Title
  ) {}

  loadMeta(path: string) {
    this.http.get<any>(`${this.baseUrl}/${path}/`).subscribe(data => {
      this.title.setTitle(data.title);

      this.meta.updateTag({ name: 'description', content: data.description });
      this.meta.updateTag({ name: 'keywords', content: data.keywords });
      this.meta.updateTag({ name: 'author', content: data.author });
      this.meta.updateTag({ name: 'robots', content: data.robots });
      this.meta.updateTag({ name: 'googlebot', content: data.googlebot });
      this.meta.updateTag({ name: 'language', content: data.language });

      // Open Graph
      this.meta.updateTag({ property: 'og:url', content: data.og_url });
      this.meta.updateTag({ property: 'og:type', content: data.og_type });
      this.meta.updateTag({ property: 'og:title', content: data.og_title });
      this.meta.updateTag({ property: 'og:description', content: data.og_desc });
      this.meta.updateTag({ property: 'og:image', content: data.og_image });

      // Twitter
      this.meta.updateTag({ name: 'twitter:card', content: data.twitter_card });
      this.meta.updateTag({ name: 'twitter:domain', content: data.twitter_domain });
      this.meta.updateTag({ name: 'twitter:url', content: data.twitter_url });
      this.meta.updateTag({ name: 'twitter:title', content: data.twitter_title });
      this.meta.updateTag({ name: 'twitter:description', content: data.twitter_desc });
      this.meta.updateTag({ name: 'twitter:image', content: data.twitter_image });
    });
  }
}
