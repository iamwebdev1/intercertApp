import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-mst-list',
  templateUrl: './mst-list.component.html',
  styleUrls: ['./mst-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MstListComponent {
  @Input() secOne:any;
  baseUrl = environment.baseUrl;
}
