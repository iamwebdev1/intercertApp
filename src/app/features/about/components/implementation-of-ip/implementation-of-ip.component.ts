import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-implementation-of-ip',
  templateUrl: './implementation-of-ip.component.html',
  styleUrls: ['./implementation-of-ip.component.scss']
})
export class ImplementationOfIpComponent {
  url = '/ImpartialityPolicy_api';

  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadImplements();

  }


  loadImplements() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }



}
