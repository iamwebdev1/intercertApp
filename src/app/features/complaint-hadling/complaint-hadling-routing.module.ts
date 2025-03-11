import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComplaintHandlingComponent } from './complaint-handling.component';

const routes: Routes = [
  {
    path:'',
    component: ComplaintHandlingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComplaintHadlingRoutingModule { }
