import { 
  Component, 
  Input, 
  ViewChild, 
  SimpleChanges, 
  OnChanges, 
  OnInit, 
  ChangeDetectionStrategy 
} from '@angular/core';

import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-offerings',
  templateUrl: './offerings.component.html',
  styleUrls: ['./offerings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OfferingsComponent implements OnInit, OnChanges {

  @Input() secSeven: any;
  @Input() subServiceId: any;

  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

  baseUrl = environment.baseUrl;
  filteredData: any;
  currentUrl: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const origin = globalThis.location.origin;
    const path = this.router.url;
    const fullUrl = origin + path;

    this.currentUrl = fullUrl.substring(0, fullUrl.lastIndexOf('/'));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['subServiceId']) {
      this.onRemoveCurrentSerive(this.subServiceId);
    }
  }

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

  onRemoveCurrentSerive(subId: any): void {
    if (this.secSeven) {
      const list = this.secSeven.trn_sec_seven_list;
      this.filteredData = list.filter((sid: any) => sid.url !== subId);
    }
  }

  goToPrevSlide(): void {
    if (this.slickModal) {
      this.slickModal.slickPrev();
    }
  }

  goToNextSlide(): void {
    if (this.slickModal) {
      this.slickModal.slickNext();
    }
  }

  onSubMenuClick(path: any): void {
    const url = 'services/training/management-system-training' + '/' + path;
    this.router.navigate([url]);
    window.scrollTo(0, 0);
  }
}
