import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-training-offered',
  templateUrl: './training-offered.component.html',
  styleUrls: ['./training-offered.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrainingOfferedComponent {
  @Input() secFive:any;
  baseUrl = environment.baseUrl;

}
