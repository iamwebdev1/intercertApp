import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-clientele',
  templateUrl: './clientele.component.html',
  styleUrls: ['./clientele.component.scss']
})
export class ClienteleComponent {
  baseUrl = environment.baseUrl;
  clientUrl = '/Client_api';
  clienteleUrl = '/Client2_api';
  client1Data: any;
  client2Data: any;
  constructor(private http: HttpService, private loader: LoaderService
  ){}

  ngOnInit(){
    this.onLoadClients();
  }

  onLoadClients(){
    this.loader.show();
    this.http.get(this.clientUrl).subscribe(response => {
      this.client1Data = response;
      console.log(this.client1Data)
      this.loader.hide();
    })
    this.http.get(this.clienteleUrl).subscribe(response => {
      this.client2Data = response;
      console.log(this.client2Data);
      this.loader.hide();
    })
  }

}
