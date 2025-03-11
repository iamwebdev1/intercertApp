import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-audit-about',
  templateUrl: './audit-about.component.html',
  styleUrls: ['./audit-about.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuditAboutComponent {

  @Input() secOne:any;

}
