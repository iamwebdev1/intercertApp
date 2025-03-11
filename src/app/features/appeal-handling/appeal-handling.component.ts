import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-appeal-handling',
  templateUrl: './appeal-handling.component.html',
  styleUrls: ['./appeal-handling.component.scss']
})
export class AppealHandlingComponent {

  appealHandle = '/AHList_api';
  appealHeading = '/AppealHandling_api'
  appeal: any;
  heading: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.onLoadSuspendedClients();
  }

  onLoadSuspendedClients() {
    this.http.get(this.appealHandle).subscribe(response => {
      this.appeal = response;
    })
    this.http.get(this.appealHeading).subscribe(response => {
      this.heading = response;
    })
  }

}
