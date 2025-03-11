import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-mission',
  templateUrl: './mission.component.html',
  styleUrls: ['./mission.component.scss']
})
export class MissionComponent {
  url = '/OurMission_api'
  data:any;
  constructor(private http: HttpService) {}
  
  ngOnInit(){
    this.loadOurMission()
  }


  loadOurMission(){
    this.http.get(this.url).subscribe(response =>{
      this.data = response;
    })
  }

}
