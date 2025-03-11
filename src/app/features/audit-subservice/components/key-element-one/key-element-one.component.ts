import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-key-element-one',
  templateUrl: './key-element-one.component.html',
  styleUrls: ['./key-element-one.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KeyElementOneComponent {
  @Input() secThree:any;
}
