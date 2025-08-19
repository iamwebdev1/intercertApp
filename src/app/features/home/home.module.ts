import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { BannerComponent } from './components/banner/banner.component';
import { AboutComponent } from './components/about/about.component';
import { ClienteleComponent } from './components/clientele/clientele.component';
import { ServicesComponent } from './components/services/services.component';
import { IndustriesComponent } from './components/industries/industries.component';
import { ApproachComponent } from './components/approach/approach.component';
import { CertificationComponent } from './components/certification/certification.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { NewComponent } from './components/new/new.component';
import { TrainingComponent } from './components/training/training.component';
import { NewsletterComponent } from './components/newsletter/newsletter.component'


@NgModule({
  declarations: [
    HomeComponent,
    BannerComponent,
    AboutComponent,
    ClienteleComponent,
    ServicesComponent,
    IndustriesComponent,
    ApproachComponent,
    CertificationComponent,
    TestimonialsComponent,
    NewComponent,
    TrainingComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    SharedModule,
    NewsletterComponent

  ],
   exports: [
    NewComponent,
    ClienteleComponent,
    TestimonialsComponent
  ]
})
export class HomeModule { }
