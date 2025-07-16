import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-verification-form',
  templateUrl: './verification-form.component.html',
  styleUrls: ['./verification-form.component.scss']
})
export class VerificationFormComponent {
 url = `${environment.baseUrl}/api/company-verification`;
 
 

//  https://intercert-node-git-main-intercert2025s-projects.vercel.app
 
 trainingData: any;
  certificateNo: string = '';
  constructor(private http: HttpService, private httpClient: HttpClient, ) {}

onSubmit() {
  if (!this.certificateNo) {
    alert('Please enter a Registration Number');
    return;
  }


  this.httpClient.get(`${this.url}/${this.certificateNo}`).subscribe(
    (response: any) => {
       if (!response || (Array.isArray(response) && response.length === 0)) {
      this.trainingData = null;
    } else {
      this.trainingData = response;
    }
    },
    (error) => {
      console.error('API error:', error);
      this.trainingData = null;
    }
  );
}
}



