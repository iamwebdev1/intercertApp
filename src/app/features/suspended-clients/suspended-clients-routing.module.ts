import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuspendedClientsComponent } from './suspended-clients.component';

const routes: Routes = [
  {
    path: '',
    component: SuspendedClientsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuspendedClientsRoutingModule { }
