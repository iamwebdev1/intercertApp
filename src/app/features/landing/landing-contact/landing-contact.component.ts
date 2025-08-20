import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild
} from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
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
      query: ['', Validators.required]
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    const input = this.phoneInput.nativeElement;

    this.iti = intlTelInput(input, {
      initialCountry: 'in',
      separateDialCode: true,
      utilsScript:
        'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    // On input: allow only digits
    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.contactForm.patchValue({ phone: cleaned });
    });

    // On country change: keep digits only
    input.addEventListener('countrychange', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.contactForm.patchValue({ phone: cleaned });
    });

    // Fix wrapper styling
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

    this.loading = true;

    // Get dial code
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
      message: "From Landing page: "+this.contactForm.value.query
    };

    this.http.post(this.landingFormUrl, formData).subscribe({
      next: response => {
        this.responseData = response;
        this.loading = false;
        this.contactForm.reset();
        this.router.navigate(['/thank-you']);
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
