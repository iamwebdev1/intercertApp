import { Component,Input,ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-grc-solutions',
  templateUrl: './grc-solutions.component.html',
  styleUrls: ['./grc-solutions.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GrcSolutionsComponent {
@Input() secTwo:any;

}
