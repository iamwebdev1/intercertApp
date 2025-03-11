import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';


@Component({
  selector: 'app-certification-guideline',
  templateUrl: './certification-guideline.component.html',
  styleUrls: ['./certification-guideline.component.scss']
})
export class CertificationGuidelineComponent {
  certificationGuidelineUrl = '/CmgSubPage_api';
  certificationData : any;
  data: any;

  constructor(private http: HttpService, private loader: LoaderService){}

  ngOnInit(){
    this.loader.show();
    this.http.get(this.certificationGuidelineUrl).subscribe(response => {
      this.data = response;
      this.certificationData = this.data[0];
      this.loader.hide();
    })
  }
}
