import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Iso14064LandingComponent } from './components/iso14064-landing.component';

const routes: Routes = [
  { path: '', component: Iso14064LandingComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Iso14064RoutingModule {}