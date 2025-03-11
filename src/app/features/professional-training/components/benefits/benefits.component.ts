import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BenefitsComponent {
  @Input() secTwo:any;
  baseUrl = environment.baseUrl;
}
