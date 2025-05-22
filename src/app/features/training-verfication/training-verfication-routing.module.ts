import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TrainingVerficationComponent } from './training-verfication.component';

const routes: Routes = [
    {
      path: '',
      component: TrainingVerficationComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrainingVerficationRoutingModule { }
