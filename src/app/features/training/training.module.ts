import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { TrainingRoutingModule } from './training-routing.module';
import { TrainingComponent } from './training.component';
import { BannerComponent } from './components/banner/banner.component';
import { OtherServicesComponent } from './components/other-services/other-services.component';
import { TrainingListComponent } from './components/training-list/training-list.component';


@NgModule({
  declarations: [
    TrainingComponent,
    BannerComponent,
    OtherServicesComponent,
    TrainingListComponent
  ],
  imports: [
    CommonModule,
    TrainingRoutingModule,
    SharedModule
  ]
})
export class TrainingModule { }
