import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';

import { ProfessionalTrainingRoutingModule } from './professional-training-routing.module';
import { ProfessionalTrainingComponent } from './professional-training.component';
import { BannerComponent } from './components/banner/banner.component';
import { AccelerateGrowthComponent } from './components/accelerate-growth/accelerate-growth.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { DeliveryModesComponent } from './components/delivery-modes/delivery-modes.component';
import { SubClassificationComponent } from './components/sub-classification/sub-classification.component';
import { OfferingsComponent } from './components/offerings/offerings.component';
import { TrainingStandardsComponent } from './components/training-standards/training-standards.component';


@NgModule({
  declarations: [
    ProfessionalTrainingComponent,
    BannerComponent,
    AccelerateGrowthComponent,
    BenefitsComponent,
    DeliveryModesComponent,
    SubClassificationComponent,
    OfferingsComponent,
    TrainingStandardsComponent
  ],
  imports: [
    CommonModule,
    ProfessionalTrainingRoutingModule,
    SharedModule
  ]
})
export class ProfessionalTrainingModule { }
