import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ContactRoutingModule } from './contact-routing.module';
import { ContactComponent } from './contact.component';
import { BannerComponent } from './components/banner/banner.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { GlobalLocationComponent } from './components/global-location/global-location.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    ContactComponent,
    BannerComponent,
    ContactFormComponent,
    GlobalLocationComponent
  ],
  imports: [
    CommonModule,
    ContactRoutingModule,
    SharedModule
  ]
})
export class ContactModule { }
