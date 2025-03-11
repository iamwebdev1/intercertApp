import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SecurityTestingComponent } from './security-testing.component';

const routes: Routes = [
  {
    path: '',
    component: SecurityTestingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SecurityTestingRoutingModule { }
