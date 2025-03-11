import { Component, ElementRef } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-related-blogs',
  templateUrl: './related-blogs.component.html',
  styleUrls: ['./related-blogs.component.scss']
})
export class RelatedBlogsComponent {
  blogUrl = '/Blog_api';
  blogData: any;
  baseUrl = environment.baseUrl;

  constructor(private elementRef: ElementRef, private http: HttpService) { }

  ngOnInit(): void {
    this.onLoadBlog();
    gsap.registerPlugin(ScrollTrigger);
  }

  onLoadBlog() {
    this.http.get(this.blogUrl).subscribe(response => {
      this.blogData = response;
      setTimeout(() => {
        this.onScroll();
        ScrollTrigger.refresh(); 
      }, 0);
    });
  }

  onScroll() {
    const sections = gsap.utils.toArray('.scrollx .item') as HTMLElement[];

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".scrollx",
          pin: true,
          start: "top 15%",
          scrub: 1,
          end: "+=1400",
          invalidateOnRefresh: true,
        }
      });
  }
}