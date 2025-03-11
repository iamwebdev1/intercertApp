import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-principles',
  templateUrl: './principles.component.html',
  styleUrls: ['./principles.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrinciplesComponent {

  @Input() secTwo:any;

}
