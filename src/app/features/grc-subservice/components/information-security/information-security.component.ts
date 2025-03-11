import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-information-security',
  templateUrl: './information-security.component.html',
  styleUrls: ['./information-security.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InformationSecurityComponent {
  @Input() secOne:any;

  constructor(){}

  ngOnInit(){

  }
}
