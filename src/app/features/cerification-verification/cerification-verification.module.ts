import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CerificationVerificationRoutingModule } from './cerification-verification-routing.module';
import { CerificationVerificationComponent } from './cerification-verification.component';
import { BannerComponent } from './components/banner/banner.component';
import { VerificationFormComponent } from './components/verification-form/verification-form.component';
import { SharedModule } from 'primeng/api';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    CerificationVerificationComponent,
    BannerComponent,
    VerificationFormComponent,
  ],
  imports: [
    CommonModule,
    CerificationVerificationRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class CerificationVerificationModule { }
