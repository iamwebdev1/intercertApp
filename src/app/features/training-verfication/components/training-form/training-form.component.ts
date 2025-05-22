import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-training-form',
  templateUrl: './training-form.component.html',
  styleUrls: ['./training-form.component.scss'],
})
export class TrainingFormComponent {
  url = '/NewCertifcation_verfication_api';
  trainingData: any[] = [];
  certificateNo: string = '';

  constructor(private http: HttpService) {}

  onSubmit() {
    if (!this.certificateNo) {
      alert('Please enter a Registration Number');
      return;
    }

    this.http.get(`${this.url}?certificate_no=${this.certificateNo}`).subscribe(
      (response: any) => {
        // If API returns an array of results
        this.trainingData = response;
        if (this.trainingData.length === 0) {
          console.log('No matching certificate found.');
        } else {
          console.log(this.trainingData);
        }
      },
      (error) => {
        console.error('API error:', error);
        this.trainingData = [];
      }
    );
  }
}


