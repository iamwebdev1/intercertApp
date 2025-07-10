import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environment/environment';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-unsubscribe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './unsubscribe.component.html',
  styleUrls: ['./unsubscribe.component.scss']
})
export class UnsubscribeComponent implements OnInit {
  token: string = '';
  statusMessage: string = '';
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get('token') || '';
    if (this.token) {
      this.unsubscribeUser();
    } else {
      this.statusMessage = 'Invalid unsubscribe link.';
      this.loading = false;
      this.cdr.detectChanges(); // trigger change
    }
  }

  unsubscribeUser(): void {
    this.http.post(`${environment.baseUrl}/api/newsletter/unsubscribe/`, { token: this.token })
      .subscribe({
        next: (res: any) => {
          this.statusMessage = res.message || 'You have been unsubscribed successfully.';
          this.loading = false;
          this.cdr.detectChanges(); // trigger change
        },
        error: (err) => {
          this.statusMessage = err.error?.message || 'Unsubscribe failed. Try again later.';
          this.loading = false;
          this.cdr.detectChanges(); // trigger change
        }
      });
  }
}
