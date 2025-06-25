import { Component, ViewChild } from '@angular/core';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-industries',
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.scss']
})
export class IndustriesComponent {
  baseUrl = environment.baseUrl;
  industryUrl = '/IndustryWeServe_api';
  industryData: any;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  hoveredIndex: number | null = null;

  constructor(private http: HttpService, private router: Router) { }

  ngOnInit() {
    this.onLoadIndustries()
  }

  onLoadIndustries() {
    this.http.get(this.industryUrl).subscribe(response => {
      this.industryData = response;
    })
  }

  buttonClick = 1;
  currentIndex = 0;


  moveLeft() {
    this.currentIndex = (this.currentIndex - 1 + this.industryData.length) % this.industryData.length;
  }

  moveRight() {
    this.currentIndex = (this.currentIndex + 1) % this.industryData.length;
  }

  trackByFn(index: number, item: any) {
    return index;
  }



  onClickList(url: any) {
    this.router.navigate([url]);
    window.scrollTo(0, 0)
  }

  isReadMore(title: string): boolean {
    return title.trim().toLowerCase().includes('...  read more');
  }

}
