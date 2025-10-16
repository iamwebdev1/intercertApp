import { Component, OnInit } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';
import { SeoService } from 'src/app/service/seo.service';

@Component({
  selector: 'app-career',
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.scss']
})
export class CareerComponent implements OnInit {
  careerUrl = '/CareerPagePage_api';
  careerData: any;

  constructor(
    private readonly http: HttpService,
    private readonly loader: LoaderService,
    private readonly seo: SeoService // ✅ Injected properly here
  ) {}

  ngOnInit(): void {
    this.seo.loadMeta('careers'); // ✅ Called properly
    this.onLoadCareer();
  }

  onLoadCareer(): void {
    this.loader.show();
    this.http.get(this.careerUrl).subscribe(response => {
      this.careerData = response;
      this.loader.hide();
    });
  }
}
