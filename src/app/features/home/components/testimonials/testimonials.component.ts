import { Component, ViewChild } from '@angular/core';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  baseUrl = environment.baseUrl;
  testimonialUrl = '/Testimonial_api';
  testimonialData: any;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

  constructor(private http: HttpService){}

  ngOnInit(){
    this.http.get(this.testimonialUrl).subscribe(response => {
      this.testimonialData = response;
    })
  }

  
  slideconfig = {
    slidesToShow: 2,
    slidesToScroll: 1,
    infinite: true,
    auto: true,
    arrows: false,
    centerMode: true,
    centerPadding: '60px', 
    vertical: true,
    verticalSwiping: true, 
    autoplay: true,
    autoplaySpeed: 1500,
    pauseOnHover:false
  }
}
