import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-maintain-certification',
  templateUrl: './maintain-certification.component.html',
  styleUrls: ['./maintain-certification.component.scss']
})
export class MaintainCertificationComponent {

  url = '/MaintainCertification_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadMaintainOfCertification()
  }


  loadMaintainOfCertification() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }


}
