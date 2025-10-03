import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { StructuredDataService } from 'src/app/service/structured-data.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
  blogData: any;
  topBlogs: any;

  constructor(
    private readonly http: HttpClient,
    private readonly structuredDataService: StructuredDataService
  ) {}

  ngOnInit(): void {
    this.structuredDataService.addStructuredData(
      this.structuredDataService.getCommonSchemaData({
        "@type": "BlogPosting",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.intercert.com/blogs"
        },
        headline: "Latest blogs on GRC, audit assessment and security training - INTERCERT",
        description: "Browse trending blogs on GRC, audit assessments, training, and VAPT by INTERCERT experts. Get compliance tips, cybersecurity insights, tutorials, and best practices for audits and compliance."
      })
    );
  }
}
