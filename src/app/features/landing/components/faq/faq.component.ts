import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environment/environment'; // adjust path if needed

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent implements OnInit {
  faqs: any[] = [];
  mainUrl = environment.baseUrl; 

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>(`${this.mainUrl}/faqs/`)
      .subscribe((data) => {
        this.faqs = data.map(f => ({ ...f, open: false }));
      });
  }

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
