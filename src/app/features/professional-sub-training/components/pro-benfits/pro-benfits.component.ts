import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-pro-benfits',
  templateUrl: './pro-benfits.component.html',
  styleUrls: ['./pro-benfits.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProBenfitsComponent {
  @Input() secTwo:any;
  baseUrl = environment.baseUrl;
}
