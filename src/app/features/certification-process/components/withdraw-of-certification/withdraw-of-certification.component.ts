import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-withdraw-of-certification',
  templateUrl: './withdraw-of-certification.component.html',
  styleUrls: ['./withdraw-of-certification.component.scss']
})
export class WithdrawOfCertificationComponent {

  url = '/WithdrawOfCertification_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadWhoWeAre()
  }


  loadWhoWeAre() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }

}
