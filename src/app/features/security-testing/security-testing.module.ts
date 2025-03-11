import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { SecurityTestingRoutingModule } from './security-testing-routing.module';
import { SecurityTestingComponent } from './security-testing.component';
import { BannerComponent } from './components/banner/banner.component';
import { OtherServicesComponent } from './components/other-services/other-services.component';
import { SecurityAboutComponent } from './components/security-about/security-about.component';
import { MethadologyComponent } from './components/methadology/methadology.component';
import { ToolsAndTechniquesComponent } from './components/tools-and-techniques/tools-and-techniques.component';
import { StaticTestingComponent } from './components/static-testing/static-testing.component';
import { DynamicTestingComponent } from './components/dynamic-testing/dynamic-testing.component';
import { ReportingAndRemediationComponent } from './components/reporting-and-remediation/reporting-and-remediation.component';
import { TrainingStandardsComponent } from './components/training-standards/training-standards.component';

@NgModule({
  declarations: [
    SecurityTestingComponent,
    BannerComponent,
    OtherServicesComponent,
    SecurityAboutComponent,
    MethadologyComponent,
    ToolsAndTechniquesComponent,
    StaticTestingComponent,
    DynamicTestingComponent,
    ReportingAndRemediationComponent,
    TrainingStandardsComponent
  ],
  imports: [
    CommonModule,
    SecurityTestingRoutingModule,
    SharedModule
  ]
})
export class SecurityTestingModule { }
