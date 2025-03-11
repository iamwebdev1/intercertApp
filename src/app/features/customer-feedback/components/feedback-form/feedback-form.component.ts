import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-feedback-form',
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.scss']
})
export class FeedbackFormComponent {

  feedbackFormUrl = '/CustomerFeedbackForm_api';
  feedbackForm!: FormGroup;
  responseData: any;
  countryCode!: string;
  constructor(private formBuilder: FormBuilder, private http: HttpService, private matSnackbar: MatSnackBar){}

  ngOnInit(){
    this.buildForm();
  }


  buildForm(){
    this.feedbackForm = this.formBuilder.group({
      company_name: ['', Validators.required],
      contact_name: ['', Validators.required],
      address: ['', Validators.required],
      email: ['', Validators.compose([Validators.required, Validators.email])],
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
    })
  }



  onSubmit() {
    if (this.feedbackForm.status == 'INVALID') {
      this.feedbackForm.markAllAsTouched();
      this.matSnackbar.open('Please fill all the required fields', 'Ok', {
        horizontalPosition: 'center',
        verticalPosition: 'top',
        duration: 2000,
      });
    } else {
      this.http.post(this.feedbackFormUrl, this.feedbackForm.getRawValue()).subscribe(response => {
        this.responseData = response;
        this.matSnackbar.open('Thank you for your valuabl e feedback! Our team will work on it', 'Ok', {
          horizontalPosition: 'center',
          verticalPosition: 'top',
          duration: 10000,
        });
        this.feedbackForm.reset();
      });
    }
  }



}
