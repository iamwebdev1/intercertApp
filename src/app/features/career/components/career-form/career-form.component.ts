import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpService } from 'src/app/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-career-form',
  templateUrl: './career-form.component.html',
  styleUrls: ['./career-form.component.scss']
})
export class CareerFormComponent {
  careerForm!: FormGroup;
  responseData: any;
  careerFormUrl = '/CareerForm_api'
  selectedFile: File | null = null;
  errorMessage: any;

  constructor(private router: Router, private formBuild: FormBuilder, private http: HttpService, private matSnackBar: MatSnackBar) { }


  ngOnInit() {
    this.buildForm()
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

  onSubmit() {
    if(this.careerForm.status === 'VALID'){
      if (this.careerForm.value.file) {
        const file = this.careerForm.value.file;
  
        if (file.size > 2 * 1024 * 1024) {
          alert('File size should be less than 2MB');
          return;
        }
  
        // Validate file type
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type)) {
          alert('Only PDF, DOC, and DOCX files are allowed');
          return;
        }
      }
      const formData = new FormData();
      formData.append('first_name', this.careerForm.value.first_name);
      formData.append('last_name', this.careerForm.value.last_name);
      formData.append('phone', this.careerForm.value.phone);
      formData.append('email', this.careerForm.value.email);
      formData.append('address', this.careerForm.value.address);
      formData.append('residentaddress1', this.careerForm.value.residentaddress1);
      formData.append('residentaddress2', this.careerForm.value.residentaddress2);
      formData.append('job_title', this.careerForm.value.job_title);
      formData.append('qualification', this.careerForm.value.qualification);
      formData.append('file', this.careerForm.value.file);
      this.http.post(this.careerFormUrl, formData).subscribe(response => {
        this.responseData = response;
  
        this.matSnackBar.open('Thank you for Enquiring!, Our team will contact you shortly', 'Ok', {
          horizontalPosition: 'center',
          duration: 2000,
        });
        this.careerForm.reset();
        this.router.navigate(['./careers']);
        window.scrollTo(0,0);
      })
    } else if(this.careerForm.status === 'INVALID') {
        this.careerForm.markAllAsTouched();
        this.matSnackBar.open('Please fill all the required fields', 'Ok', {
        horizontalPosition: 'center',
        duration: 2000,
      });
    }
    else {
      this.matSnackBar.open('Some thing went wrong please check your form details', 'Ok', {
        horizontalPosition: 'center',
        duration: 2000,
      });
    }
    }
  
}
