import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-detail-for-issue',
  templateUrl: './detail-for-issue.component.html',
  styleUrls: ['./detail-for-issue.component.scss']
})
export class DetailForIssueComponent {
  url = '/DetailsForIssuing_api'
  data: any;

  constructor(private http: HttpService) { }

  ngOnInit() {
    this.loadDetailForIssue()
  }


  loadDetailForIssue() {
    this.http.get(this.url).subscribe(response => {
      this.data = response;
    })
  }


}
