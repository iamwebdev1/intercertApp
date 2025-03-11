import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-restoring-of-certification',
  templateUrl: './restoring-of-certification.component.html',
  styleUrls: ['./restoring-of-certification.component.scss']
})
export class RestoringOfCertificationComponent {


  url = '/RestoringOfCertification_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadRestore()
  }

  loadRestore() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }

}
