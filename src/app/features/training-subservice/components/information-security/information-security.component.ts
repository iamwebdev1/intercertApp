import { ChangeDetectionStrategy, Component,Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-information-security',
  templateUrl: './information-security.component.html',
  styleUrls: ['./information-security.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InformationSecurityComponent {
  baseUrl = environment.baseUrl;
  @Input() secOne:any;

}
