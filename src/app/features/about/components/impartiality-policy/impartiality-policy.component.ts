import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-impartiality-policy',
  templateUrl: './impartiality-policy.component.html',
  styleUrls: ['./impartiality-policy.component.scss']
})
export class ImpartialityPolicyComponent {
  url = '/QualityPolicy_api';
  baseUrl = environment.baseUrl;
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadIp()
  }


  loadIp() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }

}
