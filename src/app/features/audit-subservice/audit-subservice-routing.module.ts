import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuditSubserviceComponent } from './audit-subservice.component';

const routes: Routes = [
  {
    path: '',
    component: AuditSubserviceComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuditSubserviceRoutingModule { }
