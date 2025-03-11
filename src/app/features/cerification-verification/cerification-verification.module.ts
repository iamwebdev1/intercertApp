import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CerificationVerificationRoutingModule } from './cerification-verification-routing.module';
import { CerificationVerificationComponent } from './cerification-verification.component';
import { BannerComponent } from './components/banner/banner.component';
import { VerificationFormComponent } from './components/verification-form/verification-form.component';


@NgModule({
  declarations: [
    CerificationVerificationComponent,
    BannerComponent,
    VerificationFormComponent
  ],
  imports: [
    CommonModule,
    CerificationVerificationRoutingModule
  ]
})
export class CerificationVerificationModule { }
