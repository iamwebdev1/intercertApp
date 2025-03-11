import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CareerRoutingModule } from './career-routing.module';
import { CareerComponent } from './career.component';
import { BannerComponent } from './components/banner/banner.component';
import { CarrerListsComponent } from './components/carrer-lists/carrer-lists.component';
import { CareerFormComponent } from './components/career-form/career-form.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    CareerComponent,
    BannerComponent,
    CarrerListsComponent,
    CareerFormComponent
  ],
  imports: [
    CommonModule,
    CareerRoutingModule,
    SharedModule
  ]
})
export class CareerModule { }
