import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { LoaderService } from 'src/app/service/loader.service';


@Component({
  selector: 'app-complaint-list',
  templateUrl: './complaint-list.component.html',
  styleUrls: ['./complaint-list.component.scss']
})
export class ComplaintListComponent {
  url = '/ComplainHandlingPageSerializer_api'
  data:any;
  
  constructor(private http: HttpService,private loader: LoaderService) {}
  
  ngOnInit(){
    this.loadComplaintHandling()
  }


  loadComplaintHandling(){
    this.loader.show();
    this.http.get(this.url).subscribe(response =>{
      this.data = response;
      this.loader.hide();
    })
  }

}
