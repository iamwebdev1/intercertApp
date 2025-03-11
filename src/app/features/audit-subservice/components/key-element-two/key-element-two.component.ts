import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-key-element-two',
  templateUrl: './key-element-two.component.html',
  styleUrls: ['./key-element-two.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KeyElementTwoComponent {
  @Input() secFour:any;
}
