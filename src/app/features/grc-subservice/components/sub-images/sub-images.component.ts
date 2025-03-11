import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-sub-images',
  templateUrl: './sub-images.component.html',
  styleUrls: ['./sub-images.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SubImagesComponent {
  @Input() image: any;
  baseUrl = environment.baseUrl;
  ngOnInit(){
  
  }
}
