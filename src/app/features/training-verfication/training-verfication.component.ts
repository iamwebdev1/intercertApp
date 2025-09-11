import { Component } from '@angular/core';
import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-training-verfication',
  templateUrl: './training-verfication.component.html',
  styleUrls: ['./training-verfication.component.scss']
})
export class TrainingVerficationComponent {
  constructor(private seo: SeoService) {}
    
      ngOnInit() {
        this.seo.loadMeta('resources/training-verification');
      }

}
