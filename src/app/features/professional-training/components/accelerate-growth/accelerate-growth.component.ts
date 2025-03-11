import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-accelerate-growth',
  templateUrl: './accelerate-growth.component.html',
  styleUrls: ['./accelerate-growth.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccelerateGrowthComponent {
  @Input() secOne: any;
  baseUrl = environment.baseUrl;
}
