import { Component } from '@angular/core';
import { HttpService } from 'src/app/service/http.service';


@Component({
  selector: 'app-accreditation-list',
  templateUrl: './accreditation-list.component.html',
  styleUrls: ['./accreditation-list.component.scss']
})
export class AccreditationListComponent {


  url = '/AccreditationsCertificate_api';
  data: any;

  constructor(private http: HttpService) {}

  ngOnInit() {
    this.loadisoSection();
  }

  loadisoSection() {
    this.http.get(this.url).subscribe({
      next: (response) => {
        this.data = response;
        console.log('Test Section Data:', this.data);
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }
}
