import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { LandingRoutingModule } from './landing-routing.module';
import { LandingComponent } from './landing.component';
import { LandingContactComponent } from './landing-contact/landing-contact.component';
import { OurServicesComponent } from './components/our-services/our-services.component';
import { CompanyStatsComponent } from './components/company-stats/company-stats.component';
import { HomeModule } from '../home/home.module';
import { ClientTrustComponent } from './components/client-trust/client-trust.component';
import { FaqComponent } from './components/faq/faq.component';


@NgModule({
  declarations: [
    LandingComponent,
    LandingContactComponent,
    OurServicesComponent,
    CompanyStatsComponent,
    ClientTrustComponent,
    FaqComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule, // ✅ Required for [formGroup]
    LandingRoutingModule,
    HomeModule, 

  ],
  exports: [
    LandingComponent,
    LandingContactComponent,
    OurServicesComponent,
    CompanyStatsComponent
  ]
})
export class LandingModule {}
