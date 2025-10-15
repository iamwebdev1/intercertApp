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
    this.onLoadProcess();
  }

  onLoadProcess() {
    this.http.get(this.serviceUrl).subscribe(response => {
      this.serviceData = response;
    })
  }




  // Updated onClickArrow method to handle the event and URL
  onArrow(event: Event, path: string) {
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
