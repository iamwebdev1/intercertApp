import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CertificationComponent } from '../home/components/certification/certification.component';
import { CertificationProcessComponent } from './certification-process.component';

const routes: Routes = [
  {
    path: '',
    component: CertificationProcessComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CertificationProcessRoutingModule { }
