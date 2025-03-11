import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-compliances-levels',
  templateUrl: './compliances-levels.component.html',
  styleUrls: ['./compliances-levels.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CompliancesLevelsComponent {
  @Input() secThree: any;

}
