import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';

@Component({
  selector: 'app-career',
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.scss']
})
export class CareerComponent {
  careerUrl = '/CareerPagePage_api';
  careerData: any;

  constructor(private http: HttpService, private loader: LoaderService
  ) { }

  ngOnInit() {
    this.onLoadCareer();
  }

  onLoadCareer() {
    this.loader.show();
    this.http.get(this.careerUrl).subscribe(response => {
      this.careerData = response;
      this.loader.hide();
    })
  }

}
