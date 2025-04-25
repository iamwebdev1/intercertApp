import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { ContactRoutingModule } from './contact-routing.module';
import { ContactComponent } from './contact.component';
import { BannerComponent } from './components/banner/banner.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { GlobalLocationComponent } from './components/global-location/global-location.component';

@NgModule({
  imports: [
    CommonModule,
    ContactRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    ContactComponent,
    BannerComponent,
    ContactFormComponent,
    GlobalLocationComponent
  ]
})
export class ContactModule { }
