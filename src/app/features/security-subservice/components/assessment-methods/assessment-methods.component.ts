import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-assessment-methods',
  templateUrl: './assessment-methods.component.html',
  styleUrls: ['./assessment-methods.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssessmentMethodsComponent {
  @Input() methods: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
   
  }

}
