import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-pro-prerequisties',
  templateUrl: './pro-prerequisties.component.html',
  styleUrls: ['./pro-prerequisties.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProPrerequistiesComponent {
  @Input() secFour: any;
  baseUrl = environment.baseUrl;
}
