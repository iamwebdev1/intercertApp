import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-training-standards',
  templateUrl: './training-standards.component.html',
  styleUrls: ['./training-standards.component.scss']
})
export class TrainingStandardsComponent {
  secOne:any;
  ctgUrl = '/NavCatg_api';
  navUrl = '/Nav_api';
  ctgData: any;
  navData: any;
  filterdData: any;
  professionalTrainingSubServiceUrl = '/ProfessionalTrnSubPage_api';
  professionalTrainingSubServiceData: any;
  filterprofessionalSubservice: any;
  professionalId:any;
  professionalListData:any;
  listData:any;
  listUrl = '/ProfessionalList_api';
  baseUrl = environment.baseUrl;
  
  constructor(private http: HttpService, private router: Router, private activatedRoute: ActivatedRoute, private loader: LoaderService) { }

  ngOnInit() {
    this.onLoadProfessionalList();
    this.onLoadGrcSubService('six-sigma')
  }


  onLoadGrcSubService(id: any) {
    this.loader.show();
    this.http.get(this.professionalTrainingSubServiceUrl).subscribe(response => {
      this.professionalTrainingSubServiceData = response;
      this.filterprofessionalSubservice = this.professionalTrainingSubServiceData.find((p: any) => p.url_string === id);
      this.secOne = this.filterprofessionalSubservice.prf_trn_sec_five;
      this.loader.hide();
    })
  }


  onLoadProfessionalList(){
    this.http.get(this.listUrl).subscribe(response =>{
      this.listData = response;
    })
  }

}
