<div class="main-container py-5">
  <div class="container">
      <div class="row">
          <div class="col-lg-6 col-xl-6 col-sm-12 col-md-6 contact-form">
              <h1>Reach out to Us!</h1>
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()">
                  <!-- First Name -->
                  <div class="form-content">
                    <input type="text" formControlName="f_name" placeholder="First Name">
                    <span class="form-error" *ngIf="contactForm.get('f_name')?.touched && contactForm.get('f_name')?.hasError('required')">
                      First Name is required
                    </span>
                  </div>
                
                  <!-- Last Name -->
                  <div class="form-content">
                    <input type="text" formControlName="l_name" placeholder="Last Name">
                    <span class="form-error" *ngIf="contactForm.get('l_name')?.touched && contactForm.get('l_name')?.hasError('required')">
                      Last Name is required
                    </span>
                  </div>
                
                  <!-- Email -->
                  <div class="form-content">
                    <input type="email" formControlName="email" placeholder="Your Email Address">
                    <span class="form-error" *ngIf="contactForm.get('email')?.touched && contactForm.get('email')?.hasError('required')">
                      Email is required
                    </span>
                    <span class="form-error" *ngIf="contactForm.get('email')?.touched && contactForm.get('email')?.hasError('email')">
                      Email is invalid
                    </span>
                  </div>
                
                  <!-- Service Type -->
                  <div class="form-content">
                    <select class="form-select" formControlName="service" id="service_type" placeholder="Select Service">
                      <option value="" disabled>Select Service</option>
                      <option value="governance-risk-compliance">Governance, Risk, and Compliance</option>
                      <option value="audit-and-assessment">Audit And Assessment</option>
                      <option value="trainings">Training</option>
                      <option value="security-testing-compliance">Security Testing and Compliance</option>
                    </select>
                    <span class="form-error" *ngIf="contactForm.get('service')?.touched && contactForm.get('service')?.hasError('required')">
                      Service is required
                    </span>
                  </div>
                
            
<div class="form-content">
<div class="phone-input-group">
  <!-- Country Code Selector -->
  <select class="form-select country-code" 
          formControlName="countryCode" 
          (change)="updatePhoneValidation()">
    <option value="" disabled>Country Code</option>
    <option *ngFor="let country of countries" 
            [value]="country.code">
      {{ country.name }} ({{ country.code }})
    </option>
  </select>

  <!-- Phone Number Input -->
  <input type="tel" 
         formControlName="phone" 
         placeholder="Your Phone Number"
         (input)="onPhoneInput($event)"
         [maxlength]="selectedCountry?.digits || 15">
</div>

<span class="form-error" 
      *ngIf="contactForm.get('phone')?.touched && contactForm.get('phone')?.errors">
  <span *ngIf="contactForm.get('phone')?.hasError('required')">
    Phone Number is required
  </span>
  <span *ngIf="contactForm.get('phone')?.hasError('pattern')">
    Please enter a valid {{ selectedCountry?.name }} phone number ({{ selectedCountry?.digits }} digits)
  </span>
</span>
</div>
                
                  <!-- Query Message -->
                  <div class="form-content">
                    <textarea rows="8" formControlName="message" placeholder="Your Query"></textarea>
                  </div>
                
                  <!-- Submit Button -->
                  <button type="submit" class="button mb-3">Send</button>
                </form>
                
          </div>
          <div class="col-lg-6 col-xl-6 col-sm-12 col-md-6 details p-0" *ngIf="addressData">
              <div>
                  <h4>{{addressData[0].headquaterName}}</h4>
                  <p class="sub">{{addressData[0].address}}
                  </p>
                  <div *ngFor="let contact of groupedContacts" class="d-flex align-items-center">
                    <!-- Phone -->
                    <ng-container *ngIf="contact.type === 'phone'; else emailTemplate">
                      <img class="img-fluid" src="assets/images/contact/phone.svg" alt="phone">
                      <p class="mb-0">
                        <span *ngFor="let number of contact.values; let isLast = last">
                          <a [href]="'tel:' + number">{{ number }}</a>
                          <span *ngIf="!isLast"> / </span>
                        </span>
                      </p>
                    </ng-container>
                  
                    <!-- Email -->
                    <ng-template #emailTemplate>
                      <img class="img-fluid" src="assets/images/contact/mail.svg" alt="mail">
                      <p class="mb-0">
                        <span *ngIf="contact.values[0].toLowerCase().includes('info')">General: </span>
                        <span *ngIf="contact.values[0].toLowerCase().includes('sales')">Sales: </span>
                        <span *ngIf="contact.values[0].toLowerCase().includes('support')">Support: </span>
                        <a [href]="'mailto:' + contact.values[0]">{{ contact.values[0] }}</a>
                      </p>
                    </ng-template>
                  </div>
              </div>
              <iframe [src]="safeMapUrl" style="border:0;" allowfullscreen="" loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade">
              </iframe>
          </div>
      </div>
  </div>
</div>
