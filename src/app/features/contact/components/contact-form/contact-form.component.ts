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
    private router: Router
  ) {
    this.contactForm = this.fb.group({
      f_name: ['', Validators.required],
      l_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      phone: ['', Validators.required],
      message: ['']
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
      utilsScript:
        'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    itiInstance.promise.then(() => {
      this.iti = itiInstance;

      // Patch initial dial code
      const dialCode = this.iti.getSelectedCountryData()?.dialCode;
      this.contactForm.patchValue({ phone: '' });

      // Update dial code on country change
      input.addEventListener('countrychange', () => {
        const newDialCode = this.iti.getSelectedCountryData()?.dialCode;
        this.contactForm.patchValue({ phone: '' }); // Clear input on country change
      });
    });

    // On input: allow only digits
    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.contactForm.patchValue({ phone: cleaned });
    });

    // Optional: fix styling
    const wrapper = input.parentElement;
    if (wrapper?.classList.contains('iti')) {
      wrapper.style.width = '100%';
      wrapper.style.display = 'block';
    }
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

  this.loading = true; // Start loader

  const dialCodeElement = document.querySelector('.iti__selected-dial-code');
  const dialCode = dialCodeElement ? dialCodeElement.textContent?.trim() : '';
  const rawPhone = this.contactForm.value.phone;
  const fullPhone = `${dialCode} ${rawPhone}`;

  const formData = {
    ...this.contactForm.getRawValue(),
    phone: fullPhone
  };

  this.http.post(this.contactFormUrl, formData).subscribe({
    next: response => {
      this.responseData = response;
      this.loading = false; // Stop loader
      this.contactForm.reset();
      this.router.navigate(['/thank-you']);
    },
    error: () => {
      this.loading = false; // Stop loader on error
      this.matSnackBar.open('Submission failed. Please try again.', 'Close', {
        duration: 4000,
        horizontalPosition: 'center',
      });
    }
  });
}

}
