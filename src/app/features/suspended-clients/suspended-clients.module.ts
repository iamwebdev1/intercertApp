import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SuspendedClientsRoutingModule } from './suspended-clients-routing.module';
import { BannerComponent } from './components/banner/banner.component';
import { SuspendedListComponent } from './components/suspended-list/suspended-list.component';
import { SuspendedClientsComponent } from './suspended-clients.component';


@NgModule({
  declarations: [
    BannerComponent,
    SuspendedListComponent,
    SuspendedClientsComponent
  ],
  imports: [
    CommonModule,
    SuspendedClientsRoutingModule
  ]
})
export class SuspendedClientsModule { }
