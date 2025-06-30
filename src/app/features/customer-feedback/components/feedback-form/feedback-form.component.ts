import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  OnInit
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpService } from 'src/app/service/http.service';
import intlTelInput from 'intl-tel-input';

@Component({
  selector: 'app-feedback-form',
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.scss']
})
export class FeedbackFormComponent implements OnInit, AfterViewInit {
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;
  @ViewChild('dialCodeDiv', { static: false }) dialCodeDiv!: ElementRef;


  feedbackFormUrl = '/CustomerFeedbackForm_api';
  feedbackForm!: FormGroup;
  responseData: any;
  iti: any; // Using 'any' to safely handle type conflict
  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpService,
    private matSnackbar: MatSnackBar
  ) {}

  ngOnInit() {
    this.buildForm();
  }

ngAfterViewInit(): void {
  const input = this.phoneInput.nativeElement;

  const itiInstance = intlTelInput(input, {
    initialCountry: 'in',
    separateDialCode: true,
    utilsScript:
      'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
  });

  // ✅ Only after intlTelInput is ready
  itiInstance.promise.then(() => {
    this.iti = itiInstance;

    // ✅ Set the initial country code here
    const dialCode = this.iti.getSelectedCountryData()?.dialCode;
    this.feedbackForm.patchValue({ countryCode: `+${dialCode}` });

    // ✅ Update on country change too
    input.addEventListener('countrychange', () => {
      const newDialCode = this.iti.getSelectedCountryData()?.dialCode;
      this.feedbackForm.patchValue({ countryCode: `+${newDialCode}` });
    });
  });

  // Handle number input
  input.addEventListener('input', () => {
    const cleaned = input.value.replace(/\D/g, '').slice(0, 10);
    this.feedbackForm.patchValue({ phone: cleaned });
  });
   const wrapper = this.phoneInput.nativeElement.parentElement;
  if (wrapper?.classList.contains('iti')) {
    wrapper.style.width = '100%';
    wrapper.style.display = 'block';
    wrapper.style.position = 'relative';
    wrapper.style.marginTop = '0';
  }
}

  buildForm() {
    this.feedbackForm = this.formBuilder.group({
      company_name: ['', Validators.required],
      contact_name: ['', Validators.required],
      address: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      // iti: ['', Validators.required], 
      phone: ['', Validators.required], // Value will be patched on submit
      assessment_date: ['', Validators.required],
      assessment_standard: ['', Validators.required],
      business_activities: ['', Validators.required],
      assessment_type: ['', Validators.required],
      lead_assessor_name: ['', Validators.required],
      assessment_team_members: ['', Validators.required],
      feedback_assessment_team: ['', Validators.required],
      feedback_for_intercert: ['', Validators.required],
      remarks: [''],
    });
  }

onSubmit() {
  if (this.feedbackForm.invalid) {
    this.feedbackForm.markAllAsTouched();
    this.matSnackbar.open('Please fill all the required fields', 'Ok', {
      horizontalPosition: 'center',
      verticalPosition: 'top',
      duration: 2000,
    });
    return;
  }

  // Show loader
  this.isLoading = true;

  // Get dial code dynamically
  const dialCodeElement = document.querySelector('.iti__selected-dial-code');
  const dialCode = dialCodeElement ? dialCodeElement.textContent?.trim() : '';

  const rawPhone = this.feedbackForm.value.phone;
  const fullPhone = `${dialCode} ${rawPhone}`;
  this.feedbackForm.patchValue({ phone: fullPhone });

  this.http.post(this.feedbackFormUrl, this.feedbackForm.getRawValue()).subscribe({
    next: (response) => {
      this.responseData = response;
      this.matSnackbar.open(
        'Thank you for your valuable feedback! Redirecting...',
        'Ok',
        {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 4000,
        }
      );

      // ✅ Reset form and navigate
      this.feedbackForm.reset();
      setTimeout(() => {
        this.isLoading = false;
        window.location.href = '/thank-you'; // ← update this route if your thank-you page has a different route
      }, 2000);
    },
    error: (error) => {
      this.isLoading = false;
      this.matSnackbar.open('Submission failed. Please try again.', 'Ok', {
        horizontalPosition: 'center',
        verticalPosition: 'top',
        duration: 3000,
      });
    }
  });
}


}