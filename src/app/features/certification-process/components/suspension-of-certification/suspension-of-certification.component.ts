import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';



@Component({
  selector: 'app-suspension-of-certification',
  templateUrl: './suspension-of-certification.component.html',
  styleUrls: ['./suspension-of-certification.component.scss']
})
export class SuspensionOfCertificationComponent {

  url = '/SuspensionOfCertification_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadSuspension()
  }


  loadSuspension() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }

}
