// import { Component, ViewChild } from '@angular/core';
// import { Router } from '@angular/router';
// import { SlickCarouselComponent } from 'ngx-slick-carousel';
// import { HttpService } from 'src/app/service/http.service';
// import { LoaderService } from 'src/app/service/loader.service';
// import { environment } from 'src/environment/environment';

// @Component({
//   selector: 'app-certification',
//   templateUrl: './certification.component.html',
//   styleUrls: ['./certification.component.scss']
// })
// export class CertificationComponent {
//   certificationUrl = '/Certification_api';
//   certificationData: any;
//   animateSpan = true;
//   baseUrl = environment.baseUrl;
//   @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
 
//   constructor(private http: HttpService, private loader: LoaderService, private router: Router){}
 
//   ngOnInit(){
//     this.loader.show();
//     this.http.get(this.certificationUrl).subscribe(response => {
//       this.certificationData = response;
//       this.loader.hide();
//     })
//   }
 
 
//   slideconfig = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     infinite: true,
//     auto: true,
//     arrows: false,
//     centerMode: true,
//     centerPadding: '60px',
//     autoplay: true,
//     autoplaySpeed: 2000,
//     pauseOnHover:false,
//     "responsive": [
//      {
//        "breakpoint": 1500,
//        "settings": {
//          "slidesToShow": 3,
//          "centerPadding": '80px',
//        }
//      },
//      {
//        "breakpoint": 2000,
//        "settings": {
//          "slidesToShow": 5,
//          "centerPadding": '40px',
//        }
//      }
//    ]
//   }


//   onClickImage(path:any){
//     this.router.navigate([path]);
//     window.scrollTo(0,0);
//   }


// }


import { Component, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';

interface CertificationItem {
  id: number;
  title: string;
  tagline: string;
  description: string;
  image: string;
  url: string;
}

@Component({
  selector: 'app-certification',
  templateUrl: './certification.component.html',
  styleUrls: ['./certification.component.scss']
})
export class CertificationComponent implements OnInit {
  certificationUrl = '/Certification_api';
  certificationData: CertificationItem[] = [];
  animateSpan = true;
  baseUrl = environment.baseUrl;
  
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
 
  constructor(
    private http: HttpService, 
    private loader: LoaderService, 
    private router: Router
  ) {}
 
  ngOnInit() {
    this.loader.show();
    this.http.get(this.certificationUrl).subscribe({
      next: (response: any) => {
        this.certificationData = response || [];
        this.loader.hide();
      },
      error: (error) => {
        console.error('Error fetching certification data:', error);
        this.loader.hide();
      }
    });
  }
 
  slideconfig = {
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    auto: true,
    arrows: false,
    centerMode: true,
    centerPadding: '60px',
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 3,
          centerPadding: '80px',
        }
      },
      {
        breakpoint: 2000,
        settings: {
          slidesToShow: 5,
          centerPadding: '40px',
        }
      }
    ]
  }

  onClickImage(path: string) {
    if (path) {
      this.router.navigate([path]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation path is undefined');
    }
  }
}