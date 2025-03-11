import {Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-training-standards',
  templateUrl: './training-standards.component.html',
  styleUrls: ['./training-standards.component.scss'],
})
export class TrainingStandardsComponent {
  ctgUrl = '/NavCatg_api';
  navUrl = '/Nav_api';
  ctgData: any;
  navData: any;
  filterdData: any;
  constructor(private http: HttpService, private router: Router) { }

  ngOnInit() {
    this.onLoadNavCategory();
    this.onLoadNav();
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
        this.filterdData = this.navData.filter((item: any) => item.nav_ctg.title_text === 'Audit and Assessment');
      }
    })
  }


  onClickData(uid:any){
    let url = 'services/audit-and-assessment' + '/' + uid
    this.router.navigate([url]);
    window.scrollTo(0, 0)
  }

}
