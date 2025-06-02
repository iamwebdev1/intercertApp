import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { environment } from 'src/environment/environment';
import { HttpService } from 'src/app/service/http.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-suspended-list',
  templateUrl: './suspended-list.component.html',
  styleUrls: ['./suspended-list.component.scss'],
})
export class SuspendedListComponent implements OnInit {
url = 'https://intercert-node-git-main-intercert2025s-projects.vercel.app/api/company-data/invalid';
  @Input() client: any;
  @Input() mobile:any;
  baseUrl = environment.baseUrl;

   trainingData: any;
  certificateNo: string = '';
  constructor(private http: HttpService, private httpClient: HttpClient) {}

ngOnInit() {
  this.httpClient.get(this.url).subscribe(
    (res: any) => {
      if (!res || (Array.isArray(res) && res.length === 0)) {
        console.log('No data found');
        this.trainingData = null; 
      } else {
        this.trainingData = res;
        console.log(this.trainingData)
      }
    },
    error => {
      console.log('API error:', error);
      this.trainingData = null;
    }
  );
}



}
