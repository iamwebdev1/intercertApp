import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-security-about',
  templateUrl: './security-about.component.html',
  styleUrls: ['./security-about.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SecurityAboutComponent {
  @Input() secOne: any;
  baseUrl = environment.baseUrl;
}
