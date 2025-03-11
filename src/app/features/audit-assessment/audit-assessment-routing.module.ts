import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuditAssessmentComponent } from './audit-assessment.component';

const routes: Routes = [
  {
    path: '',
    component: AuditAssessmentComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuditAssessmentRoutingModule { }
