import { Component } from '@angular/core';

@Component({
  selector: 'app-customer-resources',
  templateUrl: './customer-resources.component.html',
  styleUrls: ['./customer-resources.component.scss']
})
export class CustomerResourcesComponent {
  baseUrl: string;

  constructor() {
    this.baseUrl = globalThis.location.origin; // http://localhost:4200
  }
}
