import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';
import { DomSanitizer } from '@angular/platform-browser';
import { Title, Meta } from '@angular/platform-browser'; 


@Component({
  selector: 'app-blog-inner',
  templateUrl: './blog-inner.component.html',
  styleUrls: ['./blog-inner.component.scss']
})
export class BlogInnerComponent {
  blogData: any;
  blogValue: any;
  innerBlog: any;
  innerBlogData: any;
  blogUrl = '/NewBlogs_detail_api';
  baseUrl = environment.baseUrl;
  longData:any;
  
  constructor(private titleService: Title, private meta: Meta, private http: HttpService,   private sanitizer: DomSanitizer,private activatedRoute: ActivatedRoute, private loader: LoaderService) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe(params => {
      params.get('url');
      this.loadBlogDataId(params.get('url'));
    })
  }


  loadBlogDataId(id: any) {
    this.loader.show();
    let url = this.blogUrl + '/' + id;
    this.http.get(url).subscribe(response => {
      this.blogData = response;
      console.log(this.blogData)
      if (this.blogData) {
        this.longData = this.sanitizer.bypassSecurityTrustHtml(this.blogData.long_description);
        console.log(this.longData)
       }
      if (this.blogData?.blog_meta?.length > 0) {
        this.updateMetaTags(this.blogData.blog_meta);  
      }
      this.loader.hide();
    })
  }


  updateMetaTags(serviceData: any) {
    this.titleService.setTitle(serviceData[0].title);
    this.meta.addTags([
      { name: 'description', content: serviceData[0].description },
      { name: 'keywords', content: serviceData[0].keywords },
      { name: 'author', content: serviceData[0].author },
      { name: 'robots', content: serviceData[0].robots },
      { name: 'googlebot', content: serviceData[0].googlebot },
      { name: 'language', content: serviceData[0].language },
      { name: 'google-site-verification', content: serviceData[0].google_site_verification },
      { property: 'og:url', content: serviceData[0].og_url },
      { property: 'og:type', content: serviceData[0].og_type },
      { property: 'og:title', content: serviceData[0].og_title },
      { property: 'og:description', content: serviceData[0].og_desc },
      { property: 'og:image', content: serviceData[0].og_image },
      { name: 'twitter:card', content: serviceData[0].twitter_card },
      { name: 'twitter:domain', content: serviceData[0].twitter_domain },
      { name: 'twitter:url', content: serviceData[0].twitter_url },
      { name: 'twitter:title', content: serviceData[0].twitter_title },
      { name: 'twitter:description', content: serviceData[0].twitter_description },
      { name: 'twitter:image', content: serviceData[0].twitter_image }
    ]);
  }

}
