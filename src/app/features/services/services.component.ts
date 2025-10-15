import { Component,Input,OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {

  serviceUrl = '/ServiceCarousel_api';
  serviceData: any;
  @Input() banner: any;
  hover:boolean = false;
  hoverTimeout:any;
  statValue:any;
  baseUrl = environment.baseUrl;

  constructor(private readonly http: HttpService, private readonly router: Router) { }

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


  // Updated onClickArrow method to handle the event and URL
  onClickArrow(event: Event, path: string) {
    // Prevent default anchor behavior
    event.preventDefault();
    
    if (path) {
      // Use Angular router for navigation
      this.router.navigate([path]);
      window.scrollTo(0, 0);
    } else {
      console.error('Navigation path is undefined');
    }
  }

  

}
