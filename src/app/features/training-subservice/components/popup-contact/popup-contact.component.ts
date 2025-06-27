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
      utilsScript:
        'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js'
    });

    itiInstance.promise.then(() => {
      this.iti = itiInstance;

      // Reset phone on country change
      input.addEventListener('countrychange', () => {
        this.data.phone = '';
      });
    });

    // Optional input cleanup
    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 15);
      this.data.phone = cleaned;
    });
  }

  onPhoneInput(event: any): void {
    const input = event.target.value.replace(/\D/g, '');
    this.data.phone = input;
  }

onSubmit(): void {
  const dialCode =
    document.querySelector('.iti__selected-dial-code')?.textContent?.trim() || '';
  const fullPhone = `${dialCode} ${this.data.phone}`.trim();

  // Send a copy of data with modified phone (do not mutate this.data.phone)
  const submittedData = {
    ...this.data,
    phone: fullPhone
  };

  this.dialogRef.close(submittedData);
}

}
