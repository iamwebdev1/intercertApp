import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-who-can-attend',
  templateUrl: './who-can-attend.component.html',
  styleUrls: ['./who-can-attend.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WhoCanAttendComponent {
@Input() secThree:any;
baseUrl = environment.baseUrl;
}
