import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-training-standards',
  templateUrl: './training-standards.component.html',
  styleUrls: ['./training-standards.component.scss']
})
export class TrainingStandardsComponent {
  ctgUrl = '/NavCatg_api';
  navUrl = '/Nav_api';
  ctgData: any;
  navData: any;
  filterdData: any;
   baseUrl = environment.baseUrl;
   currentBaseUrl: string = '';
  constructor(private http: HttpService, private router: Router) { }

  ngOnInit() {
    this.onLoadNavCategory();
    this.onLoadNav();
    this.currentBaseUrl = globalThis.location.pathname;
  }

  onLoadNavCategory() {
    this.http.get(this.ctgUrl).subscribe(response => {
      this.ctgData = response;
    })
  }

  onLoadNav() {
    this.http.get(this.navUrl).subscribe(response => {
      this.navData = response;
      if (this.navData) {
        this.filterdData = this.navData.filter((item: any) => item.nav_ctg.title_text === 'Management System Training');
      }
    })
  }


  onClickData(uid:any){
    let url = 'services/training/management-system-training' + '/' + uid
    this.router.navigate([url]);
    window.scrollTo(0, 0)
  }


}
