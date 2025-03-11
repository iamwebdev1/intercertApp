import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-key-element-three',
  templateUrl: './key-element-three.component.html',
  styleUrls: ['./key-element-three.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class KeyElementThreeComponent {
  @Input() secFive:any;
}
