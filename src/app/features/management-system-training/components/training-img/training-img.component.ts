import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-training-img',
  templateUrl: './training-img.component.html',
  styleUrls: ['./training-img.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrainingImgComponent {
  @Input() secTwo:any;
  baseUrl = environment.baseUrl;
}
