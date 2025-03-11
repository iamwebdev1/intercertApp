import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-prerequisites',
  templateUrl: './prerequisites.component.html',
  styleUrls: ['./prerequisites.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrerequisitesComponent {
  @Input() secFour: any;
  baseUrl = environment.baseUrl;
}
