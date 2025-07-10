import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.scss']
})
export class NewsletterComponent {
  email: string = '';
  isUnsubscribing = false;
  API_BASE = environment.baseUrl

  constructor(private http: HttpClient) {}

  loading = false;

onSubscribe() {
  if (!this.email) return;

  this.loading = true;

  this.http.post(`${this.API_BASE}/subscribe_api/`, { email: this.email }).subscribe({
    next: () => {
      alert('Subscribed successfully!');
      this.email = '';
      this.loading = false;
    },
    error: () => {
      alert('Error subscribing.');
      this.loading = false;
    }
  });
}


  onUnsubscribe() {
    this.http.post(`${this.API_BASE}/unsubscribe/`, { email: this.email })
      .subscribe({
        next: () => alert('Unsubscribed successfully!'),
        error: () => alert('Email not found or already unsubscribed.')
      });
  }

  toggleMode() {
    this.isUnsubscribing = !this.isUnsubscribing;
  }
}
