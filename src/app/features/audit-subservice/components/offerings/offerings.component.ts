import { Component, Input, ViewChild, SimpleChanges, OnChanges, OnInit, ChangeDetectionStrategy } from '@angular/core';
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
  @Input() auditmainId: any;

  filteredData: any;
  baseUrl = environment.baseUrl;
  currentUrl: string = '';

  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const origin = globalThis.location.origin; // or use environment.baseUrl
    const path = this.router.url; // e.g., /offers/list
    const fullUrl = origin + path;
    this.currentUrl = fullUrl.substring(0, fullUrl.lastIndexOf('/'));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['auditmainId']) {
      this.onRemoveCurrentSerive(this.auditmainId);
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
  };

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

  onRemoveCurrentSerive(subId: any): void {
    if (this.secSeven) {
      const list = this.secSeven.audit_sec_seven_list;
      this.filteredData = list.filter((sid: any) => sid.url !== subId);
    }
  }

  onSubMenuClick(path: any): void {
    const url = 'services/audit-and-assessment/' + path;
    this.router.navigate([url]);
    window.scrollTo(0, 0);
  }
}
