import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-essential',
  templateUrl: './essential.component.html',
  styleUrls: ['./essential.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EssentialComponent {
  @Input() essential: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
   
  }
  
}
