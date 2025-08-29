// sonarignore:start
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

// 👇 declare reCAPTCHA globally (outside class)
declare const grecaptcha: any;

@Component({
  selector: 'app-feedback-form',
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.scss']
})
export class FeedbackFormComponent implements OnInit, AfterViewInit {
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;

  feedbackFormUrl = '/CustomerFeedbackForm_api';
  feedbackForm!: FormGroup;
  responseData: any;
  iti: any;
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

    itiInstance.promise.then(() => {
      this.iti = itiInstance;
      const dialCode = this.iti.getSelectedCountryData()?.dialCode;
      this.feedbackForm.patchValue({ countryCode: `+${dialCode}` });

      input.addEventListener('countrychange', () => {
        const newDialCode = this.iti.getSelectedCountryData()?.dialCode;
        this.feedbackForm.patchValue({ countryCode: `+${newDialCode}` });
      });
    });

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

    // ✅ reCAPTCHA render
    const tryRenderCaptcha = () => {
      const container = document.querySelector('.g-recaptcha');
      if (container && typeof grecaptcha !== 'undefined') {
        grecaptcha.render(container, {
          sitekey: '6LdmULQrAAAAAIEdfbuA40l7d5asVQC9OtpJVtH8'
        });
      } else {
        setTimeout(tryRenderCaptcha, 500);
      }
    };
    tryRenderCaptcha();
  }

  buildForm() {
    this.feedbackForm = this.formBuilder.group({
      company_name: ['', Validators.required],
      contact_name: ['', Validators.required],
      address: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      assessment_date: ['', Validators.required],
      assessment_standard: ['', Validators.required],
      business_activities: ['', Validators.required],
      assessment_type: ['', Validators.required],
      lead_assessor_name: ['', Validators.required],
      assessment_team_members: ['', Validators.required],
      feedback_assessment_team: ['', Validators.required],
      feedback_for_intercert: ['', Validators.required],
      remarks: [''],
      recaptcha: [''] // ✅ add recaptcha field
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

    // ✅ get token
    const recaptchaToken = (document.getElementById("g-recaptcha-response") as HTMLInputElement)?.value;
    if (!recaptchaToken) {
      this.matSnackbar.open('Please verify reCAPTCHA', 'Ok', {
        horizontalPosition: 'center',
        verticalPosition: 'top',
        duration: 3000,
      });
      return;
    }

    this.isLoading = true;

    const dialCodeElement = document.querySelector('.iti__selected-dial-code');
    const dialCode = dialCodeElement ? dialCodeElement.textContent?.trim() : '';

    const rawPhone = this.feedbackForm.value.phone;
    const fullPhone = `${dialCode} ${rawPhone}`;
    this.feedbackForm.patchValue({
      phone: fullPhone,
      recaptcha: recaptchaToken // ✅ attach to payload
    });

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
        this.feedbackForm.reset();
        setTimeout(() => {
          this.isLoading = false;
          window.location.href = '/thank-you';
        }, 2000);
      },
      error: () => {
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
// sonarignore:end