import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManagementSystemTrainingComponent } from './management-system-training.component';

const routes: Routes = [
  {
    path: '',
    component: ManagementSystemTrainingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ManagementSystemTrainingRoutingModule { }
