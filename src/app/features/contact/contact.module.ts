import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ContactRoutingModule } from './contact-routing.module';
import { SharedModule } from '../shared/shared.module';
import { ContactComponent } from './contact.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { BannerComponent } from './components/banner/banner.component';
import { GlobalLocationComponent } from './components/global-location/global-location.component';

@NgModule({
  imports: [
    CommonModule,
    ContactRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    ContactComponent,
    ContactFormComponent,
    BannerComponent,
    GlobalLocationComponent
  ]
})
export class ContactModule { }

