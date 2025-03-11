import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AppealHandlingRoutingModule } from './appeal-handling-routing.module';
import { AppealHandlingComponent } from './appeal-handling.component';
import { BannerComponent } from './components/banner/banner.component';
import { AppealListComponent } from './components/appeal-list/appeal-list.component';


@NgModule({
  declarations: [
    AppealHandlingComponent,
    BannerComponent,
    AppealListComponent
  ],
  imports: [
    CommonModule,
    AppealHandlingRoutingModule
  ]
})
export class AppealHandlingModule { }
