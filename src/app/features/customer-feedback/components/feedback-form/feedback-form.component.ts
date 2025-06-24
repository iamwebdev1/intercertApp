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

  feedbackFormUrl = '/CustomerFeedbackForm_api';
  feedbackForm!: FormGroup;
  responseData: any;
  iti: any; // Using 'any' to safely handle type conflict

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
    const itiInstance = intlTelInput(this.phoneInput.nativeElement, {
      initialCountry: 'in',
      separateDialCode: true,
      utilsScript:
        'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    // Wait for utils to load before using iti
    itiInstance.promise.then(() => {
      this.iti = itiInstance;
    });

      input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 10);
    this.feedbackForm.patchValue({ phone: input.value });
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

    // Get full phone number (with country code)
    const fullPhone = this.iti?.getNumber() || '';

    // Update phone field in the form
    this.feedbackForm.patchValue({ phone: fullPhone });

    // Submit the form
    this.http.post(this.feedbackFormUrl, this.feedbackForm.getRawValue()).subscribe(response => {
      this.responseData = response;
      this.matSnackbar.open(
        'Thank you for your valuable feedback! Our team will work on it.',
        'Ok',
        {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 10000,
        }
      );
      this.feedbackForm.reset();
    });
  }
}
