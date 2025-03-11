import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';

import { AuditSubserviceRoutingModule } from './audit-subservice-routing.module';
import { AuditSubserviceComponent } from './audit-subservice.component';
import { BannerComponent } from './components/banner/banner.component';
import { QualityManagmentComponent } from './components/quality-managment/quality-managment.component';
import { PrinciplesComponent } from './components/principles/principles.component';
import { KeyElementOneComponent } from './components/key-element-one/key-element-one.component';
import { KeyElementTwoComponent } from './components/key-element-two/key-element-two.component';
import { KeyElementThreeComponent } from './components/key-element-three/key-element-three.component';
import { BenfitsComponent } from './components/benfits/benfits.component';
import { OfferingsComponent } from './components/offerings/offerings.component';


@NgModule({
  declarations: [
    AuditSubserviceComponent,
    BannerComponent,
    QualityManagmentComponent,
    PrinciplesComponent,
    KeyElementOneComponent,
    KeyElementTwoComponent,
    KeyElementThreeComponent,
    BenfitsComponent,
    OfferingsComponent
  ],
  imports: [
    CommonModule,
    AuditSubserviceRoutingModule,
    SharedModule
  ]
})
export class AuditSubserviceModule { }
