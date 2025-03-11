import { ChangeDetectionStrategy, Component, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-pro-offerings',
  templateUrl: './pro-offerings.component.html',
  styleUrls: ['./pro-offerings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProOfferingsComponent {
  @Input() secSeven:any;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  @Input() subServiceId:any;
  baseUrl = environment.baseUrl;
  filteredData:any;


  constructor(private router: Router) {}


  ngOnInit() {
 this.onRemoveCurrentSerive(this.subServiceId);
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
      let list = this.secSeven.prf_trn_sec_seven_list;
      this.filteredData = list.filter((sid:any) => sid.url !== subId);
    }
  }



  onSubMenuClick(path: any) {
    let url = 'services/training/professional-training' + '/' + path;
    this.router.navigate([url]);
    window.scrollTo(0, 0);
  }
}

