import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-reporting-and-remediation',
  templateUrl: './reporting-and-remediation.component.html',
  styleUrls: ['./reporting-and-remediation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportingAndRemediationComponent {
   @Input() secFive:any;
   baseUrl = environment.baseUrl;
}
