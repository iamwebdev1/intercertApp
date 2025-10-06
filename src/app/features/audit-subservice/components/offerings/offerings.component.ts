import { Component, Input, ViewChild, SimpleChanges, OnChanges, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-offerings',
  templateUrl: './offerings.component.html',
  styleUrls: ['./offerings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OfferingsComponent implements OnChanges {
  @Input() secSeven:any;
  @Input() auditmainId:any;
  filteredData:any;
  baseUrl = environment.baseUrl;
  currentUrl: string = '';
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;

  constructor(private router: Router) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['auditmainId']) {
      this.onRemoveCurrentSerive(this.auditmainId);
    }
  }

   ngOnInit() {
    const origin = window.location.origin; // or environment-based base URL
    const path = this.router.url; // gives current path (e.g., /offers/list)
    const fullUrl = origin + path;
    this.currentUrl = fullUrl.substring(0, fullUrl.lastIndexOf('/'));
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


  onRemoveCurrentSerive(subId:any){
    if(this.secSeven){
      let list = this.secSeven.audit_sec_seven_list;
      this.filteredData = list.filter((sid:any) => sid.url !== subId);
    }
  }



  onSubMenuClick(path: any) {
    let url = 'services/audit-and-assessment' + '/' + path;
    this.router.navigate([url]);
    window.scrollTo(0, 0);
  }
}
