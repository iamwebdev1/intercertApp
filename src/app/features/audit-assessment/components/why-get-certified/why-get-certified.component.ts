import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-why-get-certified',
  templateUrl: './why-get-certified.component.html',
  styleUrls: ['./why-get-certified.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WhyGetCertifiedComponent {
  @Input() secTwo:any;

}
