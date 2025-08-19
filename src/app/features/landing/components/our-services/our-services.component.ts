
import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';

interface Service {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-our-services',
  templateUrl: './our-services.component.html',
  styleUrls: ['./our-services.component.scss']
})
export class OurServicesComponent {
  serviceUrl = '/ServiceCarousel_api';
  serviceData: any;
  hover: boolean = false;
  hoverTimeout: any;
  statValue: any;
  baseUrl = environment.baseUrl;

  constructor(private readonly http: HttpService, private readonly router: Router) { }

  ngOnInit() {
    this.onLoadServices();
  }

onLoadServices() {
  this.http.get(this.serviceUrl).subscribe((response: any) => {
    if (Array.isArray(response)) {
      this.serviceData = response.map((item: any) => ({
        ...item,
        expanded: false
      }));
    } else {
      console.error('Service data is not an array:', response);
      this.serviceData = [];
    }
  });
}



  onMouseOver(id: any) {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      const productHover = this.serviceData.find((item: any) => item.id === id);
      if (productHover) {
        productHover.hover = true;
      }
    }, 300);
  }

  onMouseOut(id: any) {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      const productHover = this.serviceData.find((item: any) => item.id === id);
      if (productHover) {
        productHover.hover = false;
      }
    }, 300);
  }

  onClickArrow(path: any) {
    this.router.navigate([path]);
    window.scrollTo(0, 0);
  }

}
