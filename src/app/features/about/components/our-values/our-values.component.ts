import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-our-values',
  templateUrl: './our-values.component.html',
  styleUrls: ['./our-values.component.scss']
})
export class OurValuesComponent {
  url = '/OurValue_api'
  data:any;

  constructor(private http: HttpService) {}
  
  ngOnInit(){
    this.loadOurValues()
  }


  loadOurValues(){
    this.http.get(this.url).subscribe(response =>{
      this.data = response;
    })
  }
}
