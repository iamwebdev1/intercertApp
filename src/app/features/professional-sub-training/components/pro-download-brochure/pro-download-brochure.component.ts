import { ChangeDetectionStrategy, Component,Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-pro-download-brochure',
  templateUrl: './pro-download-brochure.component.html',
  styleUrls: ['./pro-download-brochure.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProDownloadBrochureComponent {
  @Input() secSix:any;
  baseUrl = environment.baseUrl;
}
