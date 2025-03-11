import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss']
})
export class BannerComponent {
  dataUrl = '/CertificationProcessBanner_api'
  data: any;
  baseUrl = environment.baseUrl;

  
  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadBanner();
  }

  loadBanner() {
    this.http.get(this.dataUrl).subscribe(response =>{
      this.data = response;
    })
  }


}
