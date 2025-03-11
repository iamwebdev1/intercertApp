import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-accreditation',
  templateUrl: './accreditation.component.html',
  styleUrls: ['./accreditation.component.scss']
})
export class AccreditationComponent {
  baseUrl = environment.baseUrl;
  url = '/Accredition_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadAccredation()
  }


  loadAccredation() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }


}
