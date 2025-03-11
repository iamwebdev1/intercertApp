import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-benfits',
  templateUrl: './benfits.component.html',
  styleUrls: ['./benfits.component.scss'],
changeDetection: ChangeDetectionStrategy.OnPush
})
export class BenfitsComponent {
  @Input() secSix:any;
  baseUrl = environment.baseUrl;
}
