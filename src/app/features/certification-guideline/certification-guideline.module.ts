import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CertificationGuidelineRoutingModule } from './certification-guideline-routing.module';
import { CertificationGuidelineComponent } from './certification-guideline.component';
import { BannerComponent } from './component/banner/banner.component';
import { MarkGuidelineComponent } from './component/mark-guideline/mark-guideline.component';
import { InstructionsComponent } from './component/instructions/instructions.component';
import { GuidanceTableComponent } from './component/guidance-table/guidance-table.component';


@NgModule({
  declarations: [
    CertificationGuidelineComponent,
    BannerComponent,
    MarkGuidelineComponent,
    InstructionsComponent,
    GuidanceTableComponent
  ],
  imports: [
    CommonModule,
    CertificationGuidelineRoutingModule
  ]
})
export class CertificationGuidelineModule { }
