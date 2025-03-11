import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainingSubserviceRoutingModule } from './training-subservice-routing.module';
import { TrainingSubserviceComponent } from './training-subservice.component';
import { BannerComponent } from './components/banner/banner.component';
import { InformationSecurityComponent } from './components/information-security/information-security.component';
import { BenfitsComponent } from './components/benfits/benfits.component';
import { PrerequisitesComponent } from './components/prerequisites/prerequisites.component';
import { TrainingOfferedComponent } from './components/training-offered/training-offered.component';
import { DownloadBrochureComponent } from './components/download-brochure/download-brochure.component';
import { OfferingsComponent } from './components/offerings/offerings.component';
import { SharedModule } from '../shared/shared.module';
import { WhoCanAttendComponent } from './components/who-can-attend/who-can-attend.component';
import { PopupContactComponent } from './components/popup-contact/popup-contact.component';


@NgModule({
  declarations: [
    TrainingSubserviceComponent,
    BannerComponent,
    InformationSecurityComponent,
    BenfitsComponent,
    PrerequisitesComponent,
    TrainingOfferedComponent,
    DownloadBrochureComponent,
    OfferingsComponent,
    WhoCanAttendComponent,
    PopupContactComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    TrainingSubserviceRoutingModule
  ]
})
export class TrainingSubserviceModule { }
