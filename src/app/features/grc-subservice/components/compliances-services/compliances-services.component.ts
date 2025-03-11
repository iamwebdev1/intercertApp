import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-compliances-services',
  templateUrl: './compliances-services.component.html',
  styleUrls: ['./compliances-services.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CompliancesServicesComponent {

  @Input() secFour:any;

}
