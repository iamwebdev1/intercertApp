import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GrcSubserviceComponent } from './grc-subservice.component';

const routes: Routes = [
  {
    path:'',
    component: GrcSubserviceComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GrcSubserviceRoutingModule { }
