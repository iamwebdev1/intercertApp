import { Component, Input,ChangeDetectionStrategy  } from '@angular/core';
import { environment } from 'src/environment/environment';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class BannerComponent {
  @Input() banner: any;
  bannerImg:any;
  baseUrl = environment.baseUrl;

  ngOnInit(){
  
  }

}
