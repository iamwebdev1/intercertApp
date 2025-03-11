import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerFeedbackRoutingModule } from './customer-feedback-routing.module';
import { CustomerFeedbackComponent } from './customer-feedback.component';
import { BannerComponent } from './components/banner/banner.component';
import { FeedbackFormComponent } from './components/feedback-form/feedback-form.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    CustomerFeedbackComponent,
    BannerComponent,
    FeedbackFormComponent,
  ],
  imports: [
    CommonModule,
    CustomerFeedbackRoutingModule,
    SharedModule,
  ]
})
export class CustomerFeedbackModule { }
