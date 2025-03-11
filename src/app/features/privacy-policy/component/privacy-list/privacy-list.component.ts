import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-privacy-list',
  templateUrl: './privacy-list.component.html',
  styleUrls: ['./privacy-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrivacyListComponent {
  @Input() policy: any;
  secOne: any;
  secTwo: any;

  ngOnInit(){
    this.secOne = this.policy[0].prpolicy_sec_one;
    this.secTwo = this.policy[0].prpolicy_sec_two;
  }
}
