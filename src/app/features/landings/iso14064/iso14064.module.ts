import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Iso14064LandingComponent } from './components/iso14064-landing.component';
import { Iso14064RoutingModule } from './iso14064-routing.module';

@NgModule({
  declarations: [Iso14064LandingComponent],
  imports: [
    CommonModule,
    Iso14064RoutingModule
  ]
})
export class Iso14064Module { }