import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-grant-or-reuse',
  templateUrl: './grant-or-reuse.component.html',
  styleUrls: ['./grant-or-reuse.component.scss']
})
export class GrantOrReuseComponent {

  url = '/GrantorReuse_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadGrantOrReuse()
  }


  loadGrantOrReuse() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }



}
