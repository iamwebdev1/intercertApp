import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';


@Component({
  selector: 'app-suspended-clients',
  templateUrl: './suspended-clients.component.html',
  styleUrls: ['./suspended-clients.component.scss']
})
export class SuspendedClientsComponent {
  suspendClients = '/SuspendedClients_api';
  suspendedMobileClients = '/SuspendedClientsPage_api'
  client: any;
  mobileData:any;
  
  constructor(private http: HttpService, private loader: LoaderService) { }

  ngOnInit() {
    this.onLoadSuspendedClients();
  }

  onLoadSuspendedClients() {
    this.loader.show();
    this.http.get(this.suspendClients).subscribe(response => {
      this.client = response;
      this.loader.hide();
    });
    this.http.get(this.suspendedMobileClients).subscribe(response => {
      this.mobileData = response;
      this.loader.hide();
    });
  }

}
