import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import intlTelInput from 'intl-tel-input';
import { Router } from '@angular/router';
import { RecaptchaService } from 'src/app/service/recaptcha.service';

declare const grecaptcha: any;


@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class ContactFormComponent implements OnInit, AfterViewInit {
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;

  contactForm: FormGroup;
  responseData: any;
  contactFormUrl = '/MainContactForm_api';
  addressListUrl = '/ContactAddress_api';
  addressData: any;
  safeMapUrl!: SafeResourceUrl;
  groupedContacts: { type: string; values: string[] }[] = [];

  iti: any;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpService,
    private matSnackBar: MatSnackBar,
    private sanitizer: DomSanitizer,
    private readonly router: Router,
    private readonly recaptcha: RecaptchaService

  ) {
    this.contactForm = this.fb.group({
      f_name: ['', Validators.required],
      l_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      phone: ['', Validators.required],
      message: [''],
      captcha: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAddress();
  }

ngAfterViewInit(): void {
  const input = this.phoneInput.nativeElement;

  const itiInstance = intlTelInput(input, {
    initialCountry: 'in',
    separateDialCode: true,
    utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
  });

  itiInstance.promise.then(() => {
    this.iti = itiInstance;

    const dialCode = this.iti.getSelectedCountryData()?.dialCode;
    this.contactForm.patchValue({ phone: '' });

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

const tryRenderCaptcha = () => {
  const container = document.querySelector('.g-recaptcha');
  if (container && typeof grecaptcha !== 'undefined') {
    grecaptcha.render(container, {
      sitekey: '6LdmULQrAAAAAIEdfbuA40l7d5asVQC9OtpJVtH8',
      callback: (token: string) => {
        // ✅ Save token in your form whenever captcha is solved
        this.contactForm.patchValue({ captcha: token });
      },
      'expired-callback': () => {
        this.contactForm.patchValue({ captcha: '' });
      }
    });
  } else {
    setTimeout(tryRenderCaptcha, 500);
  }
};

  tryRenderCaptcha();
}


  loadAddress() {
    this.http.get(this.addressListUrl).subscribe(response => {
      this.addressData = response;
      this.groupedContacts = [];
      const contactList = this.addressData[0]?.contactaddress_lists || [];

      const phoneNumbers: string[] = [];
      const emails: string[] = [];

      contactList.forEach((contact: any) => {
        if (contact.title.includes('(')) {
          phoneNumbers.push(contact.title);
        } else if (contact.title.includes('@')) {
          emails.push(contact.title);
        }
      });

      if (phoneNumbers.length) {
        this.groupedContacts.push({ type: 'phone', values: phoneNumbers });
      }

      emails.forEach(email => {
        this.groupedContacts.push({ type: 'email', values: [email] });
      });

      if (this.addressData[0]?.map_url) {
        this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.addressData[0].map_url);
      }
    });
  }

  onSubmit(): void {
  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    this.matSnackBar.open('Please fill all required fields correctly', 'Ok', {
      horizontalPosition: 'center',
      duration: 4000,
    });
    return;
  }

  // Get the recaptcha response from DOM


  const recaptchaToken = this.contactForm.value.captcha;

  if (!recaptchaToken) {
    this.matSnackBar.open('Please verify reCAPTCHA', 'Close', {
      duration: 4000,
      horizontalPosition: 'center',
    });
    return;
  }

  this.loading = true;

  const dialCodeElement = document.querySelector('.iti__selected-dial-code');
  const dialCode = dialCodeElement ? dialCodeElement.textContent?.trim() : '';
  const rawPhone = this.contactForm.value.phone;
  const fullPhone = `${dialCode} ${rawPhone}`;

  const formData = {
    ...this.contactForm.getRawValue(),
    phone: fullPhone,
    captchaToken: recaptchaToken
  };

  this.http.post(this.contactFormUrl, formData).subscribe({
    next: response => {
      this.responseData = response;
      this.loading = false;
      this.contactForm.reset();
      this.router.navigate(['/thank-you']);
    },
    error: () => {
      this.loading = false;
      this.matSnackBar.open('Submission failed. Please try again.', 'Close', {
        duration: 4000,
        horizontalPosition: 'center',
      });
    }
  });
}

}
