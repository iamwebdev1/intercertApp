import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-methadology',
  templateUrl: './methadology.component.html',
  styleUrls: ['./methadology.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MethadologyComponent {
  @Input() secTwo: any;
  baseUrl = environment.baseUrl;
}
