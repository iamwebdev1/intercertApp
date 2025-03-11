import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';

import { GrcSubserviceRoutingModule } from './grc-subservice-routing.module';
import { GrcSubserviceComponent } from './grc-subservice.component';
import { BannerComponent } from './components/banner/banner.component';
import { InformationSecurityComponent } from './components/information-security/information-security.component';
import { PrinciplesComponent } from './components/principles/principles.component';
import { CompliancesLevelsComponent } from './components/compliances-levels/compliances-levels.component';
import { CompliancesServicesComponent } from './components/compliances-services/compliances-services.component';
import { SubImagesComponent } from './components/sub-images/sub-images.component';
import { GuidanceComponent } from './components/guidance/guidance.component';
import { BenfitsComponent } from './components/benfits/benfits.component';
import { OfferingsComponent } from './components/offerings/offerings.component';


@NgModule({
  declarations: [
    GrcSubserviceComponent,
    BannerComponent,
    InformationSecurityComponent,
    PrinciplesComponent,
    CompliancesLevelsComponent,
    CompliancesServicesComponent,
    SubImagesComponent,
    GuidanceComponent,
    BenfitsComponent,
    OfferingsComponent
  ],
  imports: [
    CommonModule,
    GrcSubserviceRoutingModule,
    SharedModule
  ]
})
export class GrcSubserviceModule { }
