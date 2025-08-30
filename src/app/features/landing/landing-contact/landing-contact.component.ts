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

declare const grecaptcha: any;

@Component({
  selector: 'app-landing-contact',
  templateUrl: './landing-contact.component.html',
  styleUrls: ['./landing-contact.component.scss']
})
export class LandingContactComponent implements OnInit, AfterViewInit {
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;

  contactForm: FormGroup;
  intlPhone: any;
  isSubmitting = false;
  apiResponse: any;

  endpointUrl = '/MainContactForm_api';

  constructor(
    private fb: FormBuilder,
    private http: HttpService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: [''], // optional
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      phone: ['', Validators.required],
      query: ['', Validators.required],
      recaptcha: ['', Validators.required]
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    const inputEl = this.phoneInput.nativeElement;

    this.intlPhone = intlTelInput(inputEl, {
      initialCountry: 'in',
      separateDialCode: true,
      utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    // ✅ Common function for phone update
    const updatePhone = () => {
      const cleaned = inputEl.value.replace(/\D/g, '').slice(0, 15);
      this.contactForm.patchValue({ phone: cleaned });
    };

    inputEl.addEventListener('input', updatePhone);
    inputEl.addEventListener('countrychange', updatePhone);

    const parentWrapper = inputEl.parentElement;
    if (parentWrapper?.classList.contains('iti')) {
      parentWrapper.style.width = '100%';
      parentWrapper.style.display = 'block';
    }

    this.renderCaptcha();
  }

  private renderCaptcha(): void {
    const attemptRender = () => {
      const captchaBox = document.querySelector('.g-recaptcha');
      if (captchaBox && typeof grecaptcha !== 'undefined') {
        grecaptcha.render(captchaBox, {
          sitekey: '6LdmULQrAAAAAIEdfbuA40l7d5asVQC9OtpJVtH8',
          callback: (token: string) => this.contactForm.patchValue({ recaptcha: token }),
          'expired-callback': () => this.contactForm.patchValue({ recaptcha: '' })
        });
      } else {
        setTimeout(attemptRender, 500);
      }
    };
    attemptRender();
  }

  submitForm(): void {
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

    this.isSubmitting = true;

    const dialCodeEl = document.querySelector('.iti__selected-dial-code');
    const dialCode = dialCodeEl ? dialCodeEl.textContent?.trim() : '';
    const phoneValue = this.contactForm.value.phone;
    const formattedPhone = `${dialCode} ${phoneValue}`;

    const payload = {
      f_name: this.contactForm.value.firstName,
      l_name: this.contactForm.value.lastName || 'NULL',
      email: this.contactForm.value.email,
      service: this.contactForm.value.service,
      phone: formattedPhone,
      message: 'From Landing page: ' + this.contactForm.value.query,
      captchaToken: this.contactForm.value.recaptcha
    };

    this.http.post(this.endpointUrl, payload).subscribe({
      next: res => {
        this.apiResponse = res;
        this.isSubmitting = false;
        this.contactForm.reset();
        this.router.navigate(['/thank-you']);
      },
      error: () => {
        this.isSubmitting = false;
        this.snackBar.open('Submission failed. Please try again.', 'Close', {
          duration: 4000,
          horizontalPosition: 'center'
        });
      }
    });
  }
}
