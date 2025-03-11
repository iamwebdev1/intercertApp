import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-pro-information-security',
  templateUrl: './pro-information-security.component.html',
  styleUrls: ['./pro-information-security.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProInformationSecurityComponent {
  @Input() secOne:any;
  baseUrl = environment.baseUrl;
}
