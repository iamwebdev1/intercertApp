import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-guidance',
  templateUrl: './guidance.component.html',
  styleUrls: ['./guidance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GuidanceComponent {
  @Input() guidance: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
    
  }

}
