import { HttpClient } from '@angular/common/http';
import { Component, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
  blogData: any;
  topBlogs: any;

  constructor(private http: HttpClient, private readonly renderer: Renderer2) { }

  ngOnInit(): void {
    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = `
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.intercert.com/blogs"
      },
      "headline": "Latest blogs on GRC, audit assessment and security training - INTERCERT",
      "description": "Browse trending blogs on GRC, audit assessments, training, and VAPT by INTERCERT experts. Get compliance tips, cybersecurity insights, tutorials, and best practices for audits and compliance.",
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
    this.renderer.appendChild(document.head, script);
  }
}
