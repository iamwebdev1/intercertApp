// sonarignore:start
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import {ElementRef, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import intlTelInput from 'intl-tel-input';

declare const grecaptcha: any;


@Component({
  selector: 'app-career-form',
  templateUrl: './career-form.component.html',
  styleUrls: ['./career-form.component.scss']
})
export class CareerFormComponent implements OnInit, AfterViewInit{
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;
  iti: any;

  careerForm!: FormGroup;
  responseData: any;
  careerFormUrl = '/CareerForm_api'
  selectedFile: File | null = null;
  errorMessage: any;

  constructor(private router: Router, private formBuild: FormBuilder, private http: HttpService, private matSnackBar: MatSnackBar) { }


  ngOnInit() {
    this.buildForm()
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
    this.careerForm.patchValue({ phone: '' });

    input.addEventListener('countrychange', () => {
      this.careerForm.patchValue({ phone: '' });
    });
  });

  input.addEventListener('input', () => {
    const cleaned = input.value.replace(/\D/g, '').slice(0, 10);
    this.careerForm.patchValue({ phone: cleaned });
  });

  const wrapper = this.phoneInput.nativeElement.parentElement;
  if (wrapper?.classList.contains('iti')) {
    wrapper.style.width = '100%';
    wrapper.style.display = 'block';
    wrapper.style.position = 'relative';
    wrapper.style.marginTop = '0';
  }

  // ✅ reCAPTCHA render fix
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
    this.careerForm = this.formBuild.group({
      file: [null, Validators.required],
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      residentaddress1: ['', Validators.required],
      residentaddress2: [''],
      email: ['', Validators.required],
      job_title: ['', Validators.required],
      qualification: ['', Validators.required],
    })
  }
  onFileChange(event: any): void {
    const fileInput = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length > 0) {
      const file = fileInput.files[0];

      // Validate file size
      if (file.size > 2 * 1024 * 1024) {
        alert('File size should be less than 2MB');
        this.careerForm.patchValue({ file: null });
        return;
      }

      // Validate file type
      const
        allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocumentwordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        alert('Only PDF files are allowed');
        this.careerForm.patchValue({ file: null });
        return;
      }
      this.careerForm.patchValue({ file: file });
    }
  }
  onPhoneInput(event: any): void {
  const input = event.target.value.replace(/\D/g, '');
  this.careerForm.get('phone')?.setValue(input, { emitEvent: false });
}


  onSubmit() {
  if (this.careerForm.invalid) {
    this.careerForm.markAllAsTouched();
    this.matSnackBar.open('Please fill all the required fields', 'Ok', {
      horizontalPosition: 'center',
      duration: 2000,
    });
    return;
  }

  // ✅ Check reCAPTCHA
  const recaptchaToken = (document.getElementById("g-recaptcha-response") as HTMLInputElement)?.value;
  if (!recaptchaToken) {
    this.matSnackBar.open('Please verify reCAPTCHA', 'Ok', {
      horizontalPosition: 'center',
      duration: 2000,
    });
    return;
  }

  if (this.careerForm.value.file) {
    const file = this.careerForm.value.file;
    if (file.size > 2 * 1024 * 1024) {
      alert('File size should be less than 2MB');
      return;
    }
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      alert('Only PDF, DOC, and DOCX files are allowed');
      return;
    }
  }

  const formData = new FormData();
  formData.append('first_name', this.careerForm.value.first_name);
  formData.append('last_name', this.careerForm.value.last_name);

  const dialCode = document.querySelector('.iti__selected-dial-code')?.textContent?.trim() || '';
  formData.append('phone', `${dialCode} ${this.careerForm.value.phone}`);
  formData.append('email', this.careerForm.value.email);
  formData.append('address', this.careerForm.value.address);
  formData.append('residentaddress1', this.careerForm.value.residentaddress1);
  formData.append('residentaddress2', this.careerForm.value.residentaddress2);
  formData.append('job_title', this.careerForm.value.job_title);
  formData.append('qualification', this.careerForm.value.qualification);
  formData.append('file', this.careerForm.value.file);

  // ✅ Append recaptcha token
  formData.append('captchaToken', recaptchaToken);

  this.http.post(this.careerFormUrl, formData).subscribe({
    next: (response) => {
      this.responseData = response;
      this.matSnackBar.open(
        'Thank you for Enquiring!, Our team will contact you shortly',
        'Ok',
        { horizontalPosition: 'center', duration: 2000 }
      );
      this.careerForm.reset();
      this.router.navigate(['./careers']);
      window.scrollTo(0, 0);
    },
    error: () => {
      this.matSnackBar.open('Something went wrong. Please try again.', 'Ok', {
        horizontalPosition: 'center',
        duration: 2000,
      });
    }
  });
}

  
}
// sonarignore:end