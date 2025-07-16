import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-training-form',
  templateUrl: './training-form.component.html',
  styleUrls: ['./training-form.component.scss'],
})
export class TrainingFormComponent {
  url = `${environment.baseUrl}/api/training-verification`;
  
  trainingData: any;
  certificateNo: string = '';

  constructor(private http: HttpService, private httpClient: HttpClient) {}
onSubmit() {
  if (!this.certificateNo) {
    alert('Please enter a Registration Number');
    return;
  }
  this.httpClient.get(`${this.url}/${this.certificateNo}`).subscribe(
    (response: any) => {
      if (!response || (Array.isArray(response) && response.length === 0)) {
        this.trainingData = null;  // no data found
      } else {
        this.trainingData = response;
      }
    },
    (error) => {
      console.error('API error:', error);
      this.trainingData = null;  // error treated as no data found
    }
  );
}
}


