import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';
import { SeoService } from '../../../../service/seo.service';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss']
})
export class BlogListComponent {
  blogUrl = '/NewBlogs_api';
  blogData: any;
  blogCategoryData: any;
  originalData: any;
  selectedCategoryId: any = null;
  baseUrl = environment.baseUrl;


  constructor(private route: Router, private http: HttpService,private seo: SeoService) { }

  ngOnInit() {
    this.seo.loadMeta('blogs');
    this.onLoadBlogData();
  }

  onLoadBlogData() {
    this.http.get(this.blogUrl).subscribe((response: any) => {
      this.blogData = response.sort((a: any, b: any) => new Date(b.posted_date).getTime() - new Date(a.posted_date).getTime());
      this.originalData = this.blogData;
    });
  }

  onClickBlog(blogId: any) {
    this.route.navigate(['blogs', blogId])
    window.scrollTo(0, 0)
  }

}
