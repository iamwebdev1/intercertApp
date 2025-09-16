// import { Component, Input, ViewChild,ChangeDetectionStrategy } from '@angular/core';
// import { Router } from '@angular/router';
// import { SlickCarouselComponent } from 'ngx-slick-carousel';
// import { environment } from 'src/environment/environment';

// @Component({
//   selector: 'app-other-services',
//   templateUrl: './other-services.component.html',
//   styleUrls: ['./other-services.component.scss'],
//   changeDetection: ChangeDetectionStrategy.OnPush
// })
// export class OtherServicesComponent {
//   @Input() secFive:any;
//   baseUrl = environment.baseUrl;
//   @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

//   constructor(private router: Router) {}


//   ngOnInit() {

//   }

//   slideconfig = {
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     infinite: true,
//     auto: true,
//     arrows: false,
//     "responsive": [
//       {
//         "breakpoint": 500,
//         "settings": {
//           "slidesToShow": 1
//         }
//       },
//       {
//         "breakpoint": 990,
//         "settings": {
//           "slidesToShow": 2
//         }
//       }
//     ]
//   }

//   goToPrevSlide() {
//     if (this.slickModal) {
//       this.slickModal.slickPrev();
//     }
//   }

//   goToNextSlide() {
//     if (this.slickModal) {
//       this.slickModal.slickNext();
//     }
//   }

//   onSubMenuClick(path: any) {
//     this.router.navigate([path]);
//     window.scrollTo(0, 0);
//   }
// }



import { Component, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { environment } from 'src/environment/environment';

interface ServiceItem {
  id: number;
  list_text: string;
  img: string;
  url: string;
}

interface SectionFive {
  section_title: string;
  grcmain_sec_five_list: ServiceItem[];
}

@Component({
  selector: 'app-other-services',
  templateUrl: './other-services.component.html',
  styleUrls: ['./other-services.component.scss']
})
export class OtherServicesComponent {
  @Input() secFive: SectionFive | null = null;
  baseUrl = environment.baseUrl;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

  constructor(private router: Router) {}

  slideconfig = {
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    auto: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1
        }
      },
      {
        breakpoint: 990,
        settings: {
          slidesToShow: 2
        }
      }
    ]
  }

  goToPrevSlide() {
    if (this.slickModal) {
      this.slickModal.slickPrev();
    }
  }

  goToNextSlide() {
    if (this.slickModal) {
      this.slickModal.slickNext();
    }
  }

  // Generate the href URL
  getServiceUrl(url: string): string {
    return url || 'javascript:void(0);';
  }

  // Handle click event with prevention of default behavior
  onSubMenuClick(event: Event, path: string): void {
    // Prevent default anchor behavior
    event.preventDefault();
    
    if (path) {
      this.router.navigate([path]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation path is undefined');
    }
  }
}