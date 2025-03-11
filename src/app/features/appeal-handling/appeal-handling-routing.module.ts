import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppealHandlingComponent } from './appeal-handling.component';

const routes: Routes = [
  {
    path: '',
    component: AppealHandlingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppealHandlingRoutingModule { }
