import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CertificationProcessRoutingModule } from './certification-process-routing.module';
import { CertificationProcessComponent } from './certification-process.component';
import { BannerComponent } from './components/banner/banner.component';
import { GrantOrReuseComponent } from './components/grant-or-reuse/grant-or-reuse.component';
import { MaintainCertificationComponent } from './components/maintain-certification/maintain-certification.component';
import { DetailForIssueComponent } from './components/detail-for-issue/detail-for-issue.component';
import { WithdrawOfCertificationComponent } from './components/withdraw-of-certification/withdraw-of-certification.component';
import { SuspensionOfCertificationComponent } from './components/suspension-of-certification/suspension-of-certification.component';
import { RestoringOfCertificationComponent } from './components/restoring-of-certification/restoring-of-certification.component';
import { ExpandingOrReducingComponent } from './components/expanding-or-reducing/expanding-or-reducing.component';
import { CertificateImageComponent } from './components/certificate-image/certificate-image.component';


@NgModule({
  declarations: [
    CertificationProcessComponent,
    BannerComponent,
    GrantOrReuseComponent,
    MaintainCertificationComponent,
    DetailForIssueComponent,
    WithdrawOfCertificationComponent,
    SuspensionOfCertificationComponent,
    RestoringOfCertificationComponent,
    ExpandingOrReducingComponent,
    CertificateImageComponent
  ],
  imports: [
    CommonModule,
    CertificationProcessRoutingModule
  ]
})
export class CertificationProcessModule { }
