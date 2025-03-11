import { Component, AfterContentInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements AfterContentInit {

  aboutUrl='/AboutContent_api';
  staturl = '/Stat_api'
  aboutValue: any;
  about: any;
  statValue: any;

  constructor(private http:HttpService){}

  ngOnInit(){
    this.onLoadAbout()
  }

  ngAfterContentInit(){
    this.onLoadStat()
  }

  onLoadAbout(){
    this.http.get(this.aboutUrl).subscribe(response => {
      this.aboutValue = response;
      this.about = this.aboutValue[0];
    })
  }

  onLoadStat() {
    this.http.get(this.staturl).subscribe((response: any) => {
        this.statValue = [];
        response.forEach((item: any, index: number) => {
            setTimeout(() => {
                this.statValue.push(item);
            }, index * 1000);
        });
    });
}
}
