import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-training-types',
  templateUrl: './training-types.component.html',
  styleUrls: ['./training-types.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrainingTypesComponent {
  @Input() types: any;
  baseUrl = environment.baseUrl;
  ngOnInit() {

  }

}
