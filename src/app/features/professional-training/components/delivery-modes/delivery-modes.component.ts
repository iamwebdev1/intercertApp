import { ChangeDetectionStrategy, Component,Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-delivery-modes',
  templateUrl: './delivery-modes.component.html',
  styleUrls: ['./delivery-modes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeliveryModesComponent {
  @Input() secThree:any;
  baseUrl = environment.baseUrl;
}
