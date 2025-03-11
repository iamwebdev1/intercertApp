import { Component,Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.scss']
})
export class BenefitsComponent {
  @Input() benefits:any;
  baseUrl = environment.baseUrl;
}
