import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carrer-lists',
  templateUrl: './carrer-lists.component.html',
  styleUrls: ['./carrer-lists.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CarrerListsComponent {
  @Input() list: any;
  listData: any;
  secOne: any;
  secTwo: any;

  constructor(private router: Router) { }

  ngOnInit() {
    this.listData = this.list[0]
    this.secOne = this.listData.careerpage_sec_one;
    this.secTwo = this.listData.careerpage_sec_two;
  }

  onClickApply(url: any) {
    this.router.navigate(['/careers/career-form/', url]);
    window.scrollTo(0,0)
  }
}
