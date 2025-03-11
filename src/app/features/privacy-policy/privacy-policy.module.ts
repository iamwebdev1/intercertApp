import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrivacyPolicyRoutingModule } from './privacy-policy-routing.module';
import { PrivacyPolicyComponent } from './privacy-policy.component';
import { BannerComponent } from './component/banner/banner.component';
import { PrivacyListComponent } from './component/privacy-list/privacy-list.component';


@NgModule({
  declarations: [
    PrivacyPolicyComponent,
    BannerComponent,
    PrivacyListComponent
  ],
  imports: [
    CommonModule,
    PrivacyPolicyRoutingModule
  ]
})
export class PrivacyPolicyModule { }
