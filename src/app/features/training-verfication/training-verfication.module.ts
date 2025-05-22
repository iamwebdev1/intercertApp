import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TrainingVerficationRoutingModule } from './training-verfication-routing.module';
import { BannerComponent } from './components/banner/banner.component';
import { TrainingFormComponent } from './components/training-form/training-form.component';
import { TrainingVerficationComponent } from './training-verfication.component';
import { SharedModule } from 'primeng/api';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    BannerComponent,
    TrainingFormComponent,
    TrainingVerficationComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    TrainingVerficationRoutingModule,
    FormsModule
  ]
})
export class TrainingVerficationModule { }
