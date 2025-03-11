import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SecuritySubserviceComponent } from './security-subservice.component';

const routes: Routes = [
  { path: '', component: SecuritySubserviceComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SecuritySubserviceRoutingModule { }
