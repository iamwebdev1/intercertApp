import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-training-list',
  templateUrl: './training-list.component.html',
  styleUrls: ['./training-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrainingListComponent {
  @Input() secOne:any;
  baseUrl = environment.baseUrl;
  currentOrigin = globalThis.location.origin;
  constructor(private router: Router) {}

  ngOnInit(){
  }

  onClick(path: any) {
    this.router.navigate([path]);
    window.scrollTo(0, 0);
  }


  onClickUrl(path: any){
    this.router.navigate([path]);
    window.scrollTo(0, 0);
  }

}
