import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GrcComponent } from './grc.component';

const routes: Routes = [
  {
    path: '',
    component: GrcComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GrcRoutingModule { }
