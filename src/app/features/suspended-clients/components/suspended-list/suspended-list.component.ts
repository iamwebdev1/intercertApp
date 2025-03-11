import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';


@Component({
  selector: 'app-suspended-list',
  templateUrl: './suspended-list.component.html',
  styleUrls: ['./suspended-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SuspendedListComponent {

  @Input() client: any;
  @Input() mobile:any;
  baseUrl = environment.baseUrl;

  ngOnInit(){
    
  }


}
