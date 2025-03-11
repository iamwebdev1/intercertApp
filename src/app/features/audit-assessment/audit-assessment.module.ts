import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { AuditAssessmentRoutingModule } from './audit-assessment-routing.module';
import { AuditAssessmentComponent } from './audit-assessment.component';
import { BannerComponent } from './components/banner/banner.component';
import { WhyGetCertifiedComponent } from './components/why-get-certified/why-get-certified.component';
import { OtherServicesComponent } from './components/other-services/other-services.component';
import { AuditAboutComponent } from './components/audit-about/audit-about.component';
import { TrainingStandardsComponent } from './components/training-standards/training-standards.component';

@NgModule({
  declarations: [
    AuditAssessmentComponent,
    BannerComponent,
    WhyGetCertifiedComponent,
    OtherServicesComponent,
    AuditAboutComponent,
    TrainingStandardsComponent
  ],
  imports: [
    CommonModule,
    AuditAssessmentRoutingModule,
    SharedModule
  ]
})
export class AuditAssessmentModule { }
