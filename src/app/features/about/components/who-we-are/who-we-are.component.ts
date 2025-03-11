import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-who-we-are',
  templateUrl: './who-we-are.component.html',
  styleUrls: ['./who-we-are.component.scss']
})
export class WhoWeAreComponent {
  url = '/WhoWeAre_api'
  data:any;

  constructor(private http: HttpService) {}
  
  ngOnInit(){
    this.loadWhoWeAre()
  }


  loadWhoWeAre(){
    this.http.get(this.url).subscribe(response =>{
      this.data = response;
    })
  }

}
