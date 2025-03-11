import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CertificationGuidelineComponent } from './certification-guideline.component';

const routes: Routes = [
  {
    path: '',
    component: CertificationGuidelineComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CertificationGuidelineRoutingModule { }
