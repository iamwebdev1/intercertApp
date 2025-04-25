import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Country {
  code: string;
  name: string;
  digits: number;
  pattern: string;
}

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class ContactFormComponent implements OnInit {
  contactForm: FormGroup;
  responseData: any;
  contactFormUrl = '/MainContactForm_api';
  addressListUrl = '/ContactAddress_api';
  addressData: any;
  safeMapUrl!: SafeResourceUrl;
  groupedContacts: { type: string; values: string[] }[] = [];
  selectedCountry: Country | null = null;
  
  countries: Country[] = [
    { code: '+1', name: 'United States', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+44', name: 'United Kingdom', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+91', name: 'India', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+971', name: 'UAE', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+61', name: 'Australia', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+86', name: 'China', digits: 11, pattern: '^[0-9]{11}$' },
    { code: '+33', name: 'France', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+49', name: 'Germany', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+81', name: 'Japan', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+82', name: 'South Korea', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+55', name: 'Brazil', digits: 11, pattern: '^[0-9]{11}$' },
    { code: '+52', name: 'Mexico', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+34', name: 'Spain', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+39', name: 'Italy', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+31', name: 'Netherlands', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+41', name: 'Switzerland', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+46', name: 'Sweden', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+47', name: 'Norway', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+45', name: 'Denmark', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+358', name: 'Finland', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+32', name: 'Belgium', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+43', name: 'Austria', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+353', name: 'Ireland', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+351', name: 'Portugal', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+420', name: 'Czech Republic', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+48', name: 'Poland', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+36', name: 'Hungary', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+380', name: 'Ukraine', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+7', name: 'Russia', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+966', name: 'Saudi Arabia', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+20', name: 'Egypt', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+27', name: 'South Africa', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+234', name: 'Nigeria', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+254', name: 'Kenya', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+60', name: 'Malaysia', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+65', name: 'Singapore', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+66', name: 'Thailand', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+84', name: 'Vietnam', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+62', name: 'Indonesia', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+63', name: 'Philippines', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+64', name: 'New Zealand', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+90', name: 'Turkey', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+98', name: 'Iran', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+92', name: 'Pakistan', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+880', name: 'Bangladesh', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+94', name: 'Sri Lanka', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+95', name: 'Myanmar', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+855', name: 'Cambodia', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+856', name: 'Laos', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+977', name: 'Nepal', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+93', name: 'Afghanistan', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+964', name: 'Iraq', digits: 10, pattern: '^[0-9]{10}$' },
    { code: '+962', name: 'Jordan', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+961', name: 'Lebanon', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+972', name: 'Israel', digits: 9, pattern: '^[0-9]{9}$' },
    { code: '+974', name: 'Qatar', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+968', name: 'Oman', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+965', name: 'Kuwait', digits: 8, pattern: '^[0-9]{8}$' },
    { code: '+973', name: 'Bahrain', digits: 8, pattern: '^[0-9]{8}$' }
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpService,
    private matSnackBar: MatSnackBar,
    private sanitizer: DomSanitizer
  ) {
    this.contactForm = this.fb.group({
      f_name: ['', Validators.required],
      l_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      countryCode: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      message: ['']
    });
  }

  ngOnInit(): void {
    this.contactForm.get('countryCode')?.valueChanges.subscribe(code => {
      this.updatePhoneValidation();
    });
    this.loadAddress();
  }

  updatePhoneValidation(): void {
    const country = this.countries.find(c => c.code === this.contactForm.get('countryCode')?.value);
    if (country) {
      this.selectedCountry = country;
      const phoneControl = this.contactForm.get('phone');
      if (phoneControl) {
        phoneControl.setValidators([
          Validators.required,
          Validators.pattern(country.pattern)
        ]);
        phoneControl.updateValueAndValidity();
      }
    }
  }

  onPhoneInput(event: any): void {
    const input = event.target.value;
    // Remove any non-numeric characters
    const numericValue = input.replace(/[^0-9]/g, '');
    // Update the form control value
    this.contactForm.get('phone')?.setValue(numericValue, { emitEvent: false });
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
    if (this.contactForm.valid) {
      const formData = {
        ...this.contactForm.getRawValue(),
        // Combine country code with phone number
        phone: `${this.contactForm.value.countryCode} ${this.contactForm.value.phone}`
      };

      this.http.post(this.contactFormUrl, formData).subscribe(response => {
        this.responseData = response;
        this.matSnackBar.open('Thank you for Enquiring! Our team will contact you shortly', 'Ok', {
          horizontalPosition: 'center',
          duration: 4000,
        });
        this.contactForm.reset({
          countryCode: '+91' // Reset to default country
        });
      });
    } else if (this.contactForm.status === 'INVALID') {
      this.contactForm.markAllAsTouched();
      this.matSnackBar.open('Please fill all required fields correctly', 'Ok', {
        horizontalPosition: 'center',
        duration: 4000,
      });
    }
  }
}
