import { Component, ViewChild, Input, ChangeDetectionStrategy } from '@angular/core';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-offerings',
  templateUrl: './offerings.component.html',
  styleUrls: ['./offerings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OfferingsComponent {
  @Input() secFour:any;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  baseUrl = environment.baseUrl;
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
}
