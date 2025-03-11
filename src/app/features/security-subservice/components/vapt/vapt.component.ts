import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-vapt',
  templateUrl: './vapt.component.html',
  styleUrls: ['./vapt.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VAPTComponent {
  @Input() vapt: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
  }

 



}
