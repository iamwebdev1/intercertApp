import { Component } from '@angular/core';
import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-customer-feedback',
  templateUrl: './customer-feedback.component.html',
  styleUrls: ['./customer-feedback.component.scss']
})
export class CustomerFeedbackComponent {
  constructor(private seo: SeoService) {}
    
      ngOnInit() {
        this.seo.loadMeta('resources/customer-feedback');
      }

}
