import { Component } from '@angular/core';
import { SeoService } from '../../service/seo.service';


@Component({
  selector: 'app-cerification-verification',
  templateUrl: './cerification-verification.component.html',
  styleUrls: ['./cerification-verification.component.scss']
})
export class CerificationVerificationComponent {

  constructor(private seo: SeoService) {}
  
    ngOnInit() {
      this.seo.loadMeta('resources/certification-verification');
    }

}
