import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-we-are-gloabl',
  templateUrl: './we-are-gloabl.component.html',
  styleUrls: ['./we-are-gloabl.component.scss']
})
export class WeAreGloablComponent {
  url = '/WeAreGlobal_api';
  baseUrl = environment.baseUrl;
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadWeAreGlobal()
  }


  loadWeAreGlobal() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }

}
