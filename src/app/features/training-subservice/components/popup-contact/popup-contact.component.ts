import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  ViewChild
} from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import intlTelInput from 'intl-tel-input';
import { ContactModel } from 'src/app/models/contact.model';
import { HttpService } from 'src/app/service/http.service';
import { environment } from 'src/environment/environment';

declare const grecaptcha: any;

@Component({
  selector: 'app-popup-contact',
  templateUrl: './popup-contact.component.html',
  styleUrls: ['./popup-contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PopupContactComponent implements AfterViewInit {
  @ViewChild('phoneInput', { static: false }) phoneInput!: ElementRef;
  iti: any;
  baseUrl = environment.baseUrl;

  constructor(
    public dialogRef: MatDialogRef<PopupContactComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ContactModel,
    private httpService: HttpService
  ) {}

  ngAfterViewInit(): void {
    const input = this.phoneInput.nativeElement;

    const itiInstance = intlTelInput(input, {
      initialCountry: 'in',
      separateDialCode: true,
      utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    itiInstance.promise.then(() => {
      this.iti = itiInstance;

      // reset number if country changes
      input.addEventListener('countrychange', () => {
        this.data.phone = '';
      });
    });

    // clean number
    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.data.phone = cleaned;
    });

    // ✅ render reCAPTCHA widget
    const container = document.getElementById('recaptcha-container');
    if (container) {
      grecaptcha.render(container, {
        sitekey: '6LdmULQrAAAAAIEdfbuA40l7d5asVQC9OtpJVtH8',
        callback: (token: string) => {
          this.data.captcha = token;  // ✅ save token in model
        },
        'expired-callback': () => {
          this.data.captcha = '';     // reset on expiry
        }
      });
    }
  }

  onPhoneInput(event: any): void {
    const input = event.target.value.replace(/\D/g, '');
    this.data.phone = input;
  }

  onSubmit(): void {
    // ✅ verify captcha token exists
    if (!this.data.captcha) {
      alert('⚠️ Please verify the captcha first.');
      return;
    }

    const dialCode =
      document.querySelector('.iti__selected-dial-code')?.textContent?.trim() || '';
    const fullPhone = `${dialCode} ${this.data.phone}`.trim();

    // safe copy
    const submittedData: ContactModel = {
      ...this.data,
      phone: fullPhone,
      captcha: this.data.captcha
    };

    // Close and pass data back to parent
    this.dialogRef.close(submittedData);

    // ✅ Reset captcha for reuse
    if (typeof grecaptcha !== 'undefined') {
      grecaptcha.reset();
    }
    this.data.captcha = '';
  }
}
