import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
   selector: 'app-static-testing',
   templateUrl: './static-testing.component.html',
   styleUrls: ['./static-testing.component.scss'],
   changeDetection: ChangeDetectionStrategy.OnPush
})
export class StaticTestingComponent {
   @Input() secThree: any;
   baseUrl = environment.baseUrl;
}
