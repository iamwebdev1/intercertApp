import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CerificationVerificationComponent } from './cerification-verification.component';

const routes: Routes = [
  {
    path: '',
    component: CerificationVerificationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CerificationVerificationRoutingModule { }
