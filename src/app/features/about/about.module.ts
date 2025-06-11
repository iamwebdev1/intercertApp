import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutRoutingModule } from './about-routing.module';
import { AboutComponent } from './about.component';
import { BannerComponent } from './components/banner/banner.component';
import { WhoWeAreComponent } from './components/who-we-are/who-we-are.component';
import { MissionComponent } from './components/mission/mission.component';
import { WhyUsComponent } from './components/why-us/why-us.component';
import { WeAreGloablComponent } from './components/we-are-gloabl/we-are-gloabl.component';
import { AccreditationComponent } from './components/accreditation/accreditation.component';
import { ImpartialityPolicyComponent } from './components/impartiality-policy/impartiality-policy.component';
import { ImplementationOfIpComponent } from './components/implementation-of-ip/implementation-of-ip.component';
import { QualityPolicyComponent } from './components/quality-policy/quality-policy.component';
import { OurValuesComponent } from './components/our-values/our-values.component';
import { AccreditationListComponent } from './components/accreditation-list/accreditation-list.component';


@NgModule({
  declarations: [
    AboutComponent,
    BannerComponent,
    WhoWeAreComponent,
    MissionComponent,
    WhyUsComponent,
    WeAreGloablComponent,
    AccreditationComponent,
    ImpartialityPolicyComponent,
    ImplementationOfIpComponent,
    QualityPolicyComponent,
    OurValuesComponent,
    AccreditationListComponent
  ],
  imports: [
    CommonModule,
    AboutRoutingModule
  ]
})
export class AboutModule { }
