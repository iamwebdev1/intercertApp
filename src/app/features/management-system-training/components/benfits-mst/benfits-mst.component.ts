import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-benfits-mst',
  templateUrl: './benfits-mst.component.html',
  styleUrls: ['./benfits-mst.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BenfitsMstComponent {
  @Input() secThree:any;
  baseUrl = environment.baseUrl;
}
