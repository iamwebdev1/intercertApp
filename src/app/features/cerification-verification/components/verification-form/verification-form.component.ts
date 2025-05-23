import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-verification-form',
  templateUrl: './verification-form.component.html',
  styleUrls: ['./verification-form.component.scss']
})
export class VerificationFormComponent {
 url = 'https://intercert-node-git-main-intercert2025s-projects.vercel.app/api/company-verification';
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
      console.log('trainingData:', this.trainingData);
    },
    (error) => {
      console.error('API error:', error);
      this.trainingData = null;
    }
  );
}
}



