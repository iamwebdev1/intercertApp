import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfessionalSubTrainingRoutingModule } from './professional-sub-training-routing.module';
import { ProfessionalSubTrainingComponent } from './professional-sub-training.component';
import { BannerComponent } from './components/banner/banner.component';
import { SharedModule } from '../shared/shared.module';
import { ProInformationSecurityComponent } from './components/pro-information-security/pro-information-security.component';
import { ProBenfitsComponent } from './components/pro-benfits/pro-benfits.component';
import { ProDownloadBrochureComponent } from './components/pro-download-brochure/pro-download-brochure.component';
import { ProOfferingsComponent } from './components/pro-offerings/pro-offerings.component';
import { ProPrerequistiesComponent } from './components/pro-prerequisties/pro-prerequisties.component';
import { ProWhoCanAttendComponent } from './components/pro-who-can-attend/pro-who-can-attend.component';
import { ProTrainingOfferedComponent } from './components/pro-training-offered/pro-training-offered.component';


@NgModule({
  declarations: [
    ProfessionalSubTrainingComponent,
    BannerComponent,
    ProInformationSecurityComponent,
    ProBenfitsComponent,
    ProDownloadBrochureComponent,
    ProOfferingsComponent,
    ProPrerequistiesComponent,
    ProWhoCanAttendComponent,
    ProTrainingOfferedComponent
  ],
  imports: [
    CommonModule,
    ProfessionalSubTrainingRoutingModule,
    SharedModule
  ]
})
export class ProfessionalSubTrainingModule { }
