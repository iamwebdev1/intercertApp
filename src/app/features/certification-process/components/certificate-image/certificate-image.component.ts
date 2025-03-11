import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';  

@Component({
  selector: 'app-certificate-image',
  templateUrl: './certificate-image.component.html',
  styleUrls: ['./certificate-image.component.scss']
})
export class CertificateImageComponent {
  baseUrl = environment.baseUrl;
  cerficationProcessUrl = '/CerificationProcessImg_api';
  process: any;
  data: any;

  constructor(private http: HttpService, private loader: LoaderService) { }

  ngOnInit() {
    this.http.get(this.cerficationProcessUrl).subscribe(response => {
      this.process = response;
      this.data = this.process[0];
    })
  }

}
