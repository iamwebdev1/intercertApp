import { ChangeDetectionStrategy, Component, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-other-services',
  templateUrl: './other-services.component.html',
  styleUrls: ['./other-services.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class OtherServicesComponent {
  @Input() secThree:any;
  baseUrl = environment.baseUrl;

  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

  constructor(private router: Router) {}


  ngOnInit() {

  }

  slideconfig = {
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    auto: true,
    arrows: false,
    "responsive": [
      {
        "breakpoint": 500,
        "settings": {
          "slidesToShow": 1
        }
      },
      {
        "breakpoint": 990,
        "settings": {
          "slidesToShow": 2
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

  // onSubMenuClick(path: any) {
  //   this.router.navigate([path]);
  //   window.scrollTo(0, 0);
  // }

  // Add this method to your component
  getServiceUrl(url: string): string {
    return url || 'javascript:void(0);';
  }

  // Update the onSubMenuClick method
  onSubMenuClick(event: Event, path: string) {
    event.preventDefault();
    if (path) {
      this.router.navigate([path]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation path is undefined');
    }
  }

}
