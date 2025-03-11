import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { GrcRoutingModule } from './grc-routing.module';
import { GrcComponent } from './grc.component';
import { BannerComponent } from './components/banner/banner.component';
import { GrcAboutComponent } from './components/grc-about/grc-about.component';
import { GrcSolutionsComponent } from './components/grc-solutions/grc-solutions.component';
import { GrcBenefitsComponent } from './components/grc-benefits/grc-benefits.component';
import { GrcOfferingComponent } from './components/grc-offering/grc-offering.component';
import { OtherServicesComponent } from './components/other-services/other-services.component';

@NgModule({
  declarations: [
    GrcComponent,
    BannerComponent,
    GrcAboutComponent,
    GrcSolutionsComponent,
    GrcBenefitsComponent,
    GrcOfferingComponent,
    OtherServicesComponent
  ],
  imports: [
    CommonModule,
    GrcRoutingModule,
    SharedModule
  ]
})
export class GrcModule { }
