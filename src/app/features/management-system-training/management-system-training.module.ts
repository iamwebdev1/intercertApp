import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { ManagementSystemTrainingRoutingModule } from './management-system-training-routing.module';
import { ManagementSystemTrainingComponent } from './management-system-training.component';
import { BannerComponent } from './components/banner/banner.component';
import { OtherServicesComponent } from './components/other-services/other-services.component';
import { BenfitsMstComponent } from './components/benfits-mst/benfits-mst.component';
import { TrainingImgComponent } from './components/training-img/training-img.component';
import { TrainingStandardsComponent } from './components/training-standards/training-standards.component';
import { MstListComponent } from './components/mst-list/mst-list.component';
import { TrainingModesComponent } from './components/training-modes/training-modes.component';
import { BenfitsPciComponent } from './components/benfits-pci/benfits-pci.component';

@NgModule({
  declarations: [
    ManagementSystemTrainingComponent,
    BannerComponent,
    OtherServicesComponent,
    BenfitsMstComponent,
    TrainingImgComponent,
    TrainingStandardsComponent,
    MstListComponent,
    TrainingModesComponent,
    BenfitsPciComponent
  ],
  imports: [
    CommonModule,
    ManagementSystemTrainingRoutingModule,
    SharedModule
  ]
})
export class ManagementSystemTrainingModule { }
