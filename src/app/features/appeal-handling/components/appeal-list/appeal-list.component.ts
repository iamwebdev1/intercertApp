import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { LoaderService } from 'src/app/service/loader.service';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-appeal-list',
  templateUrl: './appeal-list.component.html',
  styleUrls: ['./appeal-list.component.scss'],
})
export class AppealListComponent {

  @Input() handle: any;
  @Input() head: any;
  grievancelist = '/GrievancesList_api';
  grivancehead = '/GrievancesPage_api'
  value: any;
  grivance: any;
  heading: any;

  constructor(private loader: LoaderService, private http: HttpService) { }

  ngOnInit() {
    this.value = this.head[0];
    this.onLoadSuspendedClients();
  }


  onLoadSuspendedClients() {
    this.loader.show();
    this.http.get(this.grivancehead).subscribe(response => {
      this.heading = response;
      this.loader.hide();
    })
    this.http.get(this.grievancelist).subscribe(response => {
      this.grivance = response;
      this.loader.hide();
    })
  }

}
