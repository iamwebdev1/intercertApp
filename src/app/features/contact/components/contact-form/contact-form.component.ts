import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
  contactForm!: FormGroup;
  responseData: any;
  contactFormUrl = '/MainContactForm_api';
  addressListUrl = '/ContactAddress_api';
  addressData: any;
  safeMapUrl!: SafeResourceUrl;
  groupedContacts: { type: string; values: string[] }[] = [];

  constructor(private sanitizer: DomSanitizer, private formBuilder: FormBuilder, private http: HttpService, private matSnackBar: MatSnackBar) { }

  ngOnInit() {
    this.buildForm();
    this.loadAddress();
  }


  loadAddress() {
    this.http.get(this.addressListUrl).subscribe(response => {
      this.addressData = response;
      this.groupedContacts = [];
      const contactList = this.addressData[0]?.contactaddress_lists || [];
  
      const phoneNumbers: string[] = [];
      const emails: string[] = [];
  
      // Group phone numbers and emails
      contactList.forEach((contact:any) => {
        if (contact.title.includes('(')) {
          phoneNumbers.push(contact.title); // Group phone numbers
        } else if (contact.title.includes('@')) {
          emails.push(contact.title); // Group emails
        }
      });
  
      // Add phone numbers as a single entry with the icon
      if (phoneNumbers.length) {
        this.groupedContacts.push({ type: 'phone', values: phoneNumbers });
      }
  
      // Add emails as individual entries
      emails.forEach(email => {
        this.groupedContacts.push({ type: 'email', values: [email] });
      });
      if (this.addressData[0]?.map_url) {
        this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.addressData[0].map_url);
      }
    })
  }

  buildForm() {
    this.contactForm = this.formBuilder.group({
      f_name: ['', Validators.required],
      l_name: ['', Validators.required],
      service: ['', Validators.required],
      email: ['', Validators.compose([Validators.required, Validators.email])],
      phone: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{10}$'), Validators.minLength(10)]
      ],
      message: ['', Validators.required]
    })
  }


  onSubmit() {
    if (this.contactForm.status === 'VALID') {
      this.http.post(this.contactFormUrl, this.contactForm.getRawValue()).subscribe(response => {
        this.responseData = response;
        this.matSnackBar.open('Thank you for Enquiring!, Our team will contact you shortly', 'Ok', {
          horizontalPosition: 'center',
          duration: 4000,
        });
        this.contactForm.reset();
      })
    } else if (this.contactForm.status === 'INVALID') {
      this.contactForm.markAllAsTouched();
      this.matSnackBar.open('please fill required input feilds', 'Ok', {
        horizontalPosition: 'center',
        duration: 4000,
      });
    }
  }

}
