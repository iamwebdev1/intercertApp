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
  @Input() offer: any;
  @Input() subServiceId:any;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  filteredData:any;
  baseUrl = environment.baseUrl;
  constructor(private router: Router) {}


  ngOnInit() {

  }

  ngOnChanges(changes: SimpleChanges) {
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
    if(this.offer){
      let list = this.offer.grc_sec_eight_list;
      this.filteredData = list.filter((sid:any) => sid.url !== subId);
    }
  }


  onSubMenuClick(path: any) {
    let url = 'services/governance-risk-compliance' + '/' + path;
    this.router.navigate([url]);
    window.scrollTo(0, 0);
  }
}
