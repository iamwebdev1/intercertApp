import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-pro-who-can-attend',
  templateUrl: './pro-who-can-attend.component.html',
  styleUrls: ['./pro-who-can-attend.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProWhoCanAttendComponent {
  @Input() secThree:any;
  baseUrl = environment.baseUrl;
}
