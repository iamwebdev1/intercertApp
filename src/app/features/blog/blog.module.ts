import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlogRoutingModule } from './blog-routing.module';
import { BlogComponent } from './blog.component';
import { BannerComponent } from './components/banner/banner.component';
import { BlogInnerComponent } from './components/blog-inner/blog-inner.component';
import { BlogListComponent } from './components/blog-list/blog-list.component';
import { RelatedBlogsComponent } from './components/related-blogs/related-blogs.component';


@NgModule({
  declarations: [
    BlogComponent,
    BannerComponent,
    BlogInnerComponent,
    BlogListComponent,
    RelatedBlogsComponent
  ],
  imports: [
    CommonModule,
    BlogRoutingModule
  ]
})
export class BlogModule { }
