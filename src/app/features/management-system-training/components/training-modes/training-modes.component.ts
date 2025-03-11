import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-training-modes',
  templateUrl: './training-modes.component.html',
  styleUrls: ['./training-modes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrainingModesComponent {
  @Input() secFour:any;
  baseUrl = environment.baseUrl;
}
