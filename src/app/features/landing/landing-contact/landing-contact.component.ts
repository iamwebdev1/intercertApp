import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import intlTelInput from 'intl-tel-input';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-contact',
  templateUrl: './landing-contact.component.html',
  styleUrls: ['./landing-contact.component.scss']
})
export class LandingContactComponent implements OnInit, AfterViewInit {
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;

  contactForm: FormGroup;
  iti: any;
  loading = false;
  responseData: any;

  landingFormUrl = '/MainContactForm_api';

  constructor(
    private readonly fb: FormBuilder,
    private readonly http: HttpService,
    private readonly snackBar: MatSnackBar,
    private readonly router: Router
  ) {
    this.contactForm = this.fb.group({
      firstName: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(30),
          Validators.pattern(/^[A-Za-z]+$/) // only alphabets
        ]
      ],
      lastName: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(30),
          Validators.pattern(/^[A-Za-z]+$/)
        ]
      ],
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\d{7,15}$/)
        ]
      ],
      query: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500) // avoid very long spam
        ]
      ]
    });
  }

  ngOnInit(): void {
    // TODO: sonar logic will fix here
  }

  ngAfterViewInit(): void {
    const input = this.phoneInput.nativeElement;

    const itiInstance = intlTelInput(input, {
      initialCountry: 'in',
      separateDialCode: true,
      utilsScript:
        'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    itiInstance.promise.then(() => {
      this.iti = itiInstance;
      input.addEventListener('countrychange', () => {
        this.contactForm.patchValue({ phone: '' });
      });
    });

    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.contactForm.patchValue({ phone: cleaned });
    });

    const wrapper = input.parentElement;
    if (wrapper?.classList.contains('iti')) {
      wrapper.style.width = '100%';
      wrapper.style.display = 'block';
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.snackBar.open('Please fill all required fields correctly', 'Ok', {
        horizontalPosition: 'center',
        duration: 4000,
      });
      return;
    }

    this.loading = true;

    const dialCode = this.iti?.getSelectedCountryData()?.dialCode
      ? `+${this.iti.getSelectedCountryData().dialCode}`
      : '';

    const rawPhone = this.contactForm.value.phone;
    const fullPhone = `${dialCode} ${rawPhone}`;

    const formData = {
      f_name: this.contactForm.value.firstName,
      l_name: this.contactForm.value.lastName,
      email: this.contactForm.value.email,
      service: this.contactForm.value.service,
      phone: fullPhone,
      message: this.contactForm.value.query,
    };

    this.http.post(this.landingFormUrl, formData).subscribe({
      next: (response) => {
        this.responseData = response;
        this.loading = false;
        this.contactForm.reset();
        this.router.navigate(['/thank-you']);
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Submission failed. Please try again.', 'Close', {
          duration: 4000,
          horizontalPosition: 'center',
        });
      }
    });
  }
}
