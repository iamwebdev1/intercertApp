import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-approach',
  templateUrl: './approach.component.html',
  styleUrls: ['./approach.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApproachComponent {
  @Input() approach: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
    
  }

}
