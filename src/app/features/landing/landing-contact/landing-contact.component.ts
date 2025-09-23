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
import { RecaptchaService } from 'src/app/service/recaptcha.service';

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
    private fb: FormBuilder,
    private http: HttpService,
    private snackBar: MatSnackBar,
    private router: Router,
    private recaptchaService: RecaptchaService
  ) {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: [''], // optional
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      phone: ['', Validators.required],
      query: ['', Validators.required],
      recaptcha: ['', Validators.required],
      lead_source: ['Paid Ads']
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.setupPhoneInput();

    // Delay until Angular renders the DOM
    setTimeout(() => {
      this.recaptchaService.loadV2('.g-recaptcha', (token: string) => {
        this.contactForm.patchValue({ recaptcha: token });
      });
    }, 0);
  }

  private setupPhoneInput(): void {
    const input = this.phoneInput.nativeElement;

    this.iti = intlTelInput(input, {
      initialCountry: 'in',
      separateDialCode: true,
      utilsScript:
        'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.contactForm.patchValue({ phone: cleaned });
    });

    input.addEventListener('countrychange', () => {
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
        duration: 4000
      });
      return;
    }

    if (!this.contactForm.value.recaptcha) {
      this.snackBar.open('Please verify the captcha first', 'Ok', {
        horizontalPosition: 'center',
        duration: 3000
      });
      return;
    }

    this.loading = true;

    const dialCodeElement = document.querySelector('.iti__selected-dial-code');
    const dialCode = dialCodeElement ? dialCodeElement.textContent?.trim() : '';
    const rawPhone = this.contactForm.value.phone;
    const fullPhone = `${dialCode} ${rawPhone}`;

    const formData = {
      f_name: this.contactForm.value.firstName,
      l_name: this.contactForm.value.lastName || 'NULL',
      email: this.contactForm.value.email,
      service: this.contactForm.value.service,
      phone: fullPhone,
      message: 'From Landing page: ' + this.contactForm.value.query,
      captchaToken: this.contactForm.value.recaptcha,
      lead_source: this.contactForm.value.lead_source || 'Paid Ads'
    };

    this.http.post(this.landingFormUrl, formData).subscribe({
      next: response => {
        this.responseData = response;
        this.loading = false;
        this.contactForm.reset();

        // 🔹 Push GTM event
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({
          event: 'formSubmissionSuccess',
          formName: 'Landing Contact Form'
        });
        console.log('✅ GTM event pushed: formSubmissionSuccess');
        // 🔹 Hard redirect with small delay so GTM picks up event
        setTimeout(() => {
          window.location.href = '/thank-you';
        }, 300);
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Submission failed. Please try again.', 'Close', {
          duration: 4000,
          horizontalPosition: 'center'
        });
      }
    });
  }
}
