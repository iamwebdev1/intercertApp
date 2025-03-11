import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SecuritySubserviceRoutingModule } from './security-subservice-routing.module';
import { SecuritySubserviceComponent } from './security-subservice.component';
import { BannerComponent } from './components/banner/banner.component';
import { FirewallSecurityComponent } from './components/firewall-security/firewall-security.component';
import { VAPTComponent } from './components/vapt/vapt.component';
import { EssentialComponent } from './components/essential/essential.component';
import { ApproachComponent } from './components/approach/approach.component';
import { AssessmentMethodsComponent } from './components/assessment-methods/assessment-methods.component';
import { TrainingTypesComponent } from './components/training-types/training-types.component';
import { OfferingsComponent } from './components/offerings/offerings.component';
import { SharedModule } from '../shared/shared.module';
import { TestingComponent } from './components/testing/testing.component';
import { BenefitsComponent } from './components/benefits/benefits.component';

@NgModule({
  declarations: [
    SecuritySubserviceComponent,
    BannerComponent,
    FirewallSecurityComponent,
    VAPTComponent,
    EssentialComponent,
    ApproachComponent,
    AssessmentMethodsComponent,
    TrainingTypesComponent,
    OfferingsComponent,
    TestingComponent,
    BenefitsComponent,
  ],
  imports: [
    CommonModule,
    SecuritySubserviceRoutingModule,
    SharedModule
  ]
})
export class SecuritySubserviceModule { }
