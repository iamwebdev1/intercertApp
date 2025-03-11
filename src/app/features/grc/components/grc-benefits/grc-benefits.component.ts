import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-grc-benefits',
  templateUrl: './grc-benefits.component.html',
  styleUrls: ['./grc-benefits.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GrcBenefitsComponent {
  @Input() secThree:any;
  baseUrl = environment.baseUrl;
}
