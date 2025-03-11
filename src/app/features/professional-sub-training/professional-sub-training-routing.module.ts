import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfessionalSubTrainingComponent } from './professional-sub-training.component';

const routes: Routes = [
  {
    path: '',
    component: ProfessionalSubTrainingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfessionalSubTrainingRoutingModule { }
