import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {

  serviceUrl = '/ServiceCarousel_api';
  serviceData: any;
  hover:boolean = false;
  hoverTimeout:any;
  statValue:any;
  baseUrl = environment.baseUrl;

  constructor(private http: HttpService, private router: Router) { }

  ngOnInit() {
    this.onLoadServices();
  }

  onLoadServices() {
    this.http.get(this.serviceUrl).subscribe(response => {
      this.serviceData = response;
    })
  }


  onMouseOver(id: any) {
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      const productHover = this.serviceData.find((item: any) => item.id === id);
      if (productHover) {
        productHover.hover = true;
      }
    }, 300); // Adjust to a reasonable delay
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

  onClickArrow(path:any){
    this.router.navigate([path]);
    window.scrollTo(0,0);
  }

}
