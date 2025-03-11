import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TrainingSubserviceComponent } from './training-subservice.component';

const routes: Routes = [
  {
    path:'',
    component: TrainingSubserviceComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrainingSubserviceRoutingModule { }
