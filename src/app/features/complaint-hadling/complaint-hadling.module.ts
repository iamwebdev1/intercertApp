import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ComplaintHadlingRoutingModule } from './complaint-hadling-routing.module';
import { BannerComponent } from './components/banner/banner.component';
import { ComplaintListComponent } from './components/complaint-list/complaint-list.component';
import { ComplaintHandlingComponent } from './complaint-handling.component';


@NgModule({
  declarations: [
    BannerComponent,
    ComplaintListComponent,
    ComplaintHandlingComponent
  ],
  imports: [
    CommonModule,
    ComplaintHadlingRoutingModule
  ]
})
export class ComplaintHadlingModule { }
