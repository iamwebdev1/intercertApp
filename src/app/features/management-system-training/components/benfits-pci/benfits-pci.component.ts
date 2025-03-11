import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-benfits-pci',
  templateUrl: './benfits-pci.component.html',
  styleUrls: ['./benfits-pci.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BenfitsPciComponent {
  @Input() secSix:any;
  baseUrl = environment.baseUrl;
}
