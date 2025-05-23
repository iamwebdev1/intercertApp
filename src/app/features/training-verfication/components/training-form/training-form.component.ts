import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-training-form',
  templateUrl: './training-form.component.html',
  styleUrls: ['./training-form.component.scss'],
})
export class TrainingFormComponent {
  url = 'https://intercert-node-git-main-intercert2025s-projects.vercel.app/api/training-verification';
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
        this.trainingData = response;
        console.log(this.trainingData)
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


