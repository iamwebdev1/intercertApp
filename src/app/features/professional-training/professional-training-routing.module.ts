import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfessionalTrainingComponent } from './professional-training.component';

const routes: Routes = [
  {
    path: '',
    component: ProfessionalTrainingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfessionalTrainingRoutingModule { }
