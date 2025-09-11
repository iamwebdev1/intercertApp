import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';
import { DomSanitizer, Meta, Title } from '@angular/platform-browser';  // ✅ added

@Component({
  selector: 'app-blog-inner',
  templateUrl: './blog-inner.component.html',
  styleUrls: ['./blog-inner.component.scss']
})
export class BlogInnerComponent {
  blogData: any;
  longData: any;
  blogUrl = '/NewBlogs_detail_api';
  baseUrl = environment.baseUrl;

  constructor(
    private http: HttpService,
    private sanitizer: DomSanitizer,
    private activatedRoute: ActivatedRoute,
    private loader: LoaderService,
    private titleService: Title,   // ✅ added
    private meta: Meta             // ✅ added
  ) {}

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe(params => {
      const blogUrl = params.get('url');
      if (blogUrl) {
        this.loadBlogDataId(blogUrl);
      }
    });
  }

  loadBlogDataId(id: string) {
    this.loader.show();
    const url = this.blogUrl + '/' + id;
    this.http.get(url).subscribe(response => {
      this.blogData = response;

      if (this.blogData?.long_description) {
        this.longData = this.sanitizer.bypassSecurityTrustHtml(this.blogData.long_description);
      }

      // ✅ Update meta tags for blogs directly
      if (this.blogData?.blog_meta) {
        this.updateMetaTags(this.blogData.blog_meta);
      }

      this.loader.hide();
    });
  }

  private updateMetaTags(metaData: any) {
    this.titleService.setTitle(metaData.title || '');

    this.meta.updateTag({ name: 'description', content: metaData.description || '' });
    this.meta.updateTag({ name: 'keywords', content: metaData.keywords || '' });
    this.meta.updateTag({ name: 'author', content: metaData.author || '' });
    this.meta.updateTag({ name: 'robots', content: metaData.robots || '' });
    this.meta.updateTag({ name: 'googlebot', content: metaData.googlebot || '' });
    this.meta.updateTag({ name: 'language', content: metaData.language || '' });

    // Open Graph
    this.meta.updateTag({ property: 'og:url', content: metaData.og_url || window.location.href });
    this.meta.updateTag({ property: 'og:type', content: metaData.og_type || 'website' });
    this.meta.updateTag({ property: 'og:title', content: metaData.og_title || metaData.title || '' });
    this.meta.updateTag({ property: 'og:description', content: metaData.og_desc || metaData.description || '' });
    this.meta.updateTag({ property: 'og:image', content: metaData.og_image || '' });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: metaData.twitter_card || 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:domain', content: metaData.twitter_domain || '' });
    this.meta.updateTag({ name: 'twitter:url', content: metaData.twitter_url || window.location.href });
    this.meta.updateTag({ name: 'twitter:title', content: metaData.twitter_title || metaData.title || '' });
    this.meta.updateTag({ name: 'twitter:description', content: metaData.twitter_description || metaData.description || '' });
    this.meta.updateTag({ name: 'twitter:image', content: metaData.twitter_image || '' });
  }
}
