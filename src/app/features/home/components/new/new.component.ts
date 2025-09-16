import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Route, Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-new',
  templateUrl: './new.component.html',
  styleUrls: ['./new.component.scss']
})


export class NewComponent implements OnInit {
  baseUrl = environment.baseUrl;
  blogUrl = '/NewBlogs_api';
  blogData: any;
  lastFiveData:any;

  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  
  constructor(private elementRef: ElementRef, private http: HttpService, private router: Router, 
    private loader: LoaderService) { }

  ngOnInit(): void {
    this.onLoadBlog();
    gsap.registerPlugin(ScrollTrigger);
  }

  onLoadBlog() {
    this.loader.show();
    this.http.get(this.blogUrl).subscribe({
      next: (response) => {
        this.blogData = response;
        if (this.blogData && this.blogData.length > 0) {
          this.lastFiveData = this.blogData
            .sort((a:any, b:any) => 
              new Date(b.posted_date).getTime() - new Date(a.posted_date).getTime()
            ) 
            .slice(0, 5);
        }
      },
      error: (err) => {
        console.error('Error fetching blog data:', err);
        this.loader.hide();
      },
      complete: () => {
        this.loader.hide();
      },
    });
  }


  slideconfig = {
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    auto: true,
    arrows: false,
    centerMode: true,
    centerPadding: '80px',
    autoplay: true,
    autoplaySpeed: 1500,
    pauseOnHover:false,
    responsive: [
      {
        breakpoint: 550,
        settings: {
          slidesToShow: 1
        }
      },
      {
        breakpoint: 990,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 3
        }
      }
    ]
  }

  // onClickBlog(id:any){
  //   this.router.navigate(['blogs', id]);
  //   window.scrollTo(0,0)
  // }

  // Generate the href URL
  getBlogUrl(url: string): string {
    return `/blogs/${url}`;
  }

  // Handle click event with prevention of default behavior
  onClickBlog(event: Event, url: string): void {
    // Prevent default anchor behavior
    event.preventDefault();
    
    // Use Angular router for navigation
    this.router.navigate(['blogs', url]);
    window.scrollTo(0, 0);
  }

}


