import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-expanding-or-reducing',
  templateUrl: './expanding-or-reducing.component.html',
  styleUrls: ['./expanding-or-reducing.component.scss']
})
export class ExpandingOrReducingComponent {

  url = '/ExpandingOrReducing_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadExpanding()
  }


  loadExpanding() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }



}
